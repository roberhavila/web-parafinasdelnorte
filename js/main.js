/** Parafinas del Norte | navegación y traducciones ES/EN, sin dependencias. */
(() => {
  'use strict';
  const ADDRESS = 'info@parafinasdelnorte.com';
  const languageLabels = {
    es: {
      pageTitle: 'Parafinas del Norte | Parafinas refinadas para la industria',
      pageDescription: 'Parafinas del Norte: suministro de parafinas refinadas para aplicaciones industriales en España y Europa. Más de 40 años de experiencia en el sector.',
      openMenu: 'Abrir menú', closeMenu: 'Cerrar menú', languageSelector: 'Seleccionar idioma', inquirySubject: 'Solicitud de información'
    },
    en: {
      pageTitle: 'Parafinas del Norte | Refined paraffin wax for industry',
      pageDescription: 'Parafinas del Norte supplies refined paraffin wax for industrial applications in Spain and Europe, backed by over 40 years of industry experience.',
      openMenu: 'Open menu', closeMenu: 'Close menu', languageSelector: 'Select language', inquirySubject: 'Information request'
    }
  };

  const english = {
    skipLink: 'Skip to content', mainNavigation: 'Main navigation',
    heroImageAlt: 'Refined paraffin wax in warm lighting',
    credentialsLabel: 'Our background',
    companyImageAlt: 'Illustrative industrial supply and paraffin logistics scene',
    candlesImageAlt: 'Decorative and glass-container candles in a production setting',
    chemistryImageAlt: 'Finished cleaning, cosmetics and paint products',
    packagingImageAlt: 'Corrugated cardboard sheets and packaging on an industrial line',
    navHome: 'Home', navCompany: 'Company', navProducts: 'Products', navSectors: 'Industries', navContact: 'Contact',
    heroEyebrow: 'Experience · Quality · Trust',
    heroTitle: 'Refined paraffin wax for industrial applications',
    heroTitleMobile: 'Refined paraffin wax',
    heroDescription: 'Over 40 years of international experience in the paraffin industry.',
    requestInfo: 'Request information',
    credentialExperience: 'Years of international industry experience',
    credentialSpain: 'Operating in Spain since',
    credentialMarketsTitle: 'Spain and Europe', credentialMarkets: 'Commercial reach',
    companyEyebrow: 'Our company', companyTitle: 'Experience and industry knowledge',
    companyParagraph1: 'Parafinas del Norte S.L. draws on more than 40 years of international experience in the paraffin industry and has been operating in Spain since 2017.',
    companyParagraph2: 'We aim to provide every customer with a reliable supply of refined paraffin wax and attentive, personal service grounded in an understanding of different industries.',
    productsEyebrow: 'Our products', productsTitle: 'Refined paraffin wax for industry',
    productsIntro: 'We supply refined paraffin wax for a range of industrial applications, focusing on quality, reliability and each customer’s specific needs.',
    productQualityTitle: 'Quality', productQualityText: 'Carefully selected products to meet our customers’ requirements.',
    productReliabilityTitle: 'Reliability', productReliabilityText: 'Business relationships built on trust and continuity.',
    productSupplyTitle: 'Supply', productSupplyText: 'Supporting industrial companies with their sourcing needs.',
    sectorsEyebrow: 'Applications', sectorsTitle: 'Industries we serve',
    sectorsIntro: 'Paraffin wax is a raw material used in different industries. We understand the diversity of applications and the supply needs of each sector.',
    candlesTitle: 'Candles and candle making',
    candlesText: 'Refined paraffin wax supply for an established sector with a wide range of production formats.',
    chemistryTitle: 'Chemical industry',
    chemistryText: 'Applications in industrial processes and products, including cleaning, cosmetics and coatings.',
    packagingTitle: 'Packaging', packagingText: 'Applications in packaging, including corrugated cardboard materials.',
    reasonsEyebrow: 'Our commitment', reasonsTitle: 'Why choose us',
    reasonExperienceTitle: 'Experience', reasonExperienceText: 'International experience and specialist industry knowledge.',
    reasonQualityTitle: 'Quality', reasonQualityText: 'Attention to product selection and consistent supply.',
    reasonKnowledgeTitle: 'Industry knowledge', reasonKnowledgeText: 'Understanding of the different industrial uses of paraffin wax.',
    reasonServiceTitle: 'Personal service', reasonServiceText: 'Direct communication to understand each company’s needs.',
    contactEyebrow: 'Contact', contactTitle: 'Need more information?',
    contactText: 'If you would like to discuss our supply options, please get in touch by email.',
    sendEmail: 'Send an email',
    legalNotice: 'Legal Notice'
  };

  function init() {
    const mainNav = document.querySelector('.main-nav');
    const menuButton = document.querySelector('.menu-toggle');
    const languageButtons = document.querySelectorAll('[data-language]');
    const yearElement = document.getElementById('current-year');
    if (yearElement) yearElement.textContent = String(new Date().getFullYear());

    // Capturamos el castellano original del HTML, la fuente editorial de la página.
    const spanish = {};
    document.querySelectorAll('[data-i18n]').forEach(el => { spanish[el.dataset.i18n] = el.textContent.trim(); });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => { spanish[el.dataset.i18nAlt] = el.getAttribute('alt'); });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(el => { spanish[el.dataset.i18nAriaLabel] = el.getAttribute('aria-label'); });
    const dictionaries = { es: spanish, en: english };
    let currentLanguage = 'es';

    function toggleMenu(open) {
      if (!mainNav || !menuButton) return;
      mainNav.classList.toggle('is-open', Boolean(open));
      menuButton.setAttribute('aria-expanded', String(Boolean(open)));
      menuButton.setAttribute('aria-label', languageLabels[currentLanguage][open ? 'closeMenu' : 'openMenu']);
    }

    function selectLanguage(language) {
      if (!Object.prototype.hasOwnProperty.call(dictionaries, language)) return;
      currentLanguage = language;
      const dictionary = dictionaries[language];
      document.documentElement.lang = language;
      document.title = languageLabels[language].pageTitle;
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.content = languageLabels[language].pageDescription;
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const value = dictionary[el.dataset.i18n];
        if (typeof value === 'string') el.textContent = value;
      });
      document.querySelectorAll('[data-i18n-alt]').forEach(el => {
        const value = dictionary[el.dataset.i18nAlt];
        if (typeof value === 'string') el.setAttribute('alt', value);
      });
      document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
        const key = el.dataset.i18nAriaLabel;
        const value = dictionary[key];
        if (typeof value === 'string') el.setAttribute('aria-label', value);
      });
      document.querySelector('.language-switcher')?.setAttribute('aria-label', languageLabels[language].languageSelector);
      languageButtons.forEach(button => {
        const selected = button.dataset.language === language;
        button.setAttribute('aria-pressed', String(selected));
        button.classList.toggle('is-active', selected);
      });
      document.querySelectorAll('[data-mailto="inquiry"]').forEach(link => {
        link.href = `mailto:${ADDRESS}?subject=${encodeURIComponent(languageLabels[language].inquirySubject)}`;
      });
      // Actualiza el enlace al Aviso Legal según el idioma seleccionado.
      const legalLink = document.getElementById('legal-notice-link');
      if (legalLink) {
        legalLink.href = language === 'en'
        ? 'legal/aviso-legal-en.html'
        : 'legal/aviso-legal.html';
      }
      
      toggleMenu(false);
    }

    menuButton?.addEventListener('click', () => toggleMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
    mainNav?.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', () => toggleMenu(false)));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
        toggleMenu(false);
        menuButton.focus();
      }
    });
    document.addEventListener('click', event => {
      if (mainNav && menuButton && !mainNav.contains(event.target) && !menuButton.contains(event.target)) toggleMenu(false);
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 760) toggleMenu(false); });
    languageButtons.forEach(button => button.addEventListener('click', () => selectLanguage(button.dataset.language)));
    
    // Recupera el idioma indicado en la URL.
    // Si no se especifica, utiliza español por defecto.
    const urlParams = new URLSearchParams(window.location.search);
    const requestedLanguage = urlParams.get('lang');
    selectLanguage(requestedLanguage === 'en' ? 'en' : 'es');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
