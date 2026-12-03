/**
 * ==============================================================================
 * KONFIGURASI LAMAN WEB WEDDING VIDEOGRAPHY RM 1,799 (NP: RM 4,999)
 * Design System: promo699.lxfilmpro.com (White + Cream #fffbf2 + Lilac #e1cfe1 + Black)
 * Typography: Fraunces Italic (Headings) + Inter (Body)
 * ==============================================================================
 */

export const siteConfig = {
  brand: {
    name: "lxFILMS",
    tagline: "Wedding Videography · Portfolio Edition",
  },

  whatsapp: {
    phoneNumber: "601120732058",
    defaultMessage:
      "Hai lxFILMS! Saya berminat dengan Pakej Portfolio Rate Wedding Videography RM 1,799 (NP: RM 4,999) — 1 Senior + 1 Assist Videographer, 6 Jam Coverage. Boleh semak slot tarikh majlis saya?",
    buttonText: "WhatsApp Now",
  },

  // Pop-Out Promo Modal (Triggered from bottom-right lilac pill)
  promoPopup: {
    topBadge: "NOT A BEGINNER, BUT A MASTER IN COOKING",
    headline: "RM 1,799",
    subHeadline: "Wedding Videography Package",
    normalPriceLabel: "Normal Price",
    oldPrice: "RM 4,999",
    saveBadge: "Save RM 3,200",
    nowOnlyLabel: "Portfolio Special Price,",
    highlights: [
      { bold: "1 Senior + 1 Assist", text: " Videographer" },
      { bold: "6 Jam Coverage", text: " + Full Guided Poses" },
      { bold: "High-End Audio & Visual", text: " + Films Tone" },
    ],
    buttonText: "WhatsApp Now — Kunci Slot",
    dismissText: "Tutup & Lihat Website",
  },

  // Bahagian 1: Hero Section ("we are still cooking.")
  hero: {
    topPill: "not a beginner, but a master in cooking",
    headlineLine1: "we are still",
    headlineLine2: "cooking.",
    onlyLabel: "Only,",
    price: "RM 1,799",
    normalPrice: "NP: RM 4,999",
    details: [
      "1 Experience Senior + 1 Assist Videographer",
      "6 Jam Coverage · Full Guided Poses",
      "No Hidden Fee · High-End Audio & Visual",
    ],
    hookVideo: {
      src: "videos/v1_preview.mp4",
      poster: "videos/v1_poster.webp",
    },
  },

  // Bahagian 2: Multiple Video Gallery (5 Dummy ringan ~200KB — senang tukar nanti)
  videoSection: {
    badge: "OUR SIGNATURE FILMS • TAP TO PLAY",
    headingLine1: "our signature",
    headingLine2: "films.",
    subtitle: "Contoh vibe & tone sinematik (dummy ringan — boleh tukar bila-bila):",
    videos: [
      {
        id: "film-01",
        number: "(01)",
        couple: "Cinematic Film Preview 01",
        styleTag: "Cinematic Films & Vibes Tone",
        duration: "0:06",
        poster: "videos/v1_poster.webp",
        previewSrc: "videos/v1_preview.mp4",
        fullSrc: "videos/v1_preview.mp4",
      },
      {
        id: "film-02",
        number: "(02)",
        couple: "Cinematic Film Preview 02",
        styleTag: "Full Guided Poses · Natural Mood",
        duration: "0:06",
        poster: "videos/v2_poster.webp",
        previewSrc: "videos/v2_preview.mp4",
        fullSrc: "videos/v2_preview.mp4",
      },
      {
        id: "film-03",
        number: "(03)",
        couple: "Cinematic Film Preview 03",
        styleTag: "High-End Audio & Visual Spec",
        duration: "0:06",
        poster: "videos/v3_poster.webp",
        previewSrc: "videos/v3_preview.mp4",
        fullSrc: "videos/v3_preview.mp4",
      },
      {
        id: "film-04",
        number: "(04)",
        couple: "Cinematic Film Preview 04",
        styleTag: "Nikah & Sanding Storytelling",
        duration: "0:06",
        poster: "videos/v1_poster.webp",
        previewSrc: "videos/v1_preview.mp4",
        fullSrc: "videos/v1_preview.mp4",
      },
      {
        id: "film-05",
        number: "(05)",
        couple: "Cinematic Film Preview 05",
        styleTag: "Timeless Outdoor Highlight",
        duration: "0:06",
        poster: "videos/v2_poster.webp",
        previewSrc: "videos/v2_preview.mp4",
        fullSrc: "videos/v2_preview.mp4",
      },
    ],
  },

  // Video Hook Penuh Kedua (Bawah 5 Preview Video + Caption Nama Pengantin)
  secondHookVideo: {
    src: "videos/v2_preview.mp4",
    poster: "videos/v2_poster.webp",
    eyebrow: "SIGNATURE WEDDING FILM",
    coupleName: "Aiman & Khaireen",
    caption: "Solemnization & Reception · Kuala Lumpur",
  },

  // Bahagian 3: Affordable Without Less (Alternating Cream + Lilac Checkmark Pills)
  affordableSection: {
    headingLine1: "affordable",
    headingLine2: "without less",
    subtitle: "Semua yang anda dapat dalam pakej portfolio RM\u00A01,799:",
    pills: [
      {
        align: "left",
        line1: [{ text: "6 Jam", bold: true }],
        line2: [{ text: "Full Coverage Majlis", bold: false }],
      },
      {
        align: "right",
        line1: [
          { text: "1 Experience Senior", bold: true },
          { text: " +", bold: false },
        ],
        line2: [{ text: "1 Assist Videographer", bold: true }],
      },
      {
        align: "left",
        line1: [{ text: "High-End Full", bold: true }],
        line2: [{ text: "Equipment Audio & Visual", bold: false }],
      },
      {
        align: "right",
        line1: [
          { text: "Cinematic Films", bold: true },
          { text: " &", bold: false },
        ],
        line2: [{ text: "Vibes Tone Grading", bold: false }],
      },
      {
        align: "left",
        line1: [{ text: "Full Guided Poses,", bold: true }],
        line2: [{ text: "Natural & Tak Kekok", bold: false }],
      },
      {
        align: "right",
        line1: [{ text: "Portfolio Rate", bold: true }],
        line2: [{ text: "Tiada Caj Tersembunyi", bold: false }],
      },
    ],
  },

  // Bahagian 4: How We Deliver? (Editorial Vertical Timeline)
  timelineSection: {
    headingLine1: "how we",
    headingLine2: "deliver?",
    steps: [
      {
        step: "01",
        line1: "Lock Tarikh &",
        line2: "Bincang Vibe Majlis",
      },
      {
        step: "02",
        line1: "Shooting Day ;",
        line2: "6 Jam · 1 Senior + 1 Assist",
      },
      {
        step: "03",
        line1: "Backup &",
        line2: "Selection Day",
      },
      {
        step: "04",
        line1: "Cinematic Editing ;",
        line2: "Films & Vibes Tone",
      },
      {
        step: "05",
        line1: "Final Delivery ;",
        line2: "Highlight Film & Teaser",
      },
    ],
  },

  // Bahagian 5: Client Feedback Section
  feedbackSection: {
    badge: "REAL CLIENT FEEDBACK • TRUSTED CREW",
    headingLine1: "loved by",
    headingLine2: "our couples.",
    subtitle: "Maklum balas sebenar pasangan yang pernah bekerja bersama team kami:",
    screenshots: [
      { src: "images/wa_feedback_1.jpg", alt: "Client WhatsApp Feedback 1" },
      { src: "images/wa_feedback_2.jpg", alt: "Client WhatsApp Feedback 2" },
      { src: "images/wa_feedback_3.jpg", alt: "Client WhatsApp Feedback 3" },
      { src: "images/wa_feedback_4.jpg", alt: "Client WhatsApp Feedback 4" },
    ],
    quotes: [
      {
        text: "Kami berdua memang pemalu depan kamera, tapi team sangat sporting & guide dari A sampai Z. Hasil video rasa macam filem betul!",
        author: "Aiman & Nadiah",
        event: "Nikah & Sanding · Shah Alam",
      },
      {
        text: "Audio lafaz akad jelas sangat, color grading dia memang mahal & timeless. Berbaloi gila dapat 2 orang videographer.",
        author: "Hafiz & Syirah",
        event: "Wedding Reception · Kuala Lumpur",
      },
    ],
  },

  // Bahagian 6: Urgency & Promo (RM 4,999 -> RM 1,799 + 3 Highlight Pills + Countdown + WhatsApp Now)
  urgencySection: {
    topBadge: "PORTFOLIO BUILDING RATE • LIMITED SLOTS",
    headingLine1: "limited",
    headingLine2: "time offer!",
    normalPriceLabel: "Normal Price",
    oldPrice: "RM 4,999",
    saveBadge: "Save RM 3,200",
    nowOnlyLabel: "Now Only,",
    price: "RM 1,799",
    freeGiftsSubtitle: "Kunci slot sekarang & nikmati semua ini:",
    freeGifts: [
      {
        align: "left",
        line1: [{ text: "1 Senior + 1 Assist", bold: true }],
        line2: [{ text: "Videographer Crew", bold: false }],
      },
      {
        align: "right",
        line1: [{ text: "High-End Full", bold: true }],
        line2: [{ text: "Audio & Visual Gear", bold: false }],
      },
      {
        align: "left",
        line1: [{ text: "Full Guided Poses", bold: true }],
        line2: [{ text: "& Cinematic Films Tone", bold: false }],
      },
    ],
    countdownLabel: "Portfolio Rate Ends In:",
    countdownUnits: {
      days: "Days",
      hours: "Hours",
      minutes: "Mins",
      seconds: "Secs",
    },
    ctaButtonText: "WhatsApp Now",
    ctaSubtext: "No Hidden Fee • Lock Slot Portfolio Anda Sekarang",
  },

  // Bahagian 7: Soalan Lazim
  faqs: [
    {
      q: "Kenapa RM 1,799 boleh dapat 2 videographer & gear high-end?",
      a: "Jujurnya, kami sedang kumpul portfolio wedding film edisi terbaru ('We are still cooking'). Anda dapat kualiti produksi senior + peralatan penuh audio & visual pada harga portfolio. Bila kuota portfolio penuh, harga kembali ke harga asal RM 4,999.",
    },
    {
      q: "Kami tak pandai bergaya depan kamera, ok ke?",
      a: "Sangat ok! Pakej ini termasuk Full Guided Poses — team kami akan guide setiap pergerakan secara santai supaya nampak natural, romantik, dan tak kaku.",
    },
    {
      q: "6 jam coverage cukup ke untuk majlis saya?",
      a: "Cukup untuk satu majlis penuh (Nikah atau Sanding) termasuk persiapan ringkas, ketibaan, acara utama, ucapan, dan sesi outdoor singkat.",
    },
    {
      q: "Macam mana kualiti audio masa lafaz akad & ucapan?",
      a: "Kami guna High-End Full Equipment Audio & Visual termasuk wireless mic dan audio recorder khusus supaya lafaz akad dan suara emosi kedengaran jelas.",
    },
  ],
};

export function getWhatsAppUrl(customMessage) {
  const phone = siteConfig.whatsapp.phoneNumber;
  const message = customMessage || siteConfig.whatsapp.defaultMessage;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
