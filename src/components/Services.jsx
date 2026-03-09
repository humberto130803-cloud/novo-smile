import { motion } from 'framer-motion'
import { FaTeethOpen, FaTooth, FaSmile, FaStethoscope, FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const iconMap = {
  FaTeethOpen: <FaTeethOpen />,
  FaTooth: <FaTooth />,
  FaSmile: <FaSmile />,
  FaStethoscope: <FaStethoscope />,
}

export default function Services() {
  return (
    <section id="servicios" className="relative py-24 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&q=80')`,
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
          <span className="text-primary-light font-semibold text-sm uppercase tracking-wider">Nuestros Servicios</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mt-3">
            Cuidado dental{' '}
            <span className="bg-gradient-to-r from-primary-light to-accent bg-clip-text text-transparent">integral</span>
          </h2>
          <p className="text-text-muted mt-4 max-w-2xl mx-auto">
            Ofrecemos una amplia gama de servicios odontológicos para toda la familia, con tecnología moderna y un equipo profesional dedicado.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {siteConfig.services.map((service, i) => (
            <motion.div
              key={service.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden bg-card border border-white/5 hover:border-primary/30 transition-all duration-500"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.category}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-primary/90 backdrop-blur-sm flex items-center justify-center text-white text-xl">
                  {iconMap[service.icon]}
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-heading font-bold text-xl mb-2 text-white group-hover:text-primary-light transition-colors">
                  {service.category}
                </h3>
                <p className="text-text-muted text-sm mb-4 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-text-muted">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-light shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-whatsapp hover:bg-whatsapp-dark text-white px-8 py-4 rounded-full font-bold transition-all hover:scale-105 shadow-lg shadow-whatsapp/25"
          >
            <FaWhatsapp className="text-xl" />
            Consulta por tu tratamiento
          </a>
        </motion.div>
      </div>
    </section>
  )
}
