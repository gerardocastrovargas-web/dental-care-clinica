document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initLanguageToggle();
  initScrollReveal();
  initCounters();
  initMobileMenu();
  initContactForm();
});

// Current language state (persists in user's browser)
let currentLang = localStorage.getItem('preferredLang') || 'es';

// Translation Dictionary
const translations = {
  es: {
    // Navbar
    "nav-home": "Inicio",
    "nav-about": "Nosotros",
    "nav-services": "Servicios",
    "nav-how": "Cómo Trabajamos",
    "nav-testimonials": "Testimonios",
    "nav-contact": "Contacto",
    "nav-cta-btn": "Agendar cita",
    
    // Hero
    "hero-badge": `<svg class="h-4.5 w-4.5 text-clinicalYellow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        Mexicali, Baja California`,
    "hero-title": `Dentistas especializados en <span class="font-serif-italic text-clinicalYellow italic block sm:inline font-normal font-serif">sonrisas</span>`,
    "hero-sub": "Certificados por el Consejo Dental Mexicano. Combinamos tecnología de vanguardia y atención humana premium para que nunca dejes de sonreír.",
    "hero-btn-book": `<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Agendar una cita`,
    "hero-btn-services": `Ver servicios
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>`,
    
    // Short Terms (Marquees and Tags)
    "term-ortho": "Ortodoncia",
    "term-crowns": "Coronas",
    "term-bridges": "Puentes",
    "term-periodontics": "Periodoncia",
    "term-whitening": "Blanqueamiento",
    "term-braces": "Brackets",
    "term-resins": "Resinas",
    "term-extractions": "Extracciones",
    "term-gums": "Encías Inflamadas",
    "term-amalgams": "Amalgamas",
    "term-crowns-bridges": "Coronas y Puentes",
    "stat-exp-suffix": " años",

    // About Us
    "about-tag": "Sobre Nosotros",
    "about-title": "Creamos sonrisas con propósito",
    "about-p1": "Somos dentistas especializados con la misión de que vuelvas a sonreír con alegría y confianza. Utilizamos materiales de excelente calidad y equipos tecnológicos de vanguardia para cada tratamiento.",
    "about-p2": "Contamos con gran experiencia en la colocación de puentes, coronas, frenos y resinas, así como en el tratamiento de encías inflamadas, extracciones y más. Ofrecemos créditos para que ningún paciente se quede sin su tratamiento.",
    "about-cert-title": "Certificación Consejo Dental Mexicano",
    "about-cert-text": "Avalados por el organismo nacional más exigente de la odontología mexicana. Tu seguridad y salud son nuestra prioridad.",
    "about-quote": `"Vuelve a sonreír con <span class="font-serif-italic text-clinicalBlue italic font-normal font-serif">confianza</span>."`,
    "about-dentist-tag": "Director Clínico",
    "about-dentist-specialty": "Especialista en Ortodoncia",
    "about-dentist-label-lic": "Cédula Profesional",
    "about-dentist-label-spec": "Cédula Especialidad",
    "about-dentist-label-univ": "Universidad",
    "about-dentist-label-post": "Posgrado",
    
    // Services
    "services-tag": "Tratamientos",
    "services-title": "Lo que hacemos por ti",
    "services-sub": "Especialistas certificados para cada área de tu salud bucal.",
    "services-btn-price": `Consultar precio
          <svg class="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>`,
    "service-01-title": "Ortodoncia y Brackets",
    "service-01-desc": "Corrección de la posición dental con brackets metálicos, estéticos o transparentes. Transformamos tu mordida y tu sonrisa.",
    "service-02-title": "Coronas y Puentes",
    "service-02-desc": "Restauraciones fijas de alta resistencia para recuperar la función y estética de piezas dañadas o perdidas.",
    "service-03-title": "Periodoncia",
    "service-03-desc": "Diagnóstico y tratamiento de encías inflamadas, sangrado y enfermedad periodontal. Protegemos la base de tus dientes.",
    "service-04-title": "Blanqueamiento",
    "service-04-desc": "Tratamientos para recuperar el blanco natural de tus dientes con resultados visibles desde la primera sesión.",
    "service-05-title": "Resinas y Amalgamas",
    "service-05-desc": "Restauraciones estéticas con resina compuesta del color del diente. Reparamos caries y fracturas con precisión.",
    "service-06-title": "Extracciones y Endodoncia",
    "service-06-desc": "Extracciones simples y complejas, matar nervio (tratamiento de conductos). Procedimientos seguros y sin dolor.",
    
    // Mid CTA
    "mid-cta-tag": "Tu salud es primero",
    "mid-cta-title": "Tu mejor sonrisa comienza hoy",
    "mid-cta-sub": "Estamos listos para brindarte la atención médica premium que mereces. Agenda tu primera consulta de valoración diagnóstica sin compromiso.",
    "mid-cta-btn": "Agendar una Cita Ahora",
    
    // How We Work
    "how-tag": "Cómo Trabajamos",
    "how-title": "Tu experiencia, paso a paso",
    "how-step1-title": "Primer contacto",
    "how-step1-desc": "Llámanos o escríbenos. Te orientamos sobre el tratamiento que necesitas y agendamos tu visita.",
    "how-step2-title": "Diagnóstico",
    "how-step2-desc": "Evaluación completa con el especialista. Radiografías y plan de tratamiento personalizado.",
    "how-step3-title": "Tratamiento",
    "how-step3-desc": "Procedimiento con materiales de primera calidad y equipos de vanguardia. Siempre con tu comodidad como prioridad.",
    "how-step4-title": "Seguimiento",
    "how-step4-desc": "Te acompañamos en cada etapa del proceso. Revisiones y ajustes para garantizar los mejores resultados.",
    "how-payment-title": "Formas de pago flexibles",
    "how-payment-sub": "Facilitamos tu tratamiento. También ofrecemos crédito directo.",
    "how-payment-cash": "Efectivo",
    "how-payment-trans": "Transferencia",
    "how-payment-dep": "Depósito",
    "how-payment-check": "Cheque",
    "how-payment-credit": "Crédito Directo",
    
    // Stats
    "stat-patients": "Pacientes atendidos",
    "stat-exp": "De experiencia",
    "stat-sat": "Satisfacción del paciente",
    
    // Testimonials
    "test-tag": "Opiniones",
    "test-title": "La voz de nuestros pacientes",
    "test-01-desc": `"La atención del C.D. Genaro y su equipo fue excepcional. Me realicé un tratamiento de ortodoncia y el cambio en mi sonrisa es increíble. El financiamiento directo hizo todo muy fácil."`,
    "test-02-desc": `"Excelente servicio y tecnología de punta. Me daba muchísimo miedo ir al dentista, pero las instalaciones tan premium y la calidez humana del trato me hicieron sentir cómodo y totalmente sin dolor."`,
    "test-03-desc": `"Me colocaron dos coronas de alta resistencia sobre implantes y el resultado estético es súper natural. Se nota que usan materiales de primer nivel y cuidan cada detalle minucioso."`,
    
    // Gallery
    "gallery-tag": "Instalaciones",
    "gallery-title": "Galería de Experiencia del Paciente",
    
    // Contact Form
    "contact-tag": "Agenda Hoy",
    "contact-title": "Solicitar Información",
    "contact-label-name": "Nombre Completo *",
    "contact-label-phone": "Teléfono *",
    "contact-label-email": "Correo Electrónico *",
    "contact-label-msg": "Mensaje / Tratamiento de Interés *",
    "contact-btn": `Solicitar Información
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>`,
    "contact-info-title": "¿Listo para sonreír de nuevo?",
    "contact-info-sub": "Cuéntanos qué necesitas. Te atendemos con gusto, sin compromiso, y te asesoramos sobre el mejor tratamiento para ti.",
    "contact-info-address": "Dirección",
    "contact-info-phones": "Teléfonos",
    "contact-info-email": "Correo Electrónico",
    "contact-info-hours": "Horario de Atención",
    "contact-hours-week": "Lun. – Vie.",
    "contact-hours-sat": "Sábado",
    "contact-hours-sat-closed": "Cerrado",
    "contact-hours-sun": "Domingo",
    "contact-hours-sun-text": `09:00 – 13:00 <span class="text-[10px] font-bold text-slate-400 block sm:inline">(cita previa)</span>`,
    "contact-cta-tag": "Línea Directa Urgente",
    "contact-cta-btn": "Llamar ahora: 686-558-2622",
    
    // Footer
    "footer-tagline": "Cuidando de tu salud dental con tecnología de última generación y calidez humana. Líderes en tratamientos de ortodoncia y estética dental.",
    "footer-contact-title": "Contacto",
    "footer-cta-title": "Agenda cita",
    "footer-cta-desc": "Reserva hoy mismo tu espacio para valoración. Te contestaremos de inmediato.",
    "footer-cta-btn": "Agendar Cita en Línea",
    "footer-copyright": "© 2026 Grupo Happy Dental, Mexicali, BC. Todos los derechos reservados.",
    "footer-link-privacy": "Aviso de Privacidad",
    "footer-link-terms": "Términos de Servicio"
  },
  en: {
    // Navbar
    "nav-home": "Home",
    "nav-about": "About Us",
    "nav-services": "Services",
    "nav-how": "How It Works",
    "nav-testimonials": "Testimonials",
    "nav-contact": "Contact",
    "nav-cta-btn": "Book appointment",
    
    // Hero
    "hero-badge": `<svg class="h-4.5 w-4.5 text-clinicalYellow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        Mexicali, Baja California`,
    "hero-title": `Dentists specialized in <span class="font-serif-italic text-clinicalYellow italic block sm:inline font-normal font-serif">smiles</span>`,
    "hero-sub": "Certified by the Mexican Dental Council. We combine cutting-edge technology and premium human care so you never stop smiling.",
    "hero-btn-book": `<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Book an appointment`,
    "hero-btn-services": `View services
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>`,
    
    // Short Terms (Marquees and Tags)
    "term-ortho": "Orthodontics",
    "term-crowns": "Crowns",
    "term-bridges": "Bridges",
    "term-periodontics": "Periodontics",
    "term-whitening": "Teeth Whitening",
    "term-braces": "Braces",
    "term-resins": "Resins",
    "term-extractions": "Extractions",
    "term-gums": "Inflamed Gums",
    "term-amalgams": "Amalgams",
    "term-crowns-bridges": "Crowns & Bridges",
    "stat-exp-suffix": " years",

    // About Us
    "about-tag": "About Us",
    "about-title": "We create smiles with purpose",
    "about-p1": "We are specialized dentists with the mission of helping you smile again with joy and confidence. We use excellent quality materials and state-of-the-art technological equipment for each treatment.",
    "about-p2": "We have extensive experience in placing bridges, crowns, braces and resins, as well as in the treatment of inflamed gums, extractions and more. We offer credit options so no patient is left without treatment.",
    "about-cert-title": "Mexican Dental Council Certification",
    "about-cert-text": "Endorsed by the most demanding national organization of Mexican dentistry. Your safety and health are our priority.",
    "about-quote": `"Smile again with <span class="font-serif-italic text-clinicalBlue italic font-normal font-serif">confidence</span>."`,
    "about-dentist-tag": "Clinical Director",
    "about-dentist-specialty": "Orthodontics Specialist",
    "about-dentist-label-lic": "Professional License",
    "about-dentist-label-spec": "Specialty License",
    "about-dentist-label-univ": "University",
    "about-dentist-label-post": "Postgraduate",
    
    // Services
    "services-tag": "Treatments",
    "services-title": "What we do for you",
    "services-sub": "Certified specialists for each area of your oral health.",
    "services-btn-price": `Check price
          <svg class="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>`,
    "service-01-title": "Orthodontics & Brackets",
    "service-01-desc": "Correction of dental position using metallic, aesthetic or clear brackets. We transform your bite and your smile.",
    "service-02-title": "Crowns & Bridges",
    "service-02-desc": "High-resistance fixed restorations to recover the function and aesthetics of damaged or missing teeth.",
    "service-03-title": "Periodontics",
    "service-03-desc": "Diagnosis and treatment of inflamed gums, bleeding and periodontal disease. We protect the base of your teeth.",
    "service-04-title": "Teeth Whitening",
    "service-04-desc": "Treatments to restore the natural whiteness of your teeth with visible results from the first session.",
    "service-05-title": "Resins & Amalgams",
    "service-05-desc": "Aesthetic restorations with tooth-colored composite resin. We repair cavities and fractures with precision.",
    "service-06-title": "Extractions & Root Canals",
    "service-06-desc": "Simple and complex extractions, nerve removal (root canal treatments). Safe and pain-free procedures.",
    
    // Mid CTA
    "mid-cta-tag": "Your health comes first",
    "mid-cta-title": "Your best smile starts today",
    "mid-cta-sub": "We are ready to provide the premium medical care you deserve. Schedule your first diagnostic evaluation with no obligation.",
    "mid-cta-btn": "Schedule an Appointment Now",
    
    // How We Work
    "how-tag": "How We Work",
    "how-title": "Your experience, step by step",
    "how-step1-title": "First contact",
    "how-step1-desc": "Call or write to us. We guide you on the treatment you need and schedule your visit.",
    "how-step2-title": "Diagnosis",
    "how-step2-desc": "Complete evaluation with the specialist. X-rays and personalized treatment plan.",
    "how-step3-title": "Treatment",
    "how-step3-desc": "Procedure with top-quality materials and state-of-the-art equipment. Always with your comfort as priority.",
    "how-step4-title": "Follow-up",
    "how-step4-desc": "We accompany you in each stage of the process. Checkups and adjustments to guarantee the best results.",
    "how-payment-title": "Flexible payment options",
    "how-payment-sub": "We facilitate your treatment. We also offer direct credit.",
    "how-payment-cash": "Cash",
    "how-payment-trans": "Bank Transfer",
    "how-payment-dep": "Deposit",
    "how-payment-check": "Check",
    "how-payment-credit": "Direct Credit",
    
    // Stats
    "stat-patients": "Patients treated",
    "stat-exp": "Years of experience",
    "stat-sat": "Patient satisfaction",
    
    // Testimonials
    "test-tag": "Reviews",
    "test-title": "Our patients' voice",
    "test-01-desc": `"The care from C.D. Genaro and his team was exceptional. I had orthodontic treatment and the change in my smile is incredible. The direct financing made everything very easy."`,
    "test-02-desc": `"Excellent service and state-of-the-art technology. I was very afraid of going to the dentist, but the premium facilities and the warm human treatment made me feel comfortable and completely pain-free."`,
    "test-03-desc": `"I received two high-strength crowns on implants and the aesthetic result is super natural. You can tell they use top-tier materials and care about every detail."`,
    
    // Gallery
    "gallery-tag": "Facilities",
    "gallery-title": "Patient Experience Gallery",
    
    // Contact Form
    "contact-tag": "Book Today",
    "contact-title": "Request Information",
    "contact-label-name": "Full Name *",
    "contact-label-phone": "Phone *",
    "contact-label-email": "Email *",
    "contact-label-msg": "Message / Treatment of Interest *",
    "contact-btn": `Request Information
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>`,
    "contact-info-title": "Ready to smile again?",
    "contact-info-sub": "Tell us what you need. We are happy to help, with no obligation, and advise you on the best treatment for you.",
    "contact-info-address": "Address",
    "contact-info-phones": "Phones",
    "contact-info-email": "Email Address",
    "contact-info-hours": "Working Hours",
    "contact-hours-week": "Mon. – Fri.",
    "contact-hours-sat": "Saturday",
    "contact-hours-sat-closed": "Closed",
    "contact-hours-sun": "Sunday",
    "contact-hours-sun-text": `09:00 – 13:00 <span class="text-[10px] font-bold text-slate-400 block sm:inline">(appt. required)</span>`,
    "contact-cta-tag": "Urgent Direct Line",
    "contact-cta-btn": "Call now: 686-558-2622",
    
    // Footer
    "footer-tagline": "Caring for your dental health with state-of-the-art technology and human warmth. Leaders in orthodontics and cosmetic dental treatments.",
    "footer-contact-title": "Contact",
    "footer-cta-title": "Book appointment",
    "footer-cta-desc": "Reserve your spot for assessment today. We will reply to you immediately.",
    "footer-cta-btn": "Book Appointment Online",
    "footer-copyright": "© 2026 Grupo Happy Dental, Mexicali, BC. All rights reserved.",
    "footer-link-privacy": "Privacy Notice",
    "footer-link-terms": "Terms of Service"
  }
};

/**
 * Dynamic Navbar Scroll Transition & Language Toggle Box Color Updating
 */
function initNavbar() {
  const header = document.getElementById('main-header');
  const logoLight = document.getElementById('logo-light');
  const logoDark = document.getElementById('logo-dark');
  const navLinks = document.querySelectorAll('.nav-link');
  const ctaBtn = document.getElementById('nav-cta');
  
  if (!header) return;

  const handleScroll = () => {
    const isScrolled = window.scrollY > 50;
    const langBox = document.getElementById('lang-selector-desktop');
    const langSeparator = langBox ? langBox.querySelector('.lang-separator') : null;

    if (isScrolled) {
      // Scrolled State
      header.classList.add('glass-nav', 'py-3');
      header.classList.remove('bg-transparent', 'py-5', 'border-transparent');
      
      // Toggle logo visibility
      if (logoLight) logoLight.classList.add('hidden');
      if (logoDark) logoDark.classList.remove('hidden');
      
      // Change link colors
      navLinks.forEach(link => {
        link.classList.add('text-slate-700', 'hover:text-clinicalBlue');
        link.classList.remove('text-white', 'hover:text-clinicalYellow');
      });
      
      // Update CTA button styling
      if (ctaBtn) {
        ctaBtn.classList.add('bg-clinicalBlue', 'text-white', 'hover:bg-clinicalBlue-dark');
        ctaBtn.classList.remove('bg-white', 'text-clinicalBlue', 'hover:bg-clinicalYellow');
      }

      // Update Desktop Language Box styling
      if (langBox) {
        langBox.classList.add('border-slate-200', 'text-slate-700');
        langBox.classList.remove('border-white/20', 'text-white');
      }
      if (langSeparator) {
        langSeparator.classList.add('text-slate-300');
        langSeparator.classList.remove('text-white/25');
      }
    } else {
      // Initial Transparent State
      header.classList.remove('glass-nav', 'py-3');
      header.classList.add('bg-transparent', 'py-5', 'border-transparent');
      
      // Toggle logo visibility
      if (logoLight) logoLight.classList.remove('hidden');
      if (logoDark) logoDark.classList.add('hidden');
      
      // Change link colors
      navLinks.forEach(link => {
        link.classList.remove('text-slate-700', 'hover:text-clinicalBlue');
        link.classList.add('text-white', 'hover:text-clinicalYellow');
      });
      
      // Update CTA button styling
      if (ctaBtn) {
        ctaBtn.classList.remove('bg-clinicalBlue', 'text-white', 'hover:bg-clinicalBlue-dark');
        ctaBtn.classList.add('bg-white', 'text-clinicalBlue', 'hover:bg-clinicalYellow');
      }

      // Update Desktop Language Box styling
      if (langBox) {
        langBox.classList.remove('border-slate-200', 'text-slate-700');
        langBox.classList.add('border-white/20', 'text-white');
      }
      if (langSeparator) {
        langSeparator.classList.remove('text-slate-300');
        langSeparator.classList.add('text-white/25');
      }
    }

    // Refresh button color states
    updateLanguageButtons(currentLang);
  };

  // Run once at start and on scroll
  handleScroll();
  window.addEventListener('scroll', handleScroll);
}

/**
 * Language Toggling Engine
 */
function initLanguageToggle() {
  const buttons = document.querySelectorAll('.lang-btn');
  
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      changeLanguage(lang);
    });
  });

  // Apply initial translations
  changeLanguage(currentLang);
}

/**
 * Translation Runner
 */
function changeLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('preferredLang', lang);

  // Set document language attribute for screen readers
  document.documentElement.setAttribute('lang', lang);

  // Loop and replace contents of i18n nodes
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });

  // Dynamic Form Field Placeholders
  const nameInput = document.getElementById('form-name');
  const phoneInput = document.getElementById('form-phone');
  const emailInput = document.getElementById('form-email');
  const msgInput = document.getElementById('form-message');

  if (nameInput) nameInput.placeholder = lang === 'es' ? 'Ej. Juan Pérez' : 'e.g. John Doe';
  if (phoneInput) phoneInput.placeholder = lang === 'es' ? 'Ej. 686-558-2622' : 'e.g. 686-558-2622';
  if (emailInput) emailInput.placeholder = lang === 'es' ? 'Ej. juan@correo.com' : 'e.g. john@email.com';
  if (msgInput) msgInput.placeholder = lang === 'es' ? 'Cuéntanos brevemente qué tratamiento necesitas...' : 'Tell us briefly what treatment you need...';

  // Dynamic Counter Suffix Updates (años vs years)
  const expCounter = document.getElementById('stat-experience-counter');
  if (expCounter) {
    const target = expCounter.getAttribute('data-target');
    const suffix = lang === 'es' ? ' años' : ' years';
    expCounter.setAttribute('data-suffix', suffix);
    
    // If the counter finished animating (contains text), update text directly
    if (expCounter.textContent.includes('años') || expCounter.textContent.includes('years') || expCounter.textContent.includes('+10')) {
      expCounter.textContent = '+' + target + suffix;
    }
  }

  // Visual highlights for current language buttons
  updateLanguageButtons(lang);
}

/**
 * Visual Styling for ES/EN Active and Inactive Toggle Buttons
 */
function updateLanguageButtons(lang) {
  const isScrolled = window.scrollY > 50;
  const langBtns = document.querySelectorAll('.lang-btn');

  langBtns.forEach(btn => {
    const btnLang = btn.getAttribute('data-lang');
    const isDesktop = btn.closest('#lang-selector-desktop') !== null;

    if (isDesktop) {
      if (btnLang === lang) {
        // Active Button
        if (isScrolled) {
          btn.className = 'lang-btn focus:outline-none font-bold text-clinicalBlue';
        } else {
          btn.className = 'lang-btn focus:outline-none font-bold text-clinicalYellow';
        }
      } else {
        // Inactive Button
        if (isScrolled) {
          btn.className = 'lang-btn focus:outline-none font-medium text-slate-500 hover:text-clinicalBlue';
        } else {
          btn.className = 'lang-btn focus:outline-none font-medium text-white/70 hover:text-clinicalYellow';
        }
      }
    } else {
      // Mobile Active/Inactive state
      if (btnLang === lang) {
        btn.className = 'lang-btn focus:outline-none font-bold text-clinicalBlue';
      } else {
        btn.className = 'lang-btn focus:outline-none font-medium text-slate-500 hover:text-clinicalBlue';
      }
    }
  });
}

/**
 * Scroll Reveal Animations (Intersection Observer)
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/**
 * Animated Counter Stats
 */
function initCounters() {
  const counterSection = document.getElementById('stats-section');
  const counters = document.querySelectorAll('.stat-number');
  let animated = false;

  if (!counterSection || counters.length === 0) return;

  const startCounting = () => {
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const suffixKey = counter.getAttribute('data-i18n-suffix');
      const suffix = suffixKey ? (translations[currentLang][suffixKey] || '') : (counter.getAttribute('data-suffix') || '');
      const prefix = counter.getAttribute('data-prefix') || '';
      let current = 0;
      const duration = 2000;
      const stepTime = Math.max(Math.floor(duration / target), 15);
      
      const increment = () => {
        const step = Math.ceil(target / (duration / stepTime));
        current += step;
        if (current >= target) {
          // Re-evaluate suffix when setting the final count
          const finalSuffix = suffixKey ? (translations[currentLang][suffixKey] || '') : (counter.getAttribute('data-suffix') || '');
          counter.textContent = prefix + target + finalSuffix;
        } else {
          const midSuffix = suffixKey ? (translations[currentLang][suffixKey] || '') : (counter.getAttribute('data-suffix') || '');
          counter.textContent = prefix + current + midSuffix;
          setTimeout(increment, stepTime);
        }
      };
      
      increment();
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        startCounting();
        animated = true;
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(counterSection);
}

/**
 * Mobile Hamburger Menu Toggle
 */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  
  if (!menuBtn || !mobileMenu) return;

  const toggleMenu = () => {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', !isExpanded);
    
    if (!isExpanded) {
      mobileMenu.classList.remove('hidden');
      setTimeout(() => {
        mobileMenu.classList.remove('opacity-0', '-translate-y-4');
      }, 10);
    } else {
      mobileMenu.classList.add('opacity-0', '-translate-y-4');
      const transitionEnd = () => {
        mobileMenu.classList.add('hidden');
        mobileMenu.removeEventListener('transitionend', transitionEnd);
      };
      mobileMenu.addEventListener('transitionend', transitionEnd);
    }
  };

  menuBtn.addEventListener('click', toggleMenu);
  
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (!mobileMenu.classList.contains('hidden')) {
        toggleMenu();
      }
    });
  });
}

/**
 * Contact Form Simulation with visual feedback
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  
  if (!form || !submitBtn) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('form-name').value.trim();
    const phone = document.getElementById('form-phone').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !phone || !email || !message) {
      alert(currentLang === 'es' ? 'Por favor, rellene todos los campos obligatorios.' : 'Please fill in all required fields.');
      return;
    }

    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      ${currentLang === 'es' ? 'Procesando...' : 'Processing...'}
    `;

    setTimeout(() => {
      submitBtn.classList.remove('bg-clinicalBlue', 'hover:bg-clinicalBlue-dark');
      submitBtn.classList.add('bg-emerald-600');
      submitBtn.innerHTML = `
        <svg class="-ml-1 mr-2 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
        </svg>
        ${currentLang === 'es' ? '¡Información Solicitada!' : '¡Information Requested!'}
      `;

      createSuccessAlert();

      form.reset();

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.classList.add('bg-clinicalBlue', 'hover:bg-clinicalBlue-dark');
        submitBtn.classList.remove('bg-emerald-600');
        submitBtn.innerHTML = originalText;
      }, 3000);

    }, 1500);
  });
}

function createSuccessAlert() {
  const alertContainer = document.createElement('div');
  alertContainer.className = 'fixed bottom-24 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 z-50 transition-all duration-500 transform translate-y-8 opacity-0 glass-card';
  alertContainer.style.backgroundColor = 'rgba(15, 23, 42, 0.9)';
  
  const title = currentLang === 'es' ? 'Mensaje enviado' : 'Message sent';
  const desc = currentLang === 'es' ? 'Nos pondremos en contacto contigo a la brevedad.' : 'We will get in touch with you shortly.';

  alertContainer.innerHTML = `
    <div class="h-8 w-8 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center shrink-0">
      <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </div>
    <div>
      <h4 class="font-bold text-white text-sm">${title}</h4>
      <p class="text-xs text-slate-300">${desc}</p>
    </div>
  `;

  document.body.appendChild(alertContainer);

  setTimeout(() => {
    alertContainer.classList.remove('translate-y-8', 'opacity-0');
  }, 50);

  setTimeout(() => {
    alertContainer.classList.add('translate-y-8', 'opacity-0');
    setTimeout(() => {
      alertContainer.remove();
    }, 500);
  }, 4000);
}
