export const PASSPORT_RUNTIME_PATH = '/builder-passport/index.html';
export const PASSPORT_CHAPTERS = [
  'cover',
  'identity',
  'career',
  'projects',
  'visas',
  'signal',
  'links',
  'contact',
] as const;
export const PASSPORT_MATS = ['classic', 'pine', 'graphite'] as const;
export const PASSPORT_ENGINES = ['css', 'three'] as const;

export const builderPassport = {
  slug: 'builder-passport',
  name: '工程护照',
  tagline: '可翻页的 3D 个人工程护照',
  description:
    '十二年研发与架构演进、四枚代表项目签证与工程策展信号，装订进可拖拽翻页的交互式实体护照。',
  date: '2026-12-19',
  // as const：以字面量类型进入 web 注册表，参与 routeTree 编译期路径校验（typed route）
  href: '/products/builder-passport' as const,
  cover: '/builder-passport/og-cover.jpg',
};
