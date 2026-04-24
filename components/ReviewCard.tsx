import { Review, Product } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';
import Link from 'next/link';

interface ReviewCardProps {
  review: Review;
  showProduct?: boolean;
}

export default function ReviewCard({ review, showProduct = false }: ReviewCardProps) {
  const reviewerName = getMetafieldValue(review.metadata?.reviewer_name);
  const reviewTitle = getMetafieldValue(review.metadata?.review_title);
  const reviewContent = getMetafieldValue(review.metadata?.review_content);
  const ratingStr = getMetafieldValue(review.metadata?.rating);
  const rating = parseInt(ratingStr, 10) || 0;

  const product = review.metadata?.product;
  const productObj = typeof product === 'object' && product !== null ? product as Product : null;

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-1 mb-3">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`w-5 h-5 ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      {reviewTitle && (
        <h4 className="font-semibold text-gray-900 text-lg mb-2">{reviewTitle}</h4>
      )}
      {reviewContent && (
        <p className="text-gray-600 mb-4 leading-relaxed">{reviewContent}</p>
      )}
      <div className="flex items-center justify-between text-sm border-t border-gray-100 pt-4">
        {reviewerName && (
          <p className="font-medium text-gray-900">— {reviewerName}</p>
        )}
        {showProduct && productObj && (
          <Link
            href={`/products/${productObj.slug}`}
            className="text-brand-600 hover:text-brand-700 font-medium"
          >
            {productObj.title} →
          </Link>
        )}
      </div>
    </div>
  );
}