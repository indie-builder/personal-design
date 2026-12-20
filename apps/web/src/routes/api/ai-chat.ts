import type { MCPClient } from '@ai-sdk/mcp';
import type { ToolSet } from 'ai';
import { createFileRoute } from '@tanstack/react-router';

const MAX_BODY_BYTES = 512_000;
const DEFAULT_BASE_URL = 'https://open.bigmodel.cn/api/coding/paas/v4';
const DEFAULT_MODEL = 'glm-5.3-flash';
const DEFAULT_MCP_URL = 'https://mcp.default-coder.lovemyrmb.cn/mcp';

async function initChatDeps() {
  const [aiSdk, openaiCompat, mcp, genui, aiChatPkg] = await Promise.all([
    import('ai'),
    import('@ai-sdk/openai-compatible'),
    import('@ai-sdk/mcp'),
    import('@openuidev/react-ui/genui-lib'),
    import('@personal-design/ai-chat'),
  ]);
  return {
    convertToModelMessages: aiSdk.convertToModelMessages,
    safeValidateUIMessages: aiSdk.safeValidateUIMessages,
    stepCountIs: aiSdk.stepCountIs,
    streamText: aiSdk.streamText,
    createOpenAICompatible: openaiCompat.createOpenAICompatible,
    createMCPClient: mcp.createMCPClient,
    openuiSystemPrompt: genui.openuiLibrary.prompt(genui.openuiPromptOptions),
    agentSchema: aiChatPkg.agentSchema,
    analyticsAgent: aiChatPkg.analyticsAgent,
    builtinAgents: aiChatPkg.builtinAgents,
  };
}

let chatDepsPromise: ReturnType<typeof initChatDeps> | undefined;
function loadChatDeps() {
  chatDepsPromise ??= initChatDeps().catch((error) => {
    chatDepsPromise = undefined;
    throw error;
  });
  return chatDepsPromise;
}

function errorResponse(message: string, status: number) {
  return new Response(message, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}

function isSameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  // TLS may terminate at portless / the deployment proxy. Compare the public host.
  const host =
    request.headers.get('x-forwarded-host')?.split(',')[0]?.trim() ||
    request.headers.get('host') ||
    new URL(request.url).host;
  try {
    const source = new URL(origin);
    return (source.protocol === 'http:' || source.protocol === 'https:') && source.host === host;
  } catch {
    return false;
  }
}

async function readJsonBody(request: Request): Promise<unknown | Response> {
  const reader = request.body?.getReader();
  if (!reader) return errorResponse('请输入问题。', 400);
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return errorResponse('请求内容过大，请新建对话后再试。', 413);
    }
    chunks.push(value);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return errorResponse('请求格式无效。', 400);
  }
}

export const Route = createFileRoute('/api/ai-chat')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!isSameOrigin(request)) {
          return errorResponse('仅允许本站发起对话请求。', 403);
        }

        const payload = await readJsonBody(request);
        if (payload instanceof Response) return payload;
        if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
          return errorResponse('对话内容格式无效。', 400);
        }

        const apiKey = process.env.ZHIPU_API_KEY;
        if (!apiKey) {
          return errorResponse('服务暂未配置模型密钥，请稍后再试。', 503);
        }

        const deps = await loadChatDeps();
        const body = payload as { agent?: unknown; messages?: unknown };
        const parsedAgent = deps.agentSchema.safeParse(body.agent);
        if (!parsedAgent.success) {
          return errorResponse('对话内容格式无效。', 400);
        }

        const validated = await deps.safeValidateUIMessages({ messages: body.messages });
        if (
          !validated.success ||
          validated.data.length === 0 ||
          validated.data.at(-1)?.role !== 'user'
        ) {
          return errorResponse('对话内容格式无效。', 400);
        }

        const resolvedAgent =
          deps.builtinAgents.find((item) => item.id === parsedAgent.data.id) ?? parsedAgent.data;

        let mcpClient: MCPClient | undefined;
        let tools: ToolSet | undefined;
        let mcpNote = '';

        const closeMcp = async () => {
          if (!mcpClient) return;
          const client = mcpClient;
          mcpClient = undefined;
          await client.close().catch(() => {});
        };

        try {
          if (resolvedAgent.id === deps.analyticsAgent.id) {
            const mcpToken = process.env.ANALYTICS_MCP_TOKEN;
            if (!mcpToken) {
              mcpNote = '当前未配置数据服务连接，无法查询实时企业数据，请如实说明不要编造数字。';
            } else {
              try {
                mcpClient = await deps.createMCPClient({
                  transport: {
                    type: 'http',
                    url: process.env.ANALYTICS_MCP_URL || DEFAULT_MCP_URL,
                    headers: { Authorization: `Bearer ${mcpToken}` },
                  },
                });
                tools = await mcpClient.tools();
              } catch (error) {
                console.error('[ai-chat] mcp:', error);
                await closeMcp();
                mcpNote = '数据服务暂时无法连接，无法查询实时企业数据，请如实说明不要编造数字。';
              }
            }
          }

          const provider = deps.createOpenAICompatible({
            name: 'zhipu-chat',
            baseURL: process.env.ZHIPU_BASE_URL || DEFAULT_BASE_URL,
            apiKey,
          });
          const model = provider.chatModel(process.env.ZHIPU_MODEL || DEFAULT_MODEL);
          const system = [deps.openuiSystemPrompt, resolvedAgent.prompt, mcpNote]
            .filter(Boolean)
            .join('\n\n');
          const modelMessages = await deps.convertToModelMessages(validated.data);

          const result = deps.streamText({
            model,
            system,
            messages: modelMessages,
            tools,
            stopWhen: deps.stepCountIs(10),
            abortSignal: request.signal,
            onFinish: closeMcp,
            onAbort: closeMcp,
            onError: ({ error }) => {
              if (!request.signal.aborted) console.error('[ai-chat] stream:', error);
              void closeMcp();
            },
          });

          return result.toUIMessageStreamResponse({
            headers: { 'Cache-Control': 'no-store' },
            onError: () => '问答服务暂时不可用，请稍后重试。',
          });
        } catch (error) {
          await closeMcp();
          if (!request.signal.aborted) console.error('[ai-chat] request:', error);
          return errorResponse('问答服务暂时不可用，请稍后重试。', 502);
        }
      },
    },
  },
});
