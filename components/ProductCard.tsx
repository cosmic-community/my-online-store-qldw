import Link from 'next/link';
import { Product } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const name = getMetafieldValue(product.metadata?.name) || product.title;
  const price = product.metadata?.price;
  const image = product.metadata?.featured_image;
  const status = getMetafieldValue(product.metadata?.inventory_status);

  const statusColor = status === 'In Stock' 
    ? 'bg-green-100 text-green-800' 
    : status === 'Low Stock' 
    ? 'bg-yellow-100 text-yellow-800' 
    : status === 'Out of Stock'
    ? 'bg-red-100 text-red-800'
    : 'bg-blue-100 text-blue-800';

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="aspect-square overflow-hidden bg-gray-100">
          {image ? (
            <img
              src={`${image.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
              alt={name}
              width={400}
              height={400}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 text-4xl">
              🛍️
            </div>
          )}
        </div>
        <div className="p-5">
          {status && (
            <span className={`inline-block text-xs font-medium px-2 py-1 rounded-full mb-2 ${statusColor}`}>
              {status}
            </span>
          )}
          <h3 className="font-semibold text-gray-900 group-hover:text-brand-600 transition-colors line-clamp-2 mb-1">
            {name}
          </h3>
          {typeof price === 'number' && (
            <p className="text-lg font-bold text-gray-900">${price.toFixed(2)}</p>
          )}
        </div>
      </div>
    </Link>
  );
}