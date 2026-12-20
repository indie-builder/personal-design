import { createFileRoute } from '@tanstack/react-router';

/** /api/portfolio 根列表（原 Next 可选 catch-all 的空段分支）。 */
export const Route = createFileRoute('/api/portfolio')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { portfolioResponse } = await import('@/lib/portfolio-api');
        return portfolioResponse(request, []);
      },
    },
  },
});
