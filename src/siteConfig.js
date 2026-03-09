const siteConfig = {
  businessName: 'Novo Smile',
  fullName: 'Clínica Odontológica Novo Smile',
  tagline: 'Tu sonrisa, nuestra pasión',
  subtitle: 'Ortodoncia, implantes y odontología pediátrica en David, Chiriquí',
  phone: '6237-3719',
  whatsapp: 'https://wa.me/50762373719?text=Hola%2C%20me%20gustaría%20agendar%20una%20cita%20en%20Novo%20Smile.',
  whatsappSimple: 'https://wa.me/50762373719',
  instagram: 'https://instagram.com/novo.smile',
  instagramHandle: '@novo.smile',
  address: 'Planta baja, Avenida 5ta Oeste con Calle B Sur, edificio del Gimnasio Power Fitness, David, Chiriquí',
  addressShort: 'Ave. 5ta Oeste, David, Chiriquí',
  googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3942.5!2d-82.4308!3d8.4333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwMjYnMDAuMCJOIDgywrAyNSc1MS4wIlc!5e0!3m2!1ses!2spa!4v1700000000000',
  googleRating: 4.8,
  googleReviews: 84,
  instagramFollowers: '5,000+',

  hours: [
    { day: 'Lunes', time: '9:00 a.m. – 6:00 p.m.' },
    { day: 'Martes', time: '9:00 a.m. – 6:00 p.m.' },
    { day: 'Miércoles', time: '9:00 a.m. – 6:00 p.m.' },
    { day: 'Jueves', time: '9:00 a.m. – 6:00 p.m.' },
    { day: 'Viernes', time: '9:00 a.m. – 6:00 p.m.' },
    { day: 'Sábado', time: '8:00 a.m. – 2:00 p.m.' },
    { day: 'Domingo', time: 'Cerrado' },
  ],

  services: [
    {
      category: 'Ortodoncia',
      icon: 'FaTeethOpen',
      description: 'Corregimos la alineación de tus dientes para una sonrisa perfecta y funcional.',
      items: ['Brackets metálicos', 'Brackets estéticos', 'Ortodoncia correctiva'],
      image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80',
    },
    {
      category: 'Implantes Dentales',
      icon: 'FaTooth',
      description: 'Recupera tus dientes perdidos con implantes de alta calidad y tecnología moderna.',
      items: ['Implantes unitarios', 'Implantes múltiples', 'Rehabilitación completa'],
      image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&q=80',
    },
    {
      category: 'Carillas Cerámicas',
      icon: 'FaSmile',
      description: 'Transforma tu sonrisa con carillas de porcelana de aspecto natural.',
      items: ['Carillas de porcelana', 'Diseño de sonrisa', 'Blanqueamiento dental'],
      image: 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=600&q=80',
    },
    {
      category: 'Odontología General',
      icon: 'FaStethoscope',
      description: 'Cuidado dental integral para mantener tu salud bucal en óptimas condiciones.',
      items: ['Limpieza dental', 'Extracciones', 'Restauraciones', 'Endodoncia'],
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&q=80',
    },
  ],

  kidsServices: [
    'Limpieza dental infantil',
    'Extracciones',
    'Calzas (restauraciones)',
    'Sellantes de fosas y fisuras',
    'Pulpotomía',
    'Pulpectomía',
    'Coronas dentales infantiles',
  ],

  reviews: [
    {
      name: 'María G.',
      rating: 5,
      text: 'Excelente atención, muy profesionales y amables. Mi hijo se sintió muy cómodo durante todo el tratamiento. ¡Totalmente recomendados!',
    },
    {
      name: 'Carlos R.',
      rating: 5,
      text: 'El mejor servicio dental en David. Me hicieron mis implantes y quedaron perfectos. El equipo es muy atento y explica todo el procedimiento.',
    },
    {
      name: 'Ana P.',
      rating: 5,
      text: 'Llevo a mis tres hijos y siempre salen contentos. La doctora tiene mucha paciencia con los niños. Las instalaciones son muy limpias y modernas.',
    },
    {
      name: 'Roberto M.',
      rating: 5,
      text: 'Me pusieron brackets y el resultado ha sido increíble. Muy puntuales con las citas y siempre te atienden con una sonrisa.',
    },
    {
      name: 'Lucía F.',
      rating: 5,
      text: 'Las carillas que me hicieron quedaron naturales y hermosas. Totalmente satisfecha con el resultado. Precio justo y excelente calidad.',
    },
    {
      name: 'José D.',
      rating: 4,
      text: 'Muy buena clínica, instalaciones modernas y equipo profesional. La limpieza dental fue rápida y sin dolor. Volveré sin duda.',
    },
  ],

  faq: [
    {
      q: '¿Cuáles son los horarios de atención?',
      a: 'Atendemos de lunes a viernes de 9:00 a.m. a 6:00 p.m. y los sábados de 8:00 a.m. a 2:00 p.m.',
    },
    {
      q: '¿Necesito cita previa?',
      a: 'Sí, recomendamos agendar tu cita con anticipación por WhatsApp al 6237-3719 para garantizar tu espacio.',
    },
    {
      q: '¿Atienden niños?',
      a: 'Sí, contamos con servicio de odontología pediátrica especializada. Ofrecemos limpiezas, sellantes, coronas y más para los más pequeños.',
    },
    {
      q: '¿Qué formas de pago aceptan?',
      a: 'Aceptamos efectivo, tarjetas de débito y crédito. Consulta por opciones de financiamiento para tratamientos mayores.',
    },
    {
      q: '¿Los implantes son dolorosos?',
      a: 'El procedimiento se realiza con anestesia local, por lo que no sentirás dolor durante la colocación. Después del procedimiento, las molestias son mínimas y controlables.',
    },
    {
      q: '¿Dónde queda la clínica exactamente?',
      a: 'Estamos en la planta baja del edificio del Gimnasio Power Fitness, en la Avenida 5ta Oeste con Calle B Sur, David, Chiriquí.',
    },
  ],

  navLinks: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Niños', href: '#ninos' },
    { label: 'Reseñas', href: '#resenas' },
    { label: 'Ubicación', href: '#ubicacion' },
    { label: 'FAQ', href: '#faq' },
  ],
}

export default siteConfig
