// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getCategoryBySlug, getProductsByCategory, getMetafieldValue } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) notFound();

  const products = await getProductsByCategory(category.id);
  const name = getMetafieldValue(category.metadata?.name) || category.title;
  const description = getMetafieldValue(category.metadata?.description);
  const image = category.metadata?.image;

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gray-900">
        {image && (
          <img
            src={`${image.imgix_url}?w=2000&h=800&fit=crop&auto=format,compress`}
            alt={name}
            width={2000}
            height={400}
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
        )}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <nav className="text-sm mb-4">
            <Link href="/" className="text-gray-300 hover:text-white">Home</Link>
            <span className="mx-2 text-gray-400">/</span>
            <Link href="/categories" className="text-gray-300 hover:text-white">Categories</Link>
          </nav>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">{name}</h1>
          {description && (
            <p className="text-lg text-gray-200 max-w-2xl">{description}</p>
          )}
        </div>
      </section>

      {/* Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-gray-600 mb-8">
          {products.length} {products.length === 1 ? 'product' : 'products'} in this category
        </p>

        {products.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-2xl">
            <p className="text-gray-500">No products in this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}