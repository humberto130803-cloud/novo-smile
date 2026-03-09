import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhone } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section className="relative py-24 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary/90 to-secondary/90" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-6">
            ¿Listo para tu nueva sonrisa?
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Agenda tu cita hoy y da el primer paso hacia una sonrisa más saludable y brillante.
            Estamos aquí para cuidar de ti y tu familia.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-whatsapp hover:bg-whatsapp-dark text-white px-10 py-5 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-lg shadow-black/20"
            >
              <FaWhatsapp className="text-2xl" />
              Escríbenos por WhatsApp
            </a>
            <a
              href={`tel:+507${siteConfig.phone.replace('-', '')}`}
              className="flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 text-white px-10 py-5 rounded-full font-bold text-lg transition-all backdrop-blur-sm border border-white/20"
            >
              <FaPhone className="text-lg" />
              {siteConfig.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
