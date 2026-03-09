import { motion } from 'framer-motion'
import { FaChild, FaHeart, FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function KidsSection() {
  return (
    <section id="ninos" className="relative py-24 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 via-primary-dark to-primary-dark" />
      <div className="absolute top-20 left-10 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-60 h-60 bg-accent/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                <FaChild className="text-secondary-light" />
              </div>
              <span className="text-secondary-light font-semibold text-sm uppercase tracking-wider">
                Odontología Pediátrica
              </span>
            </div>

            <h2 className="font-heading font-bold text-3xl sm:text-4xl mb-6">
              Cuidamos la sonrisa de{' '}
              <span className="text-secondary-light">tus pequeños</span>
            </h2>
            <p className="text-text-muted leading-relaxed mb-8">
              Sabemos que llevar a los niños al dentista puede ser todo un reto. En Novo Smile creamos un
              ambiente amigable y divertido para que tus hijos se sientan cómodos y seguros durante cada visita.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {siteConfig.kidsServices.map((service, i) => (
                <motion.div
                  key={service}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3 border border-white/5"
                >
                  <FaHeart className="text-secondary-light shrink-0 text-xs" />
                  <span className="text-sm text-text-muted">{service}</span>
                </motion.div>
              ))}
            </div>

            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-whatsapp hover:bg-whatsapp-dark text-white px-7 py-3.5 rounded-full font-bold transition-all hover:scale-105"
            >
              <FaWhatsapp className="text-lg" />
              Agenda cita para tu hijo
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/post_1.jpg"
                alt="Odontología pediátrica en Novo Smile"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -top-4 -right-4 bg-gradient-to-br from-secondary to-secondary-light rounded-2xl p-5 shadow-xl">
              <FaChild className="text-white text-3xl" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
