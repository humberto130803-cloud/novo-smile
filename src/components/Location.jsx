import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaClock, FaPhone, FaWhatsapp, FaInstagram } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicacion" className="relative py-24 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-primary-dark/95" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary-light font-semibold text-sm uppercase tracking-wider">Encuéntranos</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl mt-3">
            Nuestra{' '}
            <span className="text-primary-light">ubicación</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="bg-card rounded-2xl p-6 border border-white/5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                  <FaMapMarkerAlt className="text-primary-light text-xl" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg mb-1">Dirección</h3>
                  <p className="text-text-muted text-sm leading-relaxed">{siteConfig.address}</p>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-2xl p-6 border border-white/5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                  <FaClock className="text-primary-light text-xl" />
                </div>
                <div className="w-full">
                  <h3 className="font-heading font-bold text-lg mb-3">Horarios</h3>
                  <div className="space-y-2">
                    {siteConfig.hours.map((h) => (
                      <div key={h.day} className="flex justify-between text-sm">
                        <span className="text-text-muted">{h.day}</span>
                        <span className={h.time === 'Cerrado' ? 'text-red-400 font-medium' : 'text-white font-medium'}>
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-2xl p-6 border border-white/5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                  <FaPhone className="text-primary-light text-xl" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg mb-3">Contacto</h3>
                  <div className="space-y-3">
                    <a
                      href={siteConfig.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-sm text-text-muted hover:text-whatsapp transition-colors"
                    >
                      <FaWhatsapp className="text-whatsapp" />
                      {siteConfig.phone}
                    </a>
                    <a
                      href={siteConfig.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-sm text-text-muted hover:text-secondary-light transition-colors"
                    >
                      <FaInstagram className="text-secondary-light" />
                      {siteConfig.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden h-full min-h-[400px] border border-white/5"
          >
            <iframe
              src={siteConfig.googleMapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Novo Smile"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
