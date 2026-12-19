/**
 * 产品注册表 —— 产品集首页的数据源。
 * 新增产品：在 packages/ 建内容包、在 app/products/<slug>/ 建页面，
 * 然后在这里注册一条。独立部署的作品直接注册线上地址。
 */
import { arcadeProduct } from '@personal-design/word-arcade';
import { builderPassport } from '@personal-design/builder-passport';
import { personalSite } from '@personal-design/personal-sites';
import type { SitePath } from './navigation';

/** 站内产品路径走 routeTree 编译期校验（typed route）；独立部署的作品直接注册线上地址。 */
export type ProductHref = SitePath | `http://${string}` | `https://${string}`;

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  /** 上线日期（ISO），首页时间轴按它排序 */
  date: string;
  /** 日期性质只供 API 使用；首页时间轴仅显示 date，不显示任何日期后缀 */
  dateLabel: string;
  href: ProductHref;
  /** 首页卡片封面图（public 下路径） */
  cover: string;
}

// 注册表输入形状：dateLabel 由下方 map 补默认值，显式声明优先
type ProductInput = Omit<Product, 'dateLabel'> & { dateLabel?: Product['dateLabel'] };

// 注册表显式标注：内联字面量 href 不被推断拓宽，逐条参与 routeTree 路径校验
const registry: ProductInput[] = [
  arcadeProduct,
  builderPassport,
  personalSite,
  {
    slug: 'layout-compositions',
    name: '布局参考',
    tagline: '350 种排版构图图鉴',
    description:
      '从经典构图、视觉原则到出版广告、字体网格、网页 UI、影视画面、中国传统构图与演示文稿，按 8 个分类与 33 个主题组织的排版知识图鉴。',
    date: '2026-09-03',
    href: '/products/layout-compositions',
    cover: '/layout-compositions/thumbnails/01-composition-logic/001.webp',
  },
  {
    slug: 'muse',
    name: '灵感集',
    tagline: '图像、界面与动效灵感',
    description: '浏览图像、界面与动效，发现值得参考的设计与创作者。',
    date: '2026-09-03',
    href: '/products/muse',
    cover: '/inspora/thumbnails/54c9d760-395c-4ff7-8446-4432034d9f44.webp',
  },
  {
    slug: 'design-engineer-tools',
    name: '设计工程工具',
    tagline: '设计工程师常用工具目录',
    description: '按灵感、AI 编程、组件、动效、三维与研究等分类整理的工具入口。',
    date: '2026-09-04',
    href: '/products/design-engineer-tools',
    cover: '',
  },
  {
    slug: 'ai-coding-dictionary',
    name: 'AI Coding 词典',
    tagline: '在知识网中探索 AI Coding 术语',
    description: '通过可搜索的知识网阅读 AI Coding 术语，在详情中英对照。',
    date: '2026-09-25',
    dateLabel: '收录',
    href: '/products/ai-coding-dictionary',
    cover: '',
  },
  {
    slug: 'ai-chat',
    name: 'AI 问答',
    tagline: '和智能体一起，把问题想清楚',
    description: '选择或创建智能体，用文字、表格和交互卡片展开对话。',
    date: '2026-09-26',
    href: '/products/ai-chat',
    cover: '',
  },
];

/** 按上线日期升序 */
export const products: Product[] = registry
  // 返回值显式标注 Product：map 重建对象时字面量 href 不被推断拓宽
  .map((product): Product => ({
    ...product,
    dateLabel: product.dateLabel ?? (product.slug === 'personal-sites' ? '收录' : '上线'),
  }))
  .sort((a, b) => a.date.localeCompare(b.date));
