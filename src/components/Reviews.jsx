import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaStar, FaGoogle, FaChevronLeft, FaChevronRight, FaQuoteLeft } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Reviews() {
  const [current, setCurrent] = useState(0)
  const reviews = siteConfig.reviews
  const visibleCount = typeof window !== 'undefined' && window.innerWidth >= 768 ? 3 : 1

  const next = () => setCurrent((prev) => (prev + 1) % reviews.length)
  const prev = () => setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length)

  const getVisibleReviews = () => {
    const result = []
    for (let i = 0; i < Math.min(visibleCount, reviews.length); i++) {
      result.push(reviews[(current + i) % reviews.length])
    }
    return result
  }

  return (
    <section id="resenas" className="relative py-24 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute inset-0 bg-primary-dark" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary-light font-semibold text-sm uppercase tracking-wider">Testimonios</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl mt-3">
            Lo que dicen nuestros{' '}
            <span className="text-primary-light">pacientes</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <FaGoogle className="text-xl text-primary-light" />
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-yellow-400 text-sm" />
              ))}
            </div>
            <span className="text-text-muted">
              {siteConfig.googleRating} / 5.0 — {siteConfig.googleReviews} reseñas
            </span>
          </div>
        </motion.div>

        <div className="relative">
          <div className="grid md:grid-cols-3 gap-6">
            <AnimatePresence mode="wait">
              {getVisibleReviews().map((review, i) => (
                <motion.div
                  key={`${current}-${i}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-card rounded-2xl p-6 border border-white/5 relative"
                >
                  <FaQuoteLeft className="text-primary/20 text-3xl absolute top-4 right-4" />
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(review.rating)].map((_, j) => (
                      <FaStar key={j} className="text-yellow-400 text-sm" />
                    ))}
                  </div>
                  <p className="text-text-muted text-sm leading-relaxed mb-4">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-heading font-bold text-sm text-white">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-white">{review.name}</div>
                      <div className="text-xs text-text-muted flex items-center gap-1">
                        <FaGoogle className="text-xs" /> Reseña de Google
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white transition-colors"
              aria-label="Anterior"
            >
              <FaChevronLeft />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white transition-colors"
              aria-label="Siguiente"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
