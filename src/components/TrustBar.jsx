import { motion } from 'framer-motion'
import { FaStar, FaGoogle, FaInstagram, FaShieldAlt } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const stats = [
  {
    icon: <FaGoogle className="text-2xl" />,
    value: `${siteConfig.googleRating}`,
    label: 'Google Rating',
    extra: '★★★★★',
  },
  {
    icon: <FaStar className="text-2xl" />,
    value: `${siteConfig.googleReviews}+`,
    label: 'Reseñas',
  },
  {
    icon: <FaInstagram className="text-2xl" />,
    value: siteConfig.instagramFollowers,
    label: 'Seguidores',
  },
  {
    icon: <FaShieldAlt className="text-2xl" />,
    value: 'Confianza',
    label: 'Garantizada',
  },
]

export default function TrustBar() {
  return (
    <section className="relative -mt-1 bg-gradient-to-r from-primary via-primary-light to-secondary py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-center gap-3 justify-center"
            >
              <div className="text-white/80">{stat.icon}</div>
              <div>
                <div className="font-heading font-bold text-xl text-white">{stat.value}</div>
                <div className="text-white/70 text-xs font-medium uppercase tracking-wider">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
