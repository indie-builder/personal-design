import { createFileRoute } from '@tanstack/react-router';
import { builderPassport } from '@personal-design/builder-passport';
import { BuilderPassportFrame } from '@/components/builder-passport-frame';
import { createProductError } from '@/lib/product-error';
import { pageHead } from '@/lib/site-url';

export const Route = createFileRoute('/products/builder-passport')({
  head: pageHead(builderPassport.name, builderPassport.description),
  errorComponent: createProductError({
    title: '工程护照暂时无法打开',
    href: '/products/builder-passport',
    returnLabel: '返回工程护照',
    hint: '加载时遇到了问题，重新加载通常可以恢复。',
  }),
  component: BuilderPassportPage,
});

function BuilderPassportPage() {
  return <BuilderPassportFrame />;
}
