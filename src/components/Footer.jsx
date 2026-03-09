import { FaWhatsapp, FaInstagram, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.jpg" alt="Novo Smile" className="h-10 rounded-lg" />
              <span className="font-heading font-bold text-lg text-white">
                NOVO<span className="text-primary-light">SMILE</span>
              </span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed">
              Tu clínica odontológica de confianza en David, Chiriquí. Cuidamos la sonrisa de toda tu familia.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white mb-4">Servicios</h4>
            <ul className="space-y-2 text-sm text-text-muted">
              <li>Ortodoncia</li>
              <li>Implantes Dentales</li>
              <li>Carillas Cerámicas</li>
              <li>Odontología General</li>
              <li>Odontología Pediátrica</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white mb-4">Horario</h4>
            <ul className="space-y-2 text-sm text-text-muted">
              <li>Lun – Vie: 9:00 a.m. – 6:00 p.m.</li>
              <li>Sábado: 8:00 a.m. – 2:00 p.m.</li>
              <li>Domingo: Cerrado</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-text-muted hover:text-whatsapp transition-colors"
                >
                  <FaWhatsapp className="text-whatsapp" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-text-muted hover:text-secondary-light transition-colors"
                >
                  <FaInstagram className="text-secondary-light" />
                  {siteConfig.instagramHandle}
                </a>
              </li>
              <li className="flex items-start gap-2 text-text-muted">
                <FaMapMarkerAlt className="text-primary-light shrink-0 mt-0.5" />
                <span>{siteConfig.addressShort}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-muted">
          <span>&copy; {new Date().getFullYear()} {siteConfig.fullName}. Todos los derechos reservados.</span>
          <span>
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-light hover:text-white transition-colors"
            >
              Axiom Software &amp; AI Solutions
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
