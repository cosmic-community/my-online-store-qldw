// app/products/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getProductBySlug, getReviewsForProduct, getMetafieldValue } from '@/lib/cosmic';
import ReviewCard from '@/components/ReviewCard';
import { Category } from '@/types';

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  const reviews = await getReviewsForProduct(product.id);

  const name = getMetafieldValue(product.metadata?.name) || product.title;
  const description = getMetafieldValue(product.metadata?.description);
  const price = product.metadata?.price;
  const status = getMetafieldValue(product.metadata?.inventory_status);
  const stockQty = product.metadata?.stock_quantity;
  const featuredImage = product.metadata?.featured_image;
  const gallery = product.metadata?.gallery || [];
  const category = product.metadata?.category;
  const categoryObj = typeof category === 'object' && category !== null ? category as Category : null;

  const statusColor = status === 'In Stock'
    ? 'bg-green-100 text-green-800'
    : status === 'Low Stock'
    ? 'bg-yellow-100 text-yellow-800'
    : status === 'Out of Stock'
    ? 'bg-red-100 text-red-800'
    : 'bg-blue-100 text-blue-800';

  const allImages = [featuredImage, ...gallery].filter(Boolean) as Array<{ url: string; imgix_url: string }>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm mb-8">
        <Link href="/" className="text-gray-500 hover:text-gray-700">Home</Link>
        <span className="mx-2 text-gray-400">/</span>
        <Link href="/products" className="text-gray-500 hover:text-gray-700">Products</Link>
        <span className="mx-2 text-gray-400">/</span>
        <span className="text-gray-900">{name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Images */}
        <div>
          {allImages.length > 0 ? (
            <>
              <div className="aspect-square overflow-hidden rounded-2xl bg-gray-100 mb-4">
                <img
                  src={`${allImages[0]?.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
                  alt={name}
                  width={600}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
              {allImages.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {allImages.slice(1).map((img, idx) => (
                    <div key={idx} className="aspect-square overflow-hidden rounded-lg bg-gray-100">
                      <img
                        src={`${img.imgix_url}?w=400&h=400&fit=crop&auto=format,compress`}
                        alt={`${name} ${idx + 2}`}
                        width={200}
                        height={200}
                        className="w-full h-full object-cover hover:scale-105 transition-transform"
                      />
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="aspect-square rounded-2xl bg-gray-100 flex items-center justify-center text-6xl">
              🛍️
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          {categoryObj && (
            <Link
              href={`/categories/${categoryObj.slug}`}
              className="inline-block text-sm font-medium text-brand-600 hover:text-brand-700 mb-3"
            >
              {categoryObj.title}
            </Link>
          )}
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{name}</h1>

          {status && (
            <span className={`inline-block text-sm font-medium px-3 py-1 rounded-full mb-6 ${statusColor}`}>
              {status}
            </span>
          )}

          {typeof price === 'number' && (
            <div className="text-4xl font-bold text-gray-900 mb-6">
              ${price.toFixed(2)}
            </div>
          )}

          {description && (
            <div className="prose prose-gray max-w-none mb-6">
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{description}</p>
            </div>
          )}

          {typeof stockQty === 'number' && stockQty > 0 && (
            <p className="text-sm text-gray-600 mb-6">
              <span className="font-medium">{stockQty}</span> available
            </p>
          )}

          <button
            disabled={status === 'Out of Stock'}
            className="w-full bg-brand-600 hover:bg-brand-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-4 px-8 rounded-full transition-colors shadow-lg shadow-brand-600/25"
          >
            {status === 'Out of Stock' ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>

      {/* Reviews */}
      {reviews.length > 0 && (
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Customer Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}