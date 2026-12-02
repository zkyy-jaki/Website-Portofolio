import type { Locale } from '../context/LanguageContext';
import type { ProjectCategory } from '../types/portfolio';

export interface UiTranslations {
  nav: {
    links: {
      home: string;
      about: string;
      services: string;
      projects: string;
      contact: string;
    };
    downloadCv: string;
    primaryNavAria: string;
    mobileNavAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    switcherAria: string;
  };
  about: {
    sectionLabel: string;
    heading: string;
    photoAlt: string;
    photoFallback: string;
    highlightsHeading: string;
    ctaContact: string;
    ctaCv: string;
  };
  hero: {
    headline: string;
    exploreProjects: string;
    githubButton: string;
    githubLabelPrefix: string;
    linkedinLabelPrefix: string;
    emailLabelPrefix: string;
  };
  telemetryPanel: {
    title: string;
    liveLabel: string;
    openLiveAria: string;
    rowsHeading: string;
    rowA: string;
    rowB: string;
    rowC: string;
    statusOptimal: string;
    statusMedium: string;
    statusLow: string;
  };
  services: {
    coreCapabilities: string;
    verifiedBuilds: string;
    serviceHeading: string;
    toolsHeading: string;
    domainsLabel: string;
    filterByAriaPrefix: string;
  };
  projects: {
    archivePrefix: string;
    ofWord: string;
    systemsWord: string;
    heading: string;
    filterAria: string;
    categoryLabels: Record<ProjectCategory, string>;
    liveDemoFallback: string;
    githubRepo: string;
    architectureSpec: string;
    inspectAriaPrefix: string;
    openLiveAriaPrefix: string;
    footerSummaryPrefix: string;
    footerSummarySuffix: string;
    viewAllRepos: string;
  };
  modal: {
    headerSuffix: string;
    closeAria: string;
    highlightsHeading: string;
    verifiedStackHeading: string;
    liveDemoFallback: string;
    githubRepo: string;
    escHint: string;
  };
  contact: {
    terminalLabel: string;
    heading: string;
    subtitle: string;
    copyEmailAriaPrefix: string;
    copiedLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendButton: string;
    submittingButton: string;
    successMessage: string;
    openMail: string;
    errors: {
      nameRequired: string;
      emailRequired: string;
      emailInvalid: string;
      messageRequired: string;
      messageMinLength: string;
    };
  };
  footer: {
    builtWith: string;
    affiliationShort: string;
  };
  sateSoloPreview: {
    heritageBadge: string;
    headline: string;
    orderCta: string;
    mapsOutlet: string;
    conversionReady: string;
  };
}

export const UI_TRANSLATIONS: Record<Locale, UiTranslations> = {
  id: {
    nav: {
      links: {
        home: 'Beranda',
        about: 'Tentang',
        services: 'Layanan',
        projects: 'Proyek',
        contact: 'Kontak',
      },
      downloadCv: 'Unduh CV',
      primaryNavAria: 'Navigasi Utama',
      mobileNavAria: 'Navigasi Mobile',
      openMenuAria: 'Buka menu navigasi',
      closeMenuAria: 'Tutup menu navigasi',
      switcherAria: 'Pilih bahasa',
    },
    about: {
      sectionLabel: 'Profil',
      heading: 'Tentang Saya',
      photoAlt: 'Pas foto Zaky Mubarok Aljauhari',
      photoFallback: 'Foto tidak tersedia',
      highlightsHeading: 'Ringkasan profil',
      ctaContact: 'Diskusi Kolaborasi',
      ctaCv: 'Unduh CV Lengkap',
    },
    hero: {
      headline:
        'Membangun aplikasi web, sistem IoT, dan analisis data end-to-end',
      exploreProjects: 'Jelajahi Proyek',
      githubButton: 'GitHub',
      githubLabelPrefix: 'Profil GitHub',
      linkedinLabelPrefix: 'Profil LinkedIn',
      emailLabelPrefix: 'Email',
    },
    telemetryPanel: {
      title: 'Smart Rack Telemetry',
      liveLabel: 'Live',
      openLiveAria: 'Buka dashboard live Smart Rack di ndgl.cloud',
      rowsHeading: 'Kapasitas rak · 6 sensor ultrasonik',
      rowA: 'Row A',
      rowB: 'Row B',
      rowC: 'Row C',
      statusOptimal: 'Optimal',
      statusMedium: 'Sedang',
      statusLow: 'Rendah',
    },
    services: {
      coreCapabilities: 'Kapabilitas utama',
      verifiedBuilds: 'proyek terverifikasi',
      serviceHeading: 'Layanan',
      toolsHeading: 'Alat & Tech Stack',
      domainsLabel: 'domain',
      filterByAriaPrefix: 'Filter proyek berdasarkan',
    },
    projects: {
      archivePrefix: 'Proyek terpilih',
      ofWord: 'dari',
      systemsWord: 'sistem',
      heading: 'Proyek',
      filterAria: 'Filter proyek berdasarkan kategori keahlian',
      categoryLabels: {
        All: 'Semua',
        'Web & Security': 'Web & Keamanan',
        'IoT & Automation': 'IoT & Otomasi',
        'Data & ML': 'Data & ML',
      },
      liveDemoFallback: 'Demo Langsung',
      githubRepo: 'Repositori GitHub',
      architectureSpec: 'Spesifikasi Arsitektur',
      inspectAriaPrefix: 'Lihat spesifikasi arsitektur teknis untuk',
      openLiveAriaPrefix: 'Buka aplikasi langsung untuk',
      footerSummaryPrefix: 'Seluruh',
      footerSummarySuffix:
        'sistem di atas merupakan proyek nyata yang telah teruji di bidang IoT, Full-Stack Web, Computer Vision, Cloud Bot & CRISP-DM.',
      viewAllRepos: 'Lihat Semua Repositori',
    },
    modal: {
      headerSuffix: 'Spesifikasi arsitektur',
      closeAria: 'Tutup modal spesifikasi arsitektur',
      highlightsHeading: 'Arsitektur teknis & poin utama',
      verifiedStackHeading: 'Tech stack',
      liveDemoFallback: 'Demo Langsung',
      githubRepo: 'Repositori GitHub',
      escHint: 'untuk tutup',
    },
    contact: {
      terminalLabel: 'Kontak langsung',
      heading: 'Hubungi Saya',
      subtitle:
        'Tertarik berkolaborasi dalam proyek aplikasi Full-Stack Web, sistem telemetri IoT, atau Analisis Data? Kirim pesan di bawah ini atau hubungi langsung melalui email.',
      copyEmailAriaPrefix: 'Salin alamat email',
      copiedLabel: 'Disalin',
      nameLabel: 'Nama',
      namePlaceholder: 'Nama',
      emailLabel: 'Email',
      emailPlaceholder: 'nama@email.com',
      messageLabel: 'Pesan',
      messagePlaceholder: 'Tulis pesan Anda',
      sendButton: 'Kirim Pesan',
      submittingButton: 'Membuka Email...',
      successMessage:
        'Aplikasi email dibuka dengan pesan Anda. Jika belum terbuka, klik:',
      openMail: 'Buka Email',
      errors: {
        nameRequired: 'Nama wajib diisi.',
        emailRequired: 'Email wajib diisi.',
        emailInvalid: 'Masukkan alamat email yang valid.',
        messageRequired: 'Pesan wajib diisi.',
        messageMinLength: 'Pesan minimal harus 10 karakter.',
      },
    },
    footer: {
      builtWith: 'Dibangun dengan React, TypeScript & Tailwind CSS.',
      affiliationShort: 'UPN "Veteran" Yogyakarta · S1 Informatika',
    },
    sateSoloPreview: {
      heritageBadge: 'Kuliner Jawa',
      headline: 'Warung Sate Solo — Kuliner Tradisional & UX Web Modern',
      orderCta: 'Pesan via WhatsApp',
      mapsOutlet: 'Lokasi Google Maps',
      conversionReady: 'Siap konversi CTA',
    },
  },
  en: {
    nav: {
      links: {
        home: 'Home',
        about: 'About',
        services: 'Services',
        projects: 'Projects',
        contact: 'Contact',
      },
      downloadCv: 'Download CV',
      primaryNavAria: 'Primary Navigation',
      mobileNavAria: 'Mobile Navigation',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      switcherAria: 'Select language',
    },
    about: {
      sectionLabel: 'Profile',
      heading: 'About Me',
      photoAlt: 'Portrait photo of Zaky Mubarok Aljauhari',
      photoFallback: 'Photo unavailable',
      highlightsHeading: 'Profile summary',
      ctaContact: 'Start Collaboration',
      ctaCv: 'Download Full CV',
    },
    hero: {
      headline:
        'Building full-stack web apps, IoT systems, and predictive data pipelines',
      exploreProjects: 'Explore Projects',
      githubButton: 'GitHub',
      githubLabelPrefix: 'GitHub Profile',
      linkedinLabelPrefix: 'LinkedIn Profile',
      emailLabelPrefix: 'Email',
    },
    telemetryPanel: {
      title: 'Smart Rack Telemetry',
      liveLabel: 'Live',
      openLiveAria: 'Open live Smart Rack dashboard at ndgl.cloud',
      rowsHeading: 'Rack capacity · 6 ultrasonic sensors',
      rowA: 'Row A',
      rowB: 'Row B',
      rowC: 'Row C',
      statusOptimal: 'Optimal',
      statusMedium: 'Medium',
      statusLow: 'Low',
    },
    services: {
      coreCapabilities: 'Core capabilities',
      verifiedBuilds: 'verified builds',
      serviceHeading: 'Service',
      toolsHeading: 'Tools & Tech Stack',
      domainsLabel: 'domains',
      filterByAriaPrefix: 'Filter projects by',
    },
    projects: {
      archivePrefix: 'Selected projects',
      ofWord: 'of',
      systemsWord: 'systems',
      heading: 'Projects',
      filterAria: 'Filter projects by engineering category',
      categoryLabels: {
        All: 'All',
        'Web & Security': 'Web & Security',
        'IoT & Automation': 'IoT & Automation',
        'Data & ML': 'Data & ML',
      },
      liveDemoFallback: 'Live Demo',
      githubRepo: 'GitHub Repo',
      architectureSpec: 'Architecture Spec',
      inspectAriaPrefix: 'Inspect technical architecture for',
      openLiveAriaPrefix: 'Open live deployment for',
      footerSummaryPrefix: 'All',
      footerSummarySuffix:
        'systems above represent verified engineering builds across IoT, Full-Stack Web, Computer Vision, Cloud Bots & CRISP-DM.',
      viewAllRepos: 'View All Repositories',
    },
    modal: {
      headerSuffix: 'Architecture spec',
      closeAria: 'Close architecture modal',
      highlightsHeading: 'Technical architecture & highlights',
      verifiedStackHeading: 'Tech stack',
      liveDemoFallback: 'Live Demo',
      githubRepo: 'GitHub Repository',
      escHint: 'to close',
    },
    contact: {
      terminalLabel: 'Direct contact',
      heading: 'Get in touch',
      subtitle:
        'Interested in collaborating on Full-Stack Web applications, IoT telemetry systems, or Data Analysis projects? Send a message below or reach out directly via email.',
      copyEmailAriaPrefix: 'Copy email address',
      copiedLabel: 'Copied',
      nameLabel: 'Name',
      namePlaceholder: 'Name',
      emailLabel: 'Email',
      emailPlaceholder: 'name@email.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your message',
      sendButton: 'Send Message',
      submittingButton: 'Opening Mail...',
      successMessage:
        'Mail client opened with your message. If it did not open, click:',
      openMail: 'Open Mail',
      errors: {
        nameRequired: 'Name is required.',
        emailRequired: 'Email is required.',
        emailInvalid: 'Please enter a valid email address.',
        messageRequired: 'Message is required.',
        messageMinLength: 'Message must be at least 10 characters.',
      },
    },
    footer: {
      builtWith: 'Built with React, TypeScript & Tailwind CSS.',
      affiliationShort: 'UPN "Veteran" Yogyakarta · Undergraduate Informatics',
    },
    sateSoloPreview: {
      heritageBadge: 'Javanese culinary',
      headline: 'Warung Sate Solo — Traditional Culinary & Modern Web UX',
      orderCta: 'Order via WhatsApp',
      mapsOutlet: 'Google Maps Outlet',
      conversionReady: 'CTA conversion ready',
    },
  },
};
