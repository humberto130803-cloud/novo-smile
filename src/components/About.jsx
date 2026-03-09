import { motion } from 'framer-motion'
import { FaCheckCircle } from 'react-icons/fa'

const features = [
  'Tecnología dental moderna',
  'Ambiente cómodo y seguro',
  'Atención personalizada',
  'Equipo profesional calificado',
  'Especialistas en niños',
  'Precios accesibles',
]

export default function About() {
  return (
    <section className="relative py-24 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute inset-0 bg-primary-dark" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80"
                  alt="Interior de clínica dental"
                  className="w-full h-[400px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-primary to-secondary rounded-2xl p-6 shadow-xl">
                <div className="font-heading font-bold text-3xl text-white">84+</div>
                <div className="text-white/80 text-sm">Reseñas positivas</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary-light font-semibold text-sm uppercase tracking-wider">Sobre Nosotros</span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl mt-3 mb-6">
              Tu clínica dental de{' '}
              <span className="text-primary-light">confianza</span> en David
            </h2>
            <p className="text-text-muted leading-relaxed mb-8">
              En Novo Smile nos dedicamos a cuidar la salud bucal de toda tu familia. Ofrecemos servicios de
              ortodoncia, implantes, carillas cerámicas y odontología pediátrica con un equipo profesional
              comprometido con tu bienestar y el de tus hijos.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <FaCheckCircle className="text-whatsapp shrink-0" />
                  <span className="text-text-muted text-sm">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
