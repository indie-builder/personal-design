import type { listPostRefs, InsporaPost, InsporaMedia } from '@personal-design/inspora';
import { categoryLabel } from '@/lib/category-label';

const BROWSE_WINDOW = 240;

type PrebuiltEntry = {
  href: string;
  title: string;
  category: string;
  haystack: string;
};

type PrebuiltBrowseIndex = {
  indexed: PrebuiltEntry[];
  byCategory: Map<string, PrebuiltEntry[]>;
  indexByHref: Map<string, number>;
  categoryIndexByHref: Map<string, Map<string, number>>;
};

const browseIndexCache = new WeakMap<readonly unknown[], PrebuiltBrowseIndex>();

function getBrowseIndex(postRefs: ReturnType<typeof listPostRefs>): PrebuiltBrowseIndex {
  const cached = browseIndexCache.get(postRefs);
  if (cached) return cached;
  const indexed: PrebuiltEntry[] = [];
  const byCategory = new Map<string, PrebuiltEntry[]>();
  const indexByHref = new Map<string, number>();
  const categoryIndexByHref = new Map<string, Map<string, number>>();
  for (const entry of postRefs) {
    const category = entry.category ?? '未分类';
    const href = `/products/muse/${entry.slug}`;
    const built: PrebuiltEntry = {
      href,
      title: entry.title,
      category,
      haystack: [entry.title, entry.creatorName ?? '', museKeywords(entry), categoryLabel(category)]
        .filter(Boolean)
        .join(' ')
        .toLocaleLowerCase(),
    };
    indexByHref.set(href, indexed.length);
    indexed.push(built);

    let bucket = byCategory.get(category);
    let catPositions = categoryIndexByHref.get(category);
    if (!bucket || !catPositions) {
      bucket = [];
      catPositions = new Map();
      byCategory.set(category, bucket);
      categoryIndexByHref.set(category, catPositions);
    }
    catPositions.set(href, bucket.length);
    bucket.push(built);
  }
  const result = { indexed, byCategory, indexByHref, categoryIndexByHref };
  browseIndexCache.set(postRefs, result);
  return result;
}

function windowedAt<T>(entries: readonly T[], index: number): T[] {
  if (index < 0) return entries.slice(0, BROWSE_WINDOW);
  const size = BROWSE_WINDOW * 2 + 1;
  if (entries.length <= size) return entries.slice();
  const start = Math.max(0, Math.min(index - BROWSE_WINDOW, entries.length - size));
  return entries.slice(start, start + size);
}

const posterOf = (media: InsporaMedia) => media.poster ?? media.thumb;
export const museThumbnailOf = (post: Pick<InsporaPost, 'media'>) =>
  post.media[0] && posterOf(post.media[0]);
export const museKeywords = (post: Pick<InsporaPost, 'category' | 'industries' | 'styles'>) =>
  [post.category, ...post.industries, ...post.styles].filter(Boolean).join(' ');

export function museMediaOf(post: Pick<InsporaPost, 'title' | 'media'>) {
  return post.media
    .filter((media) => media.src)
    .map((media, index) => ({
      id: media.id,
      type: media.type,
      src: media.src ?? '',
      poster: posterOf(media),
      width: media.width,
      height: media.height,
      alt: post.media.length > 1 ? `${post.title} · 第 ${index + 1} 件` : post.title,
    }));
}

export function museDetailOf(
  post: InsporaPost,
  postRefs: ReturnType<typeof listPostRefs>,
  query = '',
) {
  return {
    post: {
      slug: post.slug,
      title: post.title,
      creatorName: post.creatorName,
      creatorUrl: post.creatorUrl,
      creatorAvatar: post.creatorAvatar,
      description: post.description,
      category: post.category,
      sourceUrl: post.sourceUrl,
    },
    navigation: museBrowseEntries(post, postRefs, query),
    media: museMediaOf(post),
  };
}

export function museBrowseEntries(
  post: Pick<InsporaPost, 'slug' | 'category'>,
  postRefs: ReturnType<typeof listPostRefs>,
  query = '',
) {
  const currentHref = `/products/muse/${post.slug}`;
  const index = getBrowseIndex(postRefs);
  const params = new URLSearchParams(query);

  if (params.get('browse') === '2') {
    const requestedCat = params.get('cat') ?? '';
    const category = requestedCat && index.byCategory.has(requestedCat) ? requestedCat : '';
    const queryText = params.get('q') ?? '';
    const needle = queryText.trim().toLocaleLowerCase();
    const bucket = category ? (index.byCategory.get(category) ?? []) : index.indexed;

    let slice: PrebuiltEntry[] | undefined;
    if (!needle) {
      const pos = (category ? index.categoryIndexByHref.get(category) : index.indexByHref)?.get(
        currentHref,
      );
      if (pos !== undefined) slice = windowedAt(bucket, pos);
    } else {
      const filtered = bucket.filter((entry) => entry.haystack.includes(needle));
      const pos = filtered.findIndex((entry) => entry.href === currentHref);
      if (pos >= 0) slice = windowedAt(filtered, pos);
    }

    if (slice) {
      const filters = new URLSearchParams();
      if (queryText) filters.set('q', queryText);
      if (category) filters.set('cat', category);
      return {
        currentHref,
        contextHref: `/products/muse${filters.size ? `?${filters}` : ''}`,
        entries: slice.map(({ href, title }) => ({ href, title })),
      };
    }
  }

  const fallbackBucket = post.category
    ? (index.byCategory.get(post.category) ?? [])
    : index.indexed;
  const fallbackPos = post.category
    ? (index.categoryIndexByHref.get(post.category)?.get(currentHref) ?? -1)
    : (index.indexByHref.get(currentHref) ?? -1);
  return {
    currentHref,
    contextHref: null,
    entries: windowedAt(fallbackBucket, fallbackPos).map(({ href, title }) => ({ href, title })),
  };
}
