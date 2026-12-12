import { ShieldCheck, Star } from 'lucide-react';
import { BUSINESS_INFO, CUSTOMER_REVIEWS } from '../data/businessData';

function StarRow({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, index) => (
        <Star
          key={index}
          className="w-4 h-4 fill-amber-400 text-amber-400"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  const [featuredFirst, featuredSecond, ...conciseReviews] = CUSTOMER_REVIEWS;

  return (
    <section id="reviews" className="py-20 sm:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Aggregate Ratings Proof Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0082B8] mb-2">
              Verified Customer Proof
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight leading-tight">
              Trusted by Glendale &amp; Phoenix Homeowners Year After Year.
            </h2>
          </div>

          {/* Real Aggregate Ratings (Google, Top Rated Local, BBB) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-8 shrink-0">
            <div className="border-t sm:border-t-0 sm:border-l border-slate-200 pt-4 sm:pt-0 sm:pl-6 first:border-0 first:pt-0 first:pl-0">
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-2xl font-bold text-[#0B2545] tabular-nums">
                  {BUSINESS_INFO.ratings.googleScore}★
                </span>
                <span className="text-xs font-medium text-slate-500">on Google</span>
              </div>
              <p className="mt-0.5 text-xs text-slate-600 tabular-nums">
                Across {BUSINESS_INFO.ratings.googleCount} verified reviews
              </p>
            </div>

            <div className="border-t sm:border-t-0 sm:border-l border-slate-200 pt-4 sm:pt-0 sm:pl-6">
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-2xl font-bold text-[#0B2545] tabular-nums">
                  {BUSINESS_INFO.ratings.topRatedLocalScore}★
                </span>
                <span className="text-xs font-medium text-slate-500">Top Rated Local</span>
              </div>
              <p className="mt-0.5 text-xs text-slate-600">
                Verified Valley rating
              </p>
            </div>

            <div className="border-t sm:border-t-0 sm:border-l border-slate-200 pt-4 sm:pt-0 sm:pl-6">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-5 h-5 text-[#0082B8]" aria-hidden="true" />
                <span className="font-display text-2xl font-bold text-[#0B2545]">
                  {BUSINESS_INFO.ratings.bbbRating}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-600">
                Better Business Bureau
              </p>
            </div>
          </div>
        </div>

        {/* Featured Detailed Reviews */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[featuredFirst, featuredSecond].map((review) => (
            <figure
              key={review.id}
              className="bg-white border border-slate-200/90 rounded-xl p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <StarRow count={review.rating} />
                  <span className="text-xs font-medium text-slate-500">
                    {review.serviceTag}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#0B2545]">
                  &ldquo;{review.headline}&rdquo;
                </h3>
                <blockquote className="mt-3 text-[15px] sm:text-base text-slate-600 leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-sm">
                <span className="font-semibold text-[#0B2545]">{review.author}</span>
                <span className="text-slate-500">{review.location}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Additional Verified Homeowner Endorsements (No Stale 2019 Timestamps) */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {conciseReviews.map((review) => (
            <figure
              key={review.id}
              className="bg-white border border-slate-200/90 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <StarRow count={review.rating} />
                <blockquote className="mt-3.5 text-base font-medium text-[#0B2545] leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm">
                <span className="font-semibold text-[#0B2545]">{review.author}</span>
                <span className="text-slate-500">{review.serviceTag}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
