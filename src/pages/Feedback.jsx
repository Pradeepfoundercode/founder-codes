import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Breadcrumb from '../components/common/Breadcrumb';
import SEO from '../components/seo/SEO';
import { SEO_DATA } from '../constants/seoData';
import {
  fadeUp,
  silkyEase,
  smoothCard,
  viewportConfig,
} from '../constants/motionVariants';
import { feedbackSchema } from '../validation/feedbackSchema';
import { submitFeedback } from '../services/feedbackApi';

const INITIAL_VALUES = {
  rating: 0,
  name: '',
  email: '',
  review: '',
};

function Feedback() {
  const [hoveredRating, setHoveredRating] = useState(0);
  const [toast, setToast] = useState(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm({
    resolver: zodResolver(feedbackSchema),
    defaultValues: INITIAL_VALUES,
    mode: 'onChange',
  });

  const rating = watch('rating');
  const activeRating = hoveredRating || rating;

  const showToast = (text, type = 'success') => {
    setToast({ text, type });
    window.setTimeout(() => setToast(null), 3500);
  };

  const onSubmit = async (values) => {
    try {
      const result = await submitFeedback({
        name: values.name,
        email: values.email,
        rating: values.rating,
        review: values.review,
      });

      if (result?.success === false) {
        if (result?.message) {
          showToast(result.message, 'error');
        }
        return;
      }

      if (result?.message) {
        showToast(result.message);
      }
      setHoveredRating(0);
      reset(INITIAL_VALUES);
    } catch (error) {
      const errorMessage = error?.response?.data?.message || error?.message;
      if (errorMessage) {
        showToast(errorMessage, 'error');
      }
    }
  };

  return (
    <>
      <SEO {...SEO_DATA.feedback} />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            role="status"
            className={`fixed top-20 right-4 z-50 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg ${
              toast.type === 'error'
                ? 'border-red-200 bg-red-50 text-red-700'
                : 'border-emerald-200 bg-emerald-50 text-emerald-800'
            }`}
          >
            {toast.text}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="overflow-x-clip bg-page-bg">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.6, ease: silkyEase }}
        >
          <Breadcrumb current="Feedback" className="pt-5 pb-2" />
        </motion.div>

        <section className="relative bg-gradient-to-b from-slate-50/70 via-white to-white pt-4 pb-12 lg:pt-5 lg:pb-14">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[33px]">
            <div className="mx-auto max-w-lg text-center">
              <motion.span
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                custom={0.05}
                className="inline-block rounded-full bg-brand-badge px-3.5 py-1 text-[11px] font-bold tracking-wider text-blue-600 uppercase"
              >
                FEEDBACK &amp; REVIEWS
              </motion.span>

              <motion.h1
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                custom={0.12}
                className="mt-2 text-2xl leading-tight font-semibold text-heading sm:text-3xl lg:text-[36px]"
              >
                Share Your{' '}
                <span className="text-accent-green">Experience</span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                custom={0.2}
                className="mt-1.5 text-sm leading-relaxed text-brand-muted"
              >
                Your feedback helps us improve our website and services.
              </motion.p>
            </div>

            <motion.div
              variants={smoothCard}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="mx-auto mt-5 max-w-lg rounded-2xl border border-slate-100 bg-white shadow-xs transition-shadow duration-300 hover:shadow-md hover:shadow-blue-100"
            >
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-4 p-5 sm:p-6"
              >
                {/* Rating System */}
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3.5 text-center">
                  <h2 className="text-[15px] font-semibold text-heading">
                    How would you rate our website?
                  </h2>
                  <p className="mt-0.5 text-xs text-text-gray">
                    Your feedback helps us improve.
                  </p>

                  <div
                    className="mt-3 flex items-center justify-center gap-1.5"
                    role="radiogroup"
                    aria-label="Website rating"
                  >
                    {[1, 2, 3, 4, 5].map((star) => {
                      const isFilled = star <= activeRating;
                      return (
                        <button
                          key={star}
                          type="button"
                          onClick={() => {
                            setValue('rating', star, { shouldValidate: true });
                          }}
                          onMouseEnter={() => setHoveredRating(star)}
                          onMouseLeave={() => setHoveredRating(0)}
                          aria-label={`Rate ${star} out of 5 stars`}
                          aria-checked={rating === star}
                          role="radio"
                          className="cursor-pointer rounded-lg p-1 transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-btn-bg"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            className={`h-7 w-7 transition-colors duration-200 ${
                              isFilled
                                ? 'fill-amber-400 text-amber-400'
                                : 'fill-transparent text-slate-300 hover:text-amber-300'
                            }`}
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                          </svg>
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-1.5 text-xs font-medium text-brand-muted">
                    Select your rating
                  </p>

                  {errors.rating && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.rating.message}
                    </p>
                  )}
                </div>

                {/* Name */}
                <div>
                  <label
                    htmlFor="feedback-name"
                    className="mb-1 block text-xs font-semibold text-heading"
                  >
                    Name
                  </label>
                  <input
                    id="feedback-name"
                    type="text"
                    placeholder="Enter your name"
                    {...register('name')}
                    className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-heading placeholder:text-slate-400 transition-colors focus:outline-none ${
                      errors.name
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-200 focus:border-btn-bg'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="feedback-email"
                    className="mb-1 block text-xs font-semibold text-heading"
                  >
                    Email
                  </label>
                  <input
                    id="feedback-email"
                    type="email"
                    placeholder="Enter your email"
                    {...register('email')}
                    className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-heading placeholder:text-slate-400 transition-colors focus:outline-none ${
                      errors.email
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-200 focus:border-btn-bg'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Review */}
                <div>
                  <label
                    htmlFor="feedback-review"
                    className="mb-1 block text-xs font-semibold text-heading"
                  >
                    Write a Review
                  </label>
                  <textarea
                    id="feedback-review"
                    rows={3}
                    placeholder="Share your experience..."
                    {...register('review')}
                    className={`w-full resize-none rounded-xl border bg-white px-3.5 py-2.5 text-sm text-heading placeholder:text-slate-400 transition-colors focus:outline-none ${
                      errors.review
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-200 focus:border-btn-bg'
                    }`}
                  />
                  {errors.review && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.review.message}
                    </p>
                  )}
                </div>

                <motion.div
                  whileHover={!isValid || isSubmitting ? undefined : { y: -1 }}
                  whileTap={!isValid || isSubmitting ? undefined : { scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                >
                  <button
                    type="submit"
                    disabled={!isValid || isSubmitting}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-btn-bg px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSubmitting && (
                      <svg
                        className="h-4 w-4 animate-spin"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        />
                      </svg>
                    )}
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Feedback'}</span>
                  </button>
                </motion.div>
              </form>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
}

export default Feedback;
