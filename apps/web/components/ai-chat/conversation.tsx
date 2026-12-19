import {
  Component,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { ArrowDown, ArrowUp, Check, Copy, RotateCcw, Square } from 'lucide-react';
import {
  ChatProvider,
  fetchLLM,
  useThread,
  useToolActivities,
  vercelAIAdapter,
  vercelAIMessageFormat,
  type AssistantMessage,
  type Message,
} from '@openuidev/react-headless';
import { Renderer, buildMessage } from '@openuidev/react-lang';
import { GenUIUserMessage, ThemeProvider, ToolCallEntry, openuiLibrary } from '@openuidev/react-ui';
import {
  analyticsAgent,
  analyticsExamples,
  defaultAgent,
  messageSchema,
  uiExamples,
  type Agent,
  type ChatMessage,
  type Conversation,
} from '@personal-design/ai-chat';
import { Button } from '../button';
import styles from '../ai-chat.module.css';

class RenderBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <p role="status">这条回答未能显示，请重新生成。</p>
    ) : (
      this.props.children
    );
  }
}

function toSavedMessages(messages: readonly Message[]): ChatMessage[] {
  const result: ChatMessage[] = [];
  for (const message of messages) {
    const parsed = messageSchema.safeParse(message);
    if (parsed.success) result.push(parsed.data);
  }
  return result;
}

function AssistantToolProgress({
  message,
  allMessages,
}: {
  message: AssistantMessage;
  allMessages: Message[];
}) {
  const activities = useToolActivities(message, allMessages);
  if (!activities.length) return null;
  return (
    <>
      {activities.map((activity, index) => (
        <div
          key={activity.id}
          data-tool-name={activity.toolName}
          data-tool-status={activity.status}
        >
          <ToolCallEntry activity={activity} isLast={index === activities.length - 1} />
        </div>
      ))}
    </>
  );
}

export function ConversationView({
  conversation,
  agent,
  onTranscript,
  onBusy,
  onHeaderHiddenChange,
}: {
  conversation: Conversation;
  agent: Agent;
  onTranscript: (id: string, messages: ChatMessage[]) => void;
  onBusy: (busy: boolean) => void;
  onHeaderHiddenChange: (hidden: boolean) => void;
}) {
  const llm = useMemo(
    () =>
      fetchLLM({
        url: '/api/ai-chat',
        streamAdapter: vercelAIAdapter(),
        messageFormat: vercelAIMessageFormat,
        body: { agent },
      }),
    [agent],
  );
  return (
    <ChatProvider llm={llm}>
      <ConversationThread
        conversation={conversation}
        agent={agent}
        onTranscript={onTranscript}
        onBusy={onBusy}
        onHeaderHiddenChange={onHeaderHiddenChange}
      />
    </ChatProvider>
  );
}

function ConversationThread({
  conversation,
  agent,
  onTranscript,
  onBusy,
  onHeaderHiddenChange,
}: {
  conversation: Conversation;
  agent: Agent;
  onTranscript: (id: string, messages: ChatMessage[]) => void;
  onBusy: (busy: boolean) => void;
  onHeaderHiddenChange: (hidden: boolean) => void;
}) {
  const { messages, isRunning, threadError, processMessage, setMessages, cancelMessage } =
    useThread();
  const hydrated = useRef(false);
  useEffect(() => {
    if (hydrated.current) return;
    hydrated.current = true;
    if (conversation.messages.length > 0) {
      setMessages(conversation.messages as Message[]);
    }
  }, [conversation.messages, setMessages]);

  useEffect(() => {
    if (!hydrated.current || !messages.length) return;
    onTranscript(conversation.id, toSavedMessages(messages));
  }, [conversation.id, messages, onTranscript]);

  // 内置智能体各有专属欢迎示例；自建智能体不套用通用示例。
  const examples =
    agent.id === analyticsAgent.id
      ? analyticsExamples
      : agent.id === defaultAgent.id
        ? uiExamples
        : [];
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  useEffect(() => {
    const sync = () =>
      setMode(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);
  const [input, setInput] = useState('');
  const [copyStatus, setCopyStatus] = useState<{ id: string; ok: boolean } | null>(null);
  useEffect(() => {
    if (!copyStatus) return;
    const timer = setTimeout(() => setCopyStatus(null), 2000);
    return () => clearTimeout(timer);
  }, [copyStatus]);
  const [restoredMessages] = useState(
    () => new Set(conversation.messages.map((message) => message.id)),
  );
  const [atBottom, setAtBottom] = useState(true);
  const composerHidden = !atBottom;
  const scroll = useRef<HTMLDivElement>(null);
  const composerArea = useRef<HTMLDivElement>(null);
  const scrollGesture = useRef({ top: 0, travel: 0, userUntil: 0 });
  const textarea = useRef<HTMLTextAreaElement>(null);

  useEffect(() => onHeaderHiddenChange(false), [onHeaderHiddenChange]);
  useEffect(() => {
    onBusy(isRunning);
    if (isRunning) onHeaderHiddenChange(false);
    return () => onBusy(false);
  }, [isRunning, onBusy, onHeaderHiddenChange]);
  useEffect(() => {
    if (atBottom && scroll.current) {
      scroll.current.scrollTop = scroll.current.scrollHeight;
      scrollGesture.current.top = scroll.current.scrollTop;
      scrollGesture.current.travel = 0;
    }
  }, [messages, isRunning, atBottom]);

  useEffect(() => {
    const area = composerArea.current;
    const viewport = scroll.current;
    if (!area || !viewport) return;
    let previousHeight = Number.parseFloat(
      area.parentElement?.style.getPropertyValue('--composer-height') || '100',
    );
    const observer = new ResizeObserver(([entry]) => {
      const height = entry?.borderBoxSize[0]?.blockSize ?? entry?.contentRect.height;
      if (height === undefined || height === previousHeight) return;
      // Read the old geometry once; the inset delta gives the new scroll limit.
      const content = viewport.firstElementChild as HTMLElement | null;
      const bottom = atBottom
        ? Math.max(
            0,
            (content?.offsetHeight ?? 0) + height - previousHeight - viewport.clientHeight,
          )
        : 0;
      area.parentElement?.style.setProperty('--composer-height', `${height}px`);
      previousHeight = height;
      if (atBottom) {
        viewport.scrollTop = bottom;
        scrollGesture.current.top = bottom;
        scrollGesture.current.travel = 0;
      }
    });
    observer.observe(area, { box: 'border-box' });
    return () => observer.disconnect();
  }, [atBottom]);

  const send = useCallback(
    (content: string) => {
      const value = content.trim();
      if (!value || isRunning || value.length > 4000) return;
      setInput('');
      setAtBottom(true);
      void processMessage({ role: 'user', content: value });
    },
    [isRunning, processMessage, setInput, setAtBottom],
  );

  const regenerate = useCallback(() => {
    if (isRunning) return;
    let lastUserIndex = -1;
    for (let i = messages.length - 1; i >= 0; i -= 1) {
      if (messages[i]?.role === 'user') {
        lastUserIndex = i;
        break;
      }
    }
    if (lastUserIndex < 0) return;
    const lastUser = messages[lastUserIndex];
    if (!lastUser || lastUser.role !== 'user') return;
    setCopyStatus(null);
    setAtBottom(true);
    setMessages(messages.slice(0, lastUserIndex));
    void processMessage({ role: 'user', content: lastUser.content });
  }, [isRunning, messages, setMessages, processMessage, setCopyStatus, setAtBottom]);

  const markUserScroll = () => {
    scrollGesture.current.userUntil = performance.now() + 1200;
  };

  const lastMessage = messages.at(-1);
  const answerStarted =
    lastMessage?.role === 'assistant' &&
    !lastMessage.toolCalls?.length &&
    typeof lastMessage.content === 'string' &&
    lastMessage.content.trim().length > 0;
  let latestUserIndex = -1;
  for (let i = messages.length - 1; i >= 0; i -= 1) {
    if (messages[i]?.role === 'user') {
      latestUserIndex = i;
      break;
    }
  }
  const activeToolMessages =
    isRunning && !answerStarted
      ? messages
          .slice(latestUserIndex + 1)
          .filter(
            (message): message is AssistantMessage =>
              message.role === 'assistant' && Boolean(message.toolCalls?.length),
          )
      : [];
  let latestAnswerId: string | undefined;
  for (let i = messages.length - 1; i >= 0; i -= 1) {
    const candidate = messages[i];
    if (
      candidate?.role === 'assistant' &&
      !candidate.toolCalls?.length &&
      typeof candidate.content === 'string' &&
      candidate.content.trim().length > 0
    ) {
      latestAnswerId = candidate.id;
      break;
    }
  }

  return (
    <section className={styles.thread} aria-label="对话">
      <div
        ref={scroll}
        className={styles.messages}
        onWheel={markUserScroll}
        onTouchMove={markUserScroll}
        onPointerDown={markUserScroll}
        onScroll={() => {
          const element = scroll.current;
          if (!element) return;
          setAtBottom(element.scrollHeight - element.scrollTop - element.clientHeight < 80);
          const gesture = scrollGesture.current;
          const top = Math.max(0, element.scrollTop);
          const delta = top - gesture.top;
          gesture.top = top;
          if (performance.now() > gesture.userUntil) return;
          gesture.userUntil = performance.now() + 1200;
          gesture.travel =
            Math.sign(delta) === Math.sign(gesture.travel) ? gesture.travel + delta : delta;
          if (top < 24 || document.activeElement === textarea.current) {
            onHeaderHiddenChange(false);
            gesture.travel = 0;
          } else if (Math.abs(gesture.travel) >= 12) {
            onHeaderHiddenChange(gesture.travel > 0);
            gesture.travel = 0;
          }
        }}
      >
        <ThemeProvider mode={mode} cssSelector=".ai-openui">
          <div className={`${styles.messageInner} ai-openui`}>
            {!messages.length && (
              <div className={styles.welcome}>
                <h2>
                  {agent.id === defaultAgent.id
                    ? '找到适合团队的协作方式'
                    : agent.id === analyticsAgent.id
                      ? '问问星辰科技的人力数据'
                      : '今天想聊些什么？'}
                </h2>
                <p>
                  {agent.id === defaultAgent.id
                    ? '从选方案到安排试用，一起把需求理清楚。'
                    : agent.id === analyticsAgent.id
                      ? '人数、成本与趋势，用真实查询结果回答。'
                      : '说说你的需求，我们一起理清思路。'}
                </p>
                <div className={styles.suggestions} aria-label="示例问题">
                  {examples.map((example) => (
                    <Button
                      key={example.id}
                      variant="default"
                      disabled={isRunning}
                      aria-label={example.question}
                      onClick={() => send(example.prompt)}
                    >
                      <span className={styles.promptQuestion}>{example.question}</span>
                      <span className={styles.promptDescription}>{example.description}</span>
                    </Button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((message) => {
              if (message.role === 'tool') return null;
              if (message.role === 'user') {
                return (
                  <article
                    key={message.id}
                    data-arriving={!restoredMessages.has(message.id) || undefined}
                    className={styles.userMessage}
                    aria-label="你的问题"
                  >
                    <GenUIUserMessage message={message} />
                  </article>
                );
              }
              if (
                message.role !== 'assistant' ||
                message.toolCalls?.length ||
                typeof message.content !== 'string' ||
                !message.content.trim()
              ) {
                return null;
              }
              const isLatestAnswer = message.id === latestAnswerId;
              const streaming = isRunning && isLatestAnswer;
              return (
                <article
                  key={message.id}
                  data-arriving={!restoredMessages.has(message.id) || undefined}
                  className={styles.assistantMessage}
                  aria-label={`${agent.name}的回答`}
                >
                  <div className={styles.answerContent}>
                    <div data-answer-body="">
                      <RenderBoundary>
                        <Renderer
                          publishObservability={false}
                          response={message.content}
                          library={openuiLibrary}
                          isStreaming={streaming}
                          onAction={(event) => {
                            if (isRunning || event.type !== 'continue_conversation') return;
                            const label =
                              event.humanFriendlyMessage === 'Save Changes'
                                ? '请根据我更新的内容继续'
                                : event.humanFriendlyMessage;
                            const content =
                              event.formState && Object.keys(event.formState).length > 0
                                ? buildMessage({ content: label, context: event.formState })
                                : label;
                            setAtBottom(true);
                            void processMessage({ role: 'user', content });
                          }}
                        />
                      </RenderBoundary>
                    </div>
                    {!streaming && (
                      <MessageActions
                        messageId={message.id}
                        isLatest={isLatestAnswer}
                        busy={isRunning}
                        copyStatus={copyStatus}
                        setCopyStatus={setCopyStatus}
                        onRegenerate={regenerate}
                      />
                    )}
                  </div>
                </article>
              );
            })}
            {activeToolMessages.length > 0 && (
              <div className={styles.toolSteps} role="status" aria-label="查询进度">
                {activeToolMessages.map((toolMessage) => (
                  <AssistantToolProgress
                    key={toolMessage.id}
                    message={toolMessage}
                    allMessages={messages}
                  />
                ))}
              </div>
            )}
            {isRunning && (
              <p className={styles.progress} role="status" data-generation-status="">
                <span className={styles.waitDots} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                {answerStarted ? '正在生成回答…' : '正在思考…'}
              </p>
            )}
            {threadError && (
              <div className={styles.error} role="alert">
                <p>{threadError.message}</p>
                <Button onClick={regenerate}>重试</Button>
              </div>
            )}
          </div>
        </ThemeProvider>
      </div>
      <div
        ref={composerArea}
        className={styles.composerArea}
        data-hidden={composerHidden || undefined}
      >
        <Button
          icon
          className={styles.toBottom}
          aria-label="回到最新消息"
          data-hidden={atBottom || undefined}
          inert={atBottom}
          onClick={() => {
            onHeaderHiddenChange(false);
            setAtBottom(true);
          }}
        >
          <ArrowDown size={20} strokeWidth={1.6} />
        </Button>
        <div
          className={styles.composerPanel}
          data-composer-panel=""
          data-hidden={composerHidden || undefined}
          inert={composerHidden}
          aria-hidden={composerHidden || undefined}
          onFocusCapture={() => onHeaderHiddenChange(false)}
        >
          <form
            className={styles.composer}
            onSubmit={(event) => {
              event.preventDefault();
              send(input);
            }}
          >
            <textarea
              ref={textarea}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              aria-label={`发消息给${agent.name}`}
              placeholder={`发消息给${agent.name}…`}
              rows={1}
              maxLength={4000}
              onKeyDown={(event) => {
                if (
                  event.key === 'Enter' &&
                  !event.shiftKey &&
                  !event.nativeEvent.isComposing &&
                  !window.matchMedia('(pointer: coarse)').matches
                ) {
                  event.preventDefault();
                  send(input);
                }
              }}
            />
            {isRunning ? (
              <Button icon variant="primary" aria-label="停止生成" onClick={cancelMessage}>
                <Square size={16} fill="currentColor" />
              </Button>
            ) : (
              <Button
                type="submit"
                icon
                variant="primary"
                aria-label="发送消息"
                disabled={!input.trim()}
              >
                <ArrowUp size={20} strokeWidth={1.6} />
              </Button>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

/** 复制渲染后的正文；最新回答额外提供重新生成。 */
function MessageActions({
  messageId,
  isLatest,
  busy,
  copyStatus,
  setCopyStatus,
  onRegenerate,
}: {
  messageId: string;
  isLatest: boolean;
  busy: boolean;
  copyStatus: { id: string; ok: boolean } | null;
  setCopyStatus: (status: { id: string; ok: boolean } | null) => void;
  onRegenerate: () => void;
}) {
  const copied = copyStatus?.id === messageId ? copyStatus : null;
  return (
    <div className={styles.messageActions} role="group" aria-label="回答操作">
      <Button
        icon
        variant="ghost"
        aria-label="复制回答"
        title="复制回答"
        onClick={async (event) => {
          const content = event.currentTarget
            .closest('article')
            ?.querySelector<HTMLElement>('[data-answer-body]')?.innerText;
          if (!content) return;
          try {
            await navigator.clipboard.writeText(content);
            setCopyStatus({ id: messageId, ok: true });
          } catch {
            setCopyStatus({ id: messageId, ok: false });
          }
        }}
      >
        {copied?.ok ? <Check size={16} /> : <Copy size={16} />}
      </Button>
      {!busy && isLatest && (
        <Button icon variant="ghost" aria-label="重新生成" title="重新生成" onClick={onRegenerate}>
          <RotateCcw size={16} />
        </Button>
      )}
      {copied && <span role="status">{copied.ok ? '已复制' : '复制失败，请重试'}</span>}
    </div>
  );
}
