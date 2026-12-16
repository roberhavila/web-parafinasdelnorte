/**
 * Parafinas del Norte | main.js
 * Funcionalidades sin dependencias: ES/EN, menú móvil y año del pie.
 * Las traducciones se gestionan aquí para no duplicar la estructura HTML.
 */
(() => {
  'use strict';

  const CONTACT_EMAIL = 'info@parafinasdelnorte.com';
  const DEFAULT_LANGUAGE = 'es';
  const SUPPORTED_LANGUAGES = ['es', 'en'];
  const MOBILE_BREAKPOINT = 760;

  /**
   * Diccionario editorial. Cada clave data-i18n del HTML debe existir
   * en ambos idiomas. Editar siempre las dos traducciones a la vez.
   */
  const translations = {
    es: {
      pageTitle: 'Parafinas del Norte | Parafinas refinadas para la industria',
      pageDescription: 'Parafinas del Norte: suministro de parafinas refinadas para aplicaciones industriales en España y Europa. Más de 40 años de experiencia en el sector.',
      skipLink: 'Saltar al contenido',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      mainNavigation: 'Navegación principal',
      languageSelector: 'Seleccionar idioma',
      heroImageAlt: 'Parafina refinada con iluminación cálida',
      credentialsLabel: 'Nuestra trayectoria',
      companyImageAlt: 'Escena ilustrativa de suministro industrial y logística de parafinas',
      candlesImageAlt: 'Velas decorativas y en vaso en un entorno de fabricación',
      chemistryImageAlt: 'Aplicaciones finales en productos de limpieza, cosmética y pinturas',
      packagingImageAlt: 'Láminas de cartón corrugado y embalajes en una línea industrial',
      navHome: 'Inicio',
      navCompany: 'Empresa',
      navProducts: 'Productos',
      navSectors: 'Sectores',
      navContact: 'Contacto',
      heroEyebrow: 'Experiencia · Calidad · Confianza',
      heroTitle: 'Parafinas refinadas para aplicaciones industriales',
      heroDescription: 'Más de 40 años de experiencia internacional en el sector de la parafina, al servicio de empresas en España y Europa.',
      requestInfo: 'Solicitar información',
      credentialExperience: 'Años de experiencia internacional en el sector',
      credentialSpain: 'Presencia en España desde',
      credentialMarketsTitle: 'España y Europa',
      credentialMarkets: 'Ámbito comercial',
      companyEyebrow: 'Nuestra empresa',
      companyTitle: 'Experiencia y conocimiento del sector',
      companyParagraph1: 'Parafinas del Norte S.L. nace de una trayectoria de más de 40 años de experiencia internacional en el sector de la parafina y mantiene presencia en España desde 2017.',
      companyParagraph2: 'Trabajamos para ofrecer a cada cliente un suministro fiable de parafinas refinadas y una atención cercana, con conocimiento de las necesidades de distintas industrias.',
      productsEyebrow: 'Nuestros productos',
      productsTitle: 'Parafinas refinadas para la industria',
      productsIntro: 'Suministramos parafinas refinadas destinadas a diferentes aplicaciones industriales, con especial atención a la calidad, la fiabilidad y las necesidades de cada cliente.',
      productQualityTitle: 'Calidad',
      productQualityText: 'Selección de productos para responder a los requisitos de nuestros clientes.',
      productReliabilityTitle: 'Fiabilidad',
      productReliabilityText: 'Una relación comercial basada en la confianza y la continuidad.',
      productSupplyTitle: 'Suministro',
      productSupplyText: 'Atención a las necesidades de abastecimiento de empresas industriales.',
      sectorsEyebrow: 'Aplicaciones',
      sectorsTitle: 'Sectores a los que nos dirigimos',
      sectorsIntro: 'La parafina es una materia prima utilizada en distintos sectores. Conocemos la diversidad de aplicaciones y las necesidades de suministro de cada actividad.',
      candlesTitle: 'Velas y cererías',
      candlesText: 'Suministro de parafinas para un sector de amplia tradición y diferentes formatos de fabricación.',
      chemistryTitle: 'Industria química',
      chemistryText: 'Aplicaciones en diferentes procesos y productos industriales, como limpieza, cosmética y recubrimientos.',
      packagingTitle: 'Packaging',
      packagingText: 'Aplicaciones en el ámbito del embalaje, incluidos materiales de cartón corrugado.',
      reasonsEyebrow: 'Nuestro compromiso',
      reasonsTitle: 'Por qué elegirnos',
      reasonExperienceTitle: 'Experiencia',
      reasonExperienceText: 'Trayectoria internacional y conocimiento especializado del sector.',
      reasonQualityTitle: 'Calidad',
      reasonQualityText: 'Atención a la selección del producto y a la consistencia del suministro.',
      reasonKnowledgeTitle: 'Conocimiento sectorial',
      reasonKnowledgeText: 'Comprensión de distintos usos industriales de la parafina.',
      reasonServiceTitle: 'Atención personalizada',
      reasonServiceText: 'Contacto directo para conocer las necesidades de cada empresa.',
      contactEyebrow: 'Contacto',
      contactTitle: '¿Necesita más información?',
      contactText: 'Si desea consultar nuestras posibilidades de suministro, puede escribirnos directamente.',
      sendEmail: 'Enviar correo',
      inquirySubject: 'Solicitud de información'
    },
    en: {
      pageTitle: 'Parafinas del Norte | Refined paraffin wax for industry',
      pageDescription: 'Parafinas del Norte supplies refined paraffin wax for industrial applications in Spain and Europe, backed by over 40 years of industry experience.',
      skipLink: 'Skip to content',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      mainNavigation: 'Main navigation',
      languageSelector: 'Select language',
      heroImageAlt: 'Refined paraffin wax in warm lighting',
      credentialsLabel: 'Our background',
      companyImageAlt: 'Illustrative industrial supply and paraffin logistics scene',
      candlesImageAlt: 'Decorative and glass-container candles in a production setting',
      chemistryImageAlt: 'Finished cleaning, cosmetics and paint products',
      packagingImageAlt: 'Corrugated cardboard sheets and packaging on an industrial line',
      navHome: 'Home',
      navCompany: 'Company',
      navProducts: 'Products',
      navSectors: 'Industries',
      navContact: 'Contact',
      heroEyebrow: 'Experience · Quality · Trust',
      heroTitle: 'Refined paraffin wax for industrial applications',
      heroDescription: 'Over 40 years of international experience in the paraffin industry, serving businesses in Spain and across Europe.',
      requestInfo: 'Request information',
      credentialExperience: 'Years of international industry experience',
      credentialSpain: 'Operating in Spain since',
      credentialMarketsTitle: 'Spain and Europe',
      credentialMarkets: 'Commercial reach',
      companyEyebrow: 'Our company',
      companyTitle: 'Experience and industry knowledge',
      companyParagraph1: 'Parafinas del Norte S.L. draws on more than 40 years of international experience in the paraffin industry and has been operating in Spain since 2017.',
      companyParagraph2: 'We aim to provide every customer with a reliable supply of refined paraffin wax and attentive, personal service grounded in an understanding of different industries.',
      productsEyebrow: 'Our products',
      productsTitle: 'Refined paraffin wax for industry',
      productsIntro: 'We supply refined paraffin wax for a range of industrial applications, focusing on quality, reliability and each customer’s specific needs.',
      productQualityTitle: 'Quality',
      productQualityText: 'Carefully selected products to meet our customers’ requirements.',
      productReliabilityTitle: 'Reliability',
      productReliabilityText: 'Business relationships built on trust and continuity.',
      productSupplyTitle: 'Supply',
      productSupplyText: 'Supporting industrial companies with their sourcing needs.',
      sectorsEyebrow: 'Applications',
      sectorsTitle: 'Industries we serve',
      sectorsIntro: 'Paraffin wax is a raw material used in different industries. We understand the diversity of applications and the supply needs of each sector.',
      candlesTitle: 'Candles and candle making',
      candlesText: 'Refined paraffin wax supply for an established sector with a wide range of production formats.',
      chemistryTitle: 'Chemical industry',
      chemistryText: 'Applications in industrial processes and products, including cleaning, cosmetics and coatings.',
      packagingTitle: 'Packaging',
      packagingText: 'Applications in packaging, including corrugated cardboard materials.',
      reasonsEyebrow: 'Our commitment',
      reasonsTitle: 'Why choose us',
      reasonExperienceTitle: 'Experience',
      reasonExperienceText: 'International experience and specialist industry knowledge.',
      reasonQualityTitle: 'Quality',
      reasonQualityText: 'Attention to product selection and consistent supply.',
      reasonKnowledgeTitle: 'Industry knowledge',
      reasonKnowledgeText: 'Understanding of the different industrial uses of paraffin wax.',
      reasonServiceTitle: 'Personal service',
      reasonServiceText: 'Direct communication to understand each company’s needs.',
      contactEyebrow: 'Contact',
      contactTitle: 'Need more information?',
      contactText: 'If you would like to discuss our supply options, please get in touch by email.',
      sendEmail: 'Send an email',
      inquirySubject: 'Information request'
    }
  };

  const menuButton = document.querySelector('.menu-toggle');
  const mainNavigation = document.querySelector('.main-nav');
  const languageButtons = document.querySelectorAll('[data-language]');
  let activeLanguage = DEFAULT_LANGUAGE;

  /** Abre o cierra el menú y sincroniza su estado accesible. */
  function setMenuOpen(isOpen) {
    if (!menuButton || !mainNavigation) return;
    mainNavigation.classList.toggle('is-open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute(
      'aria-label',
      translations[activeLanguage][isOpen ? 'closeMenu' : 'openMenu']
    );
  }

  /** Traduce textos, atributos, metadatos y enlaces de consulta. */
  function setLanguage(language) {
    if (!SUPPORTED_LANGUAGES.includes(language)) return;
    activeLanguage = language;
    const dictionary = translations[language];

    document.documentElement.lang = language;
    document.title = dictionary.pageTitle;

    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', dictionary.pageDescription);

    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const translated = dictionary[element.dataset.i18n];
      if (typeof translated === 'string') element.textContent = translated;
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
      const translated = dictionary[element.dataset.i18nAlt];
      if (typeof translated === 'string') element.setAttribute('alt', translated);
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
      const translated = dictionary[element.dataset.i18nAriaLabel];
      if (typeof translated === 'string') element.setAttribute('aria-label', translated);
    });

    const languageSwitcher = document.querySelector('.language-switcher');
    if (languageSwitcher) languageSwitcher.setAttribute('aria-label', dictionary.languageSelector);

    languageButtons.forEach((button) => {
      const pressed = button.dataset.language === language;
      button.setAttribute('aria-pressed', String(pressed));
      button.classList.toggle('is-active', pressed);
    });

    document.querySelectorAll('[data-mailto="inquiry"]').forEach((link) => {
      link.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(dictionary.inquirySubject)}`;
    });
    setMenuOpen(false);
  }

  /** Inicializa interacciones cuando el HTML ya está disponible. */
  function initialize() {
    const year = document.querySelector('#current-year');
    if (year) year.textContent = String(new Date().getFullYear());

    if (menuButton && mainNavigation) {
      menuButton.addEventListener('click', () => {
        setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
      });

      mainNavigation.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
          setMenuOpen(false);
          menuButton.focus();
        }
      });

      document.addEventListener('click', (event) => {
        if (!mainNavigation.contains(event.target) && !menuButton.contains(event.target)) {
          setMenuOpen(false);
        }
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth > MOBILE_BREAKPOINT) setMenuOpen(false);
      });
    }

    languageButtons.forEach((button) => {
      button.addEventListener('click', () => setLanguage(button.dataset.language));
    });

    // Español por defecto en cada visita; no se usan cookies ni almacenamiento.
    setLanguage(DEFAULT_LANGUAGE);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();
