import React from 'react';
import { Star, Quote } from 'lucide-react';

function ReviewCardSkeleton() {
  return (
    <div className="bg-white/80 rounded-2xl shadow-md p-6 border border-gray-100 animate-pulse space-y-4">
      <div className="h-4 w-28 bg-gray-200 rounded ml-auto" />
      <div className="space-y-2">
        <div className="h-4 w-full bg-gray-200 rounded" />
        <div className="h-4 w-4/5 bg-gray-200 rounded" />
      </div>
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
        <div className="space-y-1 text-right">
          <div className="h-3.5 w-20 bg-gray-200 rounded" />
          <div className="h-3 w-12 bg-gray-200 rounded" />
        </div>
        <div className="w-10 h-10 rounded-full bg-gray-200" />
      </div>
    </div>
  );
}

export default function ReviewCard({ review, isLoading }) {
  if (isLoading) {
    return <ReviewCardSkeleton />;
  }

  if (!review || typeof review !== 'object') {
    return null;
  }

  const safeName = String(review.name || 'عميل').trim() || 'عميل';
  const safeRole = String(review.role || 'مشتري').trim() || 'مشتري';
  const safeComment = String(review.comment || '');
  const parsedRating = Number(review.rating);
  const safeRating = Number.isFinite(parsedRating)
    ? Math.max(0, Math.min(5, parsedRating))
    : 0;
  const initial = safeName.charAt(0) || 'ع';

  return (
    <div className="bg-white/80 rounded-2xl shadow-md p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl active:shadow-xl active:-translate-y-2 relative border border-gray-100 flex flex-col justify-between">
      <div className="absolute top-2 left-2 text-emerald-600 opacity-20">
        <Quote size={40} />
      </div>

      <div>
        <div className="flex mb-4 justify-end">
          {[...Array(5)].map((_, i) => (
            <Star
              key={`star-${i}`}
              size={18}
              className={`${
                i < safeRating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'
              }`}
            />
          ))}
        </div>

        <p className="text-gray-700 text-base mb-6 leading-relaxed">
          "{safeComment}"
        </p>
      </div>

      <div className="flex items-center pt-4 border-t border-gray-100 justify-end">
        <div>
          <h4 dir="rtl" className="text-sm font-bold text-gray-900 mr-2">
            {safeName}
          </h4>
          <span className="text-xs text-emerald-600 font-medium mr-1">
            {safeRole}
          </span>
        </div>

        <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-lg">
          {initial}
        </div>
      </div>
    </div>
  );
}