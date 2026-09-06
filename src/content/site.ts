// Single source of truth for ALL copy on the site (English + Bangla).
// Source: Aangina_City_Website_Copy_EN_BN.md v3 (Final MVP pass). Bangla is
// the primary voice; it is written to read naturally, not as a literal
// translation of the English. `en` and `bn` must always carry identical
// keys. No em dashes or en dashes in any copy.

export const content = {
  en: {
    lang: "en",
    htmlLang: "en",
    meta: {
      title: "Aangina City Purbachal | Planned Residential Plots in Purbachal, Dhaka",
      description:
        "Own a plot at Aangina City Purbachal, a modern, ISO 9001:2015 certified planned residential project 12 minutes from Purbachal RAJUK New Town, beside the 180-ft 6-lane highway. Book a site visit today.",
    },
    nav: {
      home: "Home",
      why: "Why Us",
      project: "The Project",
      company: "Company",
      contact: "Contact",
      bookVisit: "Book a Site Visit",
      requestPlan: "Get the Master Plan",
      languageToggle: "বাংলা",
    },
    hero: {
      eyebrow: "ISO 9001:2015 Certified Developer, Purbachal, Dhaka",
      h1: "Your Dream Land, a Future Secured",
      subheadline:
        "Build tomorrow's address on a foundation of trust. A modern, fully planned community just 12 minutes from Purbachal RAJUK New Town, right beside the 180-ft 6-lane highway.",
      trustChips: [
        "12 min from RAJUK New Town",
        "Beside the 180-ft highway",
        "44% green & open space",
      ],
      ctaPrimary: "Book a Site Visit",
      ctaSecondary: "Get the Master Plan",
      scrollCue: "Explore the project",
      videoAlt: "Aangina City Purbachal project showcase reel",
      muteLabel: "Mute video",
      unmuteLabel: "Unmute video",
    },
    stats: [
      { value: "12 min", label: "to RAJUK New Town" },
      { value: "180 ft", label: "6-lane highway beside us" },
      { value: "44%", label: "green & open space" },
      { value: "ISO 9001:2015", label: "certified developer" },
    ],
    why: {
      eyebrow: "Why Aangina City",
      title: "More Than Land, a Life Worth Choosing",
      intro:
        "Buying land is a once-in-a-lifetime decision. Here is why families choose Aangina City.",
      items: [
        {
          id: "safe",
          title: "Planned, Secure Living",
          description:
            "Wide roads, clean surroundings and a gated, secure community designed for peace of mind.",
        },
        {
          id: "connectivity",
          title: "Connected to Everything",
          description:
            "12 minutes from RAJUK New Town, beside the 180-ft, 6-lane highway, and close to industrial and economic zones.",
        },
        {
          id: "investment",
          title: "Value That Grows",
          description:
            "Purbachal is one of Dhaka's fastest-rising addresses. The plot you buy today is the security you hold tomorrow.",
        },
        {
          id: "green",
          title: "Room to Breathe",
          description:
            "44% of the project is green and open space, with a lake drive, parks and clean air for everyday life.",
        },
        {
          id: "ownership",
          title: "Ownership Without Worry",
          description:
            "On full payment we complete your registration and mutation (namjari), so your papers are clean and clear.",
        },
        {
          id: "trusted",
          title: "A Developer You Can Trust",
          description:
            "Built by Salsabil Assets Limited, an ISO 9001:2015 certified company that keeps its promises.",
        },
      ],
    },
    whyNow: {
      eyebrow: "The Investment Case",
      title: "Why Purbachal, Why Now",
      intro: "Purbachal is becoming Dhaka's next major hub, and prices rarely wait.",
      points: [
        {
          id: "future",
          title: "The Future of Dhaka",
          description:
            "A planned new town beside the 300-ft expressway, growing with schools, offices and economic zones.",
        },
        {
          id: "appreciates",
          title: "Land That Appreciates",
          description:
            "Early buyers in growing areas have always gained the most. Getting in now means getting in right.",
        },
        {
          id: "peace",
          title: "Peace of Mind",
          description:
            "A planned project with clear documentation means your money sits in something real and lasting.",
        },
      ],
    },
    project: {
      eyebrow: "The Project",
      title: "Project Details",
      location: {
        title: "Location & Connectivity",
        intro: "Close to the city, far from the noise.",
        items: [
          "12 minutes from Purbachal RAJUK New Town",
          "Right beside the 180-ft, 6-lane highway",
          "Close to industrial and economic zones",
          "Wide internal roads and a grand entry",
          "A calm lake drive and waterfront",
        ],
        mapNote: "Interactive map coming soon. Call us and we will guide you in.",
        distances: {
          title: "Everything Is Close By",
          items: [
            { landmark: "Purbachal RAJUK New Town", time: "12 min" },
            { landmark: "Kanchan Bridge", time: "10 min" },
            { landmark: "International Trade Fair (ICCB)", time: "15 min" },
            { landmark: "Kuril Flyover", time: "25 min" },
            { landmark: "Hazrat Shahjalal Airport", time: "30 min" },
          ],
        },
      },
      amenities: {
        title: "Amenities & Facilities",
        intro: "Everything your family needs, inside one address.",
        items: [
          { id: "graveyard", label: "Own Graveyard & Eidgah" },
          { id: "water", label: "Pure Water & Sewerage Treatment" },
          { id: "cineplex", label: "Cineplex & Swimming Pool" },
          { id: "parking", label: "Bus Bay & Car Parking" },
          { id: "bank", label: "Bank & Insurance Zone" },
          { id: "institute", label: "Technical Institute" },
          { id: "roads", label: "Wide Roads & Grand Entry" },
          { id: "playground", label: "Children's Play Area & Parks" },
          { id: "waste", label: "Waste Management Plant" },
          { id: "mosque", label: "Mosque" },
          { id: "lake", label: "Lake Drive" },
          { id: "security", label: "24/7 Security" },
        ],
      },
      masterPlan: {
        title: "Master Plan & Plots",
        body: "Pick from a range of thoughtfully sized plots, laid out on a clean, planned grid. Booking is flexible and easy installments are available. Talk to us for today's availability and pricing.",
        points: [
          "A range of plot sizes",
          "Easy installment plans",
          "Registration & namjari on full payment",
        ],
        cta: "Get the Master Plan",
        imageAlt: "Aangina City Purbachal master plan layout",
        placeholder: "Master plan image coming soon",
      },
      virtualTour: {
        title: "Virtual Tour",
        body: "Take a walk through Aangina City before you visit.",
        videoAlt: "Aangina City Purbachal virtual tour video",
        playLabel: "Play virtual tour",
        closeLabel: "Close virtual tour",
      },
      gallery: {
        title: "Gallery",
      },
    },
    ownership: {
      eyebrow: "How It Works",
      title: "Owning a Plot Is Simple",
      steps: [
        {
          number: "01",
          title: "Book a visit",
          description: "Come see the land, the roads and the location with your own eyes.",
        },
        {
          number: "02",
          title: "Choose your plot",
          description: "Pick the size and spot that fits your family and budget.",
        },
        {
          number: "03",
          title: "Book with easy terms",
          description: "Confirm your plot with a flexible booking and installment plan.",
        },
        {
          number: "04",
          title: "Get clear papers",
          description: "On full payment, we complete registration and namjari in your name.",
        },
      ],
    },
    company: {
      eyebrow: "About the Developer",
      title: "The People Behind Aangina City",
      body: "Aangina City Purbachal is built by Salsabil Assets Limited, an ISO 9001:2015 certified real estate company. We believe land should come with trust, not just a receipt. That is why our project is planned to standard, our papers are kept clean, and our team stays with you from your first visit to the day your name is on the deed. From land to lifestyle, our promise is a safe, modern and dependable home for your family.",
      imageAlt: "Aangina City Purbachal site office and land under development",
      isoLabel: "ISO 9001:2015 Certified",
      trustPoints: [
        {
          id: "iso",
          title: "ISO 9001:2015 Certified",
          description: "Quality management certified to an international standard.",
        },
        {
          id: "ground",
          title: "Work on the Ground",
          description:
            "Our site office is already under construction. This is a project in motion, not just on paper.",
        },
        {
          id: "community",
          title: "Rooted in Community",
          description:
            "Through our GRINIS programme we work with schools and educators to build more than land.",
        },
        {
          id: "docs",
          title: "Clean Documentation",
          description:
            "Registration and mutation handled properly, so ownership is never a question.",
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Your Questions, Answered",
      items: [
        {
          q: "Where exactly is Aangina City Purbachal?",
          a: "In Purbachal, just 12 minutes from RAJUK New Town and right beside the 180-ft, 6-lane highway.",
        },
        {
          q: "What plot sizes and prices do you have?",
          a: "We offer a range of planned plot sizes. Prices and availability change over time, so please call us or book a visit for today's details.",
        },
        {
          q: "Can I pay in installments?",
          a: "Yes. We keep booking flexible with easy installment options, so talk to us and we will find a plan that fits you.",
        },
        {
          q: "How do I get ownership and documents?",
          a: "On full payment we complete registration and mutation (namjari) in your name, so your ownership stays clear and secure.",
        },
        {
          q: "How do I know the developer is reliable?",
          a: "Salsabil Assets Limited is ISO 9001:2015 certified, our site office is already under construction, and our team stays with you through the whole process.",
        },
        {
          q: "Can I visit before deciding?",
          a: "Absolutely. Book a site visit here or give us a call, and we will show you around at a time that suits you.",
        },
      ],
    },
    booking: {
      eyebrow: "Book Your Site Visit",
      title: "Come See Your Future Address",
      sub: "Photos tell you a little. Standing on the land tells you everything. Fill in the form and our team will confirm your visit.",
      form: {
        name: "Name",
        namePlaceholder: "Your full name",
        phone: "Phone",
        phonePlaceholder: "e.g. 01XXXXXXXXX",
        date: "Preferred date",
        message: "Message (optional)",
        messagePlaceholder: "Anything you'd like us to know?",
        submit: "Book a Site Visit",
        successToast: "Opening WhatsApp with your details...",
        errorToast: "Please fill in your name and phone number.",
      },
      orCall: "Or reach us directly:",
      callButton: "Call",
      whatsappButton: "WhatsApp",
      requestPlanButton: "Get the Master Plan",
    },
    contact: {
      eyebrow: "Contact Us",
      title: "Talk to Us",
      corporateOfficeLabel: "Corporate Office",
      corporateOffice: "House 24, Road 9/B, Nikunja 1, Dhaka 1229",
      siteOfficeLabel: "Site Office",
      siteOffice: "Aangina City Purbachal",
      phoneLabel: "Phone",
      emailLabel: "Email",
      webLabel: "Web",
      hoursLabel: "Hours",
      hours: "Open daily, 10:00 AM to 6:00 PM",
      mapPlaceholder: "Map coming soon",
      facebookLabel: "Facebook",
      instagramLabel: "Instagram",
    },
    footer: {
      tagline: "Live Elevated. Live Aangina.",
      secondary: "From Land to Lifestyle",
      quickLinksTitle: "Quick Links",
      contactTitle: "Contact",
      isoLabel: "ISO 9001:2015 Certified",
      copyright: "© 2026 Salsabil Assets Limited. All rights reserved.",
      logoAlt: "Aangina City Purbachal logo",
    },
  },
  bn: {
    lang: "bn",
    htmlLang: "bn",
    meta: {
      title: "আঙিনা সিটি পূর্বাচল | পূর্বাচলে পরিকল্পিত আবাসিক প্লট, ঢাকা",
      description:
        "আঙিনা সিটি পূর্বাচলে একটি প্লট নিন, সালসাবিল অ্যাসেটস লিমিটেডের একটি আধুনিক, আইএসও ৯০০১:২০১৫ সার্টিফাইড পরিকল্পিত আবাসিক প্রকল্প, পূর্বাচল রাজউক নিউ টাউন থেকে ১২ মিনিট দূরে, ১৮০ ফুট ৬ লেন হাইওয়ের পাশে। আজই সাইট ভিজিট বুক করুন।",
    },
    nav: {
      home: "হোম",
      why: "কেন আমরা",
      project: "প্রকল্প",
      company: "কোম্পানি",
      contact: "যোগাযোগ",
      bookVisit: "সাইট ভিজিট বুক করুন",
      requestPlan: "মাস্টার প্ল্যান নিন",
      languageToggle: "EN",
    },
    hero: {
      eyebrow: "আইএসও ৯০০১:২০১৫ সার্টিফাইড ডেভেলপার, পূর্বাচল, ঢাকা",
      h1: "স্বপ্নের জমি, নিরাপদ ভবিষ্যৎ",
      subheadline:
        "বিশ্বাসের ভিত্তিতে গড়ে তুলুন আপনার আগামী দিনের ঠিকানা। পূর্বাচল রাজউক নিউ টাউন থেকে মাত্র ১২ মিনিট, আর ১৮০ ফুট ৬ লেন হাইওয়ের ঠিক পাশেই এক আধুনিক, পরিকল্পিত আবাসন।",
      trustChips: [
        "রাজউক নিউ টাউন থেকে ১২ মিনিট",
        "১৮০ ফুট হাইওয়ের পাশে",
        "৪৪% সবুজ ও উন্মুক্ত পরিসর",
      ],
      ctaPrimary: "সাইট ভিজিট বুক করুন",
      ctaSecondary: "মাস্টার প্ল্যান নিন",
      scrollCue: "প্রকল্পটি ঘুরে দেখুন",
      videoAlt: "আঙিনা সিটি পূর্বাচল প্রকল্পের ঝলক",
      muteLabel: "ভিডিওর শব্দ বন্ধ করুন",
      unmuteLabel: "ভিডিওর শব্দ চালু করুন",
    },
    stats: [
      { value: "১২ মিনিট", label: "রাজউক নিউ টাউন থেকে" },
      { value: "১৮০ ফুট", label: "পাশেই ৬ লেন হাইওয়ে" },
      { value: "৪৪%", label: "সবুজ ও উন্মুক্ত পরিসর" },
      { value: "আইএসও ৯০০১:২০১৫", label: "সার্টিফাইড ডেভেলপার" },
    ],
    why: {
      eyebrow: "কেন আঙিনা সিটি",
      title: "শুধু জমি নয়, বেছে নেওয়ার মতো একটি জীবন",
      intro: "জমি কেনা জীবনের অন্যতম বড় একটি সিদ্ধান্ত। আর ঠিক এই কারণেই পরিবারগুলো বেছে নিচ্ছে আঙিনা সিটি।",
      items: [
        {
          id: "safe",
          title: "পরিকল্পিত, নিরাপদ জীবন",
          description:
            "প্রশস্ত রাস্তা, পরিচ্ছন্ন পরিবেশ আর নিরাপত্তা বেষ্টিত কমিউনিটি, যেখানে মন থাকে একদম নিশ্চিন্ত।",
        },
        {
          id: "connectivity",
          title: "সবকিছুর সাথে যুক্ত",
          description:
            "রাজউক নিউ টাউন থেকে মাত্র ১২ মিনিট, ১৮০ ফুট ৬ লেন হাইওয়ের পাশে, আর ইন্ডাস্ট্রিয়াল ও ইকোনমিক জোনের একদম কাছাকাছি।",
        },
        {
          id: "investment",
          title: "বাড়তে থাকা মূল্য",
          description:
            "পূর্বাচল ঢাকার সবচেয়ে দ্রুত এগিয়ে চলা এলাকাগুলোর একটি। আজ যে প্লট কিনছেন, সেটাই হবে আগামী দিনের নিরাপত্তা।",
        },
        {
          id: "green",
          title: "শ্বাস নেওয়ার মতো খোলা পরিসর",
          description:
            "প্রকল্পের ৪৪% জুড়ে সবুজ আর উন্মুক্ত পরিসর, সাথে লেকড্রাইভ, পার্ক আর নির্মল বাতাসে প্রতিদিনের জীবন।",
        },
        {
          id: "ownership",
          title: "দুশ্চিন্তাহীন মালিকানা",
          description:
            "সম্পূর্ণ মূল্য পরিশোধের সাথে সাথেই সম্পন্ন হবে রেজিস্ট্রেশন ও নামজারি, যাতে আপনার কাগজপত্র থাকে ঝকঝকে পরিষ্কার।",
        },
        {
          id: "trusted",
          title: "আস্থার এক নাম",
          description:
            "নির্মাণে রয়েছে সালসাবিল অ্যাসেটস লিমিটেড, আইএসও ৯০০১:২০১৫ সার্টিফাইড প্রতিষ্ঠান, যারা কথা দিলে তা রাখে।",
        },
      ],
    },
    whyNow: {
      eyebrow: "বিনিয়োগের যুক্তি",
      title: "কেন পূর্বাচল, কেন এখন",
      intro: "পূর্বাচল হয়ে উঠছে ঢাকার পরবর্তী বড় ঠিকানা, আর এমন সুযোগের জন্য অপেক্ষা করাটাই বোকামি।",
      points: [
        {
          id: "future",
          title: "ঢাকার আগামী দিন",
          description:
            "৩০০ ফুট এক্সপ্রেসওয়ের পাশে গড়ে ওঠা একটি পরিকল্পিত নতুন শহর, যেখানে একে একে যুক্ত হচ্ছে স্কুল, অফিস আর ইকোনমিক জোন।",
        },
        {
          id: "appreciates",
          title: "মূল্য বাড়ে যে জমির",
          description:
            "এগিয়ে চলা এলাকায় যারা আগেভাগে জমি কেনেন, লাভটা সবসময় তাদেরই বেশি হয়। আজ শুরু করাই মানে সঠিক সময়ে শুরু করা।",
        },
        {
          id: "peace",
          title: "নিশ্চিন্ত মনের ঠিকানা",
          description:
            "পরিষ্কার দলিলপত্রসহ একটি সুপরিকল্পিত প্রকল্প মানে আপনার কষ্টার্জিত টাকা থাকবে বাস্তব আর দীর্ঘমেয়াদী কিছুর মধ্যে।",
        },
      ],
    },
    project: {
      eyebrow: "প্রকল্প",
      title: "প্রকল্প বিবরণ",
      location: {
        title: "অবস্থান ও যোগাযোগ",
        intro: "শহরের একদম কাছে, অথচ কোলাহল থেকে অনেকটাই দূরে।",
        items: [
          "রাজউক নিউ টাউন থেকে ১২ মিনিট",
          "১৮০ ফুট প্রশস্ত ৬ লেন হাইওয়ের ঠিক পাশে",
          "ইন্ডাস্ট্রিয়াল ও ইকোনমিক জোনের কাছাকাছি",
          "প্রশস্ত অভ্যন্তরীণ রাস্তা ও দৃষ্টিনন্দন প্রবেশপথ",
          "শান্ত লেকড্রাইভ ও জলাধার ঘেঁষা পরিবেশ",
        ],
        mapNote: "ইন্টারঅ্যাক্টিভ মানচিত্র শীঘ্রই আসছে। এখন কল করুন, আমরাই পথ দেখিয়ে দেব।",
        distances: {
          title: "সবকিছুই হাতের নাগালে",
          items: [
            { landmark: "পূর্বাচল রাজউক নিউ টাউন", time: "১২ মিনিট" },
            { landmark: "কাঞ্চন ব্রিজ", time: "১০ মিনিট" },
            { landmark: "আন্তর্জাতিক বাণিজ্য মেলা", time: "১৫ মিনিট" },
            { landmark: "কুড়িল ফ্লাইওভার", time: "২৫ মিনিট" },
            { landmark: "হযরত শাহজালাল বিমানবন্দর", time: "৩০ মিনিট" },
          ],
        },
      },
      amenities: {
        title: "সুযোগ-সুবিধা",
        intro: "আপনার পরিবারের প্রতিটি প্রয়োজন, একটি ঠিকানাতেই।",
        items: [
          { id: "graveyard", label: "নিজস্ব কবরস্থান ও ঈদগাহ" },
          { id: "water", label: "বিশুদ্ধ পানি ও পয়ঃশোধনাগার" },
          { id: "cineplex", label: "সিনেপ্লেক্স ও সুইমিং পুল" },
          { id: "parking", label: "বাস বে ও গাড়ি পার্কিং" },
          { id: "bank", label: "ব্যাংক ও বীমা জোন" },
          { id: "institute", label: "টেকনিক্যাল ইনস্টিটিউট" },
          { id: "roads", label: "প্রশস্ত রাস্তা ও প্রবেশপথ" },
          { id: "playground", label: "শিশুদের খেলার মাঠ ও পার্ক" },
          { id: "waste", label: "ওয়েস্ট ম্যানেজমেন্ট প্ল্যান্ট" },
          { id: "mosque", label: "মসজিদ" },
          { id: "lake", label: "লেকড্রাইভ" },
          { id: "security", label: "২৪/৭ নিরাপত্তা" },
        ],
      },
      masterPlan: {
        title: "মাস্টার প্ল্যান ও প্লট",
        body: "সুপরিকল্পিত গ্রিডে সাজানো বিভিন্ন আকারের প্লট থেকে পছন্দমতো বেছে নিন। বুকিং সহজ, আর রয়েছে সুবিধাজনক কিস্তির ব্যবস্থাও। আজকের প্লট প্রাপ্যতা আর মূল্য জানতে যোগাযোগ করুন আমাদের সাথে।",
        points: [
          "বিভিন্ন সাইজের প্লট",
          "সহজ কিস্তি সুবিধা",
          "সম্পূর্ণ পরিশোধে রেজিস্ট্রেশন ও নামজারি",
        ],
        cta: "মাস্টার প্ল্যান নিন",
        imageAlt: "আঙিনা সিটি পূর্বাচল মাস্টার প্ল্যান",
        placeholder: "মাস্টার প্ল্যান ছবি শীঘ্রই আসছে",
      },
      virtualTour: {
        title: "ভার্চুয়াল ট্যুর দেখুন",
        body: "ভিজিটে আসার আগেই চোখের সামনে দেখে নিন পুরো আঙিনা সিটি।",
        videoAlt: "আঙিনা সিটি পূর্বাচল ভার্চুয়াল ট্যুর ভিডিও",
        playLabel: "ভার্চুয়াল ট্যুর চালু করুন",
        closeLabel: "ভার্চুয়াল ট্যুর বন্ধ করুন",
      },
      gallery: {
        title: "গ্যালারি",
      },
    },
    ownership: {
      eyebrow: "যেভাবে কাজ করে",
      title: "প্লটের মালিক হওয়া সহজ",
      steps: [
        {
          number: "০১",
          title: "ভিজিট বুক করুন",
          description: "নিজের চোখে দেখে আসুন জমি, রাস্তা আর চারপাশের পরিবেশ।",
        },
        {
          number: "০২",
          title: "প্লট বেছে নিন",
          description: "পরিবার আর বাজেট বুঝে বেছে নিন পছন্দের সাইজ ও অবস্থানের প্লট।",
        },
        {
          number: "০৩",
          title: "সহজ শর্তে বুক করুন",
          description: "সুবিধাজনক বুকিং মানি আর কিস্তিতে নিশ্চিত করুন আপনার প্লট।",
        },
        {
          number: "০৪",
          title: "পরিষ্কার দলিল পান",
          description: "সম্পূর্ণ মূল্য পরিশোধ হলে আপনার নামেই সম্পন্ন হবে রেজিস্ট্রেশন ও নামজারি।",
        },
      ],
    },
    company: {
      eyebrow: "ডেভেলপার সম্পর্কে",
      title: "আঙিনা সিটির পেছনের মানুষগুলো",
      body: "আঙিনা সিটি পূর্বাচল গড়ে তুলছে সালসাবিল অ্যাসেটস লিমিটেড, একটি আইএসও ৯০০১:২০১৫ সার্টিফাইড রিয়েল এস্টেট প্রতিষ্ঠান। আমরা মনে করি, জমির সাথে থাকা উচিত আস্থা, শুধু একটি রসিদ নয়। তাই আমাদের প্রকল্প পরিকল্পিত হয় মানসম্মতভাবে, কাগজপত্র থাকে সবসময় পরিষ্কার, আর আমাদের টিম আপনার পাশে থাকে প্রথম ভিজিট থেকে শুরু করে দলিলে নাম ওঠার দিন পর্যন্ত। জমি থেকে জীবনধারা, আপনার পরিবারের জন্য নিরাপদ, আধুনিক আর নির্ভরযোগ্য একটি ঠিকানা গড়ে তোলাই আমাদের অঙ্গীকার।",
      imageAlt: "আঙিনা সিটি পূর্বাচলের সাইট অফিস ও চলমান উন্নয়ন কাজ",
      isoLabel: "আইএসও ৯০০১:২০১৫ সার্টিফাইড",
      trustPoints: [
        {
          id: "iso",
          title: "আইএসও ৯০০১:২০১৫ সার্টিফাইড",
          description: "আন্তর্জাতিক মান অনুযায়ী সার্টিফাইড মান-ব্যবস্থাপনা।",
        },
        {
          id: "ground",
          title: "মাটিতে চলছে কাজ",
          description:
            "আমাদের সাইট অফিসের নির্মাণকাজ ইতিমধ্যেই শুরু হয়ে গেছে। এটি শুধু কাগজে নয়, বাস্তবেও এগিয়ে চলা একটি প্রকল্প।",
        },
        {
          id: "community",
          title: "কমিউনিটির পাশে",
          description:
            "GRINIS কর্মসূচির মাধ্যমে আমরা কাজ করি স্কুল আর শিক্ষকদের সাথে, গড়ে তুলি জমির চেয়েও বেশি কিছু।",
        },
        {
          id: "docs",
          title: "পরিষ্কার কাগজপত্র",
          description: "রেজিস্ট্রেশন ও নামজারি সম্পন্ন হয় সঠিকভাবে, মালিকানা নিয়ে থাকে না কোনো প্রশ্ন।",
        },
      ],
    },
    faq: {
      eyebrow: "প্রশ্নোত্তর",
      title: "আপনার প্রশ্ন, আমাদের উত্তর",
      items: [
        {
          q: "আঙিনা সিটি পূর্বাচল ঠিক কোথায় অবস্থিত?",
          a: "পূর্বাচলে, রাজউক নিউ টাউন থেকে মাত্র ১২ মিনিট দূরে, ১৮০ ফুট ৬ লেন হাইওয়ের ঠিক পাশে।",
        },
        {
          q: "কী কী সাইজের প্লট পাওয়া যায় আর দাম কেমন?",
          a: "আমাদের কাছে রয়েছে বিভিন্ন সাইজের সুপরিকল্পিত প্লট। দাম আর প্রাপ্যতা সময়ের সাথে বদলায়, তাই হালনাগাদ তথ্যের জন্য কল করুন অথবা একটি ভিজিট বুক করুন।",
        },
        {
          q: "কিস্তিতে পরিশোধ করা যাবে কি?",
          a: "অবশ্যই যাবে। আমরা বুকিং রাখি সহজ, সাথে থাকে সুবিধাজনক কিস্তির ব্যবস্থাও। শুধু আমাদের জানান, আপনার জন্য মানানসই একটা পরিকল্পনা আমরাই ঠিক করে দেব।",
        },
        {
          q: "মালিকানা আর দলিলপত্র কীভাবে পাব?",
          a: "সম্পূর্ণ মূল্য পরিশোধ হয়ে গেলে আপনার নামেই সম্পন্ন হবে রেজিস্ট্রেশন ও নামজারি, ফলে মালিকানা থাকবে সম্পূর্ণ পরিষ্কার আর নিরাপদ।",
        },
        {
          q: "ডেভেলপার নির্ভরযোগ্য কিনা বুঝব কীভাবে?",
          a: "সালসাবিল অ্যাসেটস লিমিটেড আইএসও ৯০০১:২০১৫ সার্টিফাইড একটি প্রতিষ্ঠান, সাইট অফিসের নির্মাণকাজ ইতিমধ্যেই চলছে, আর পুরো প্রক্রিয়াজুড়ে আমাদের টিম থাকবে আপনার পাশে।",
        },
        {
          q: "সিদ্ধান্ত নেওয়ার আগে কি ঘুরে দেখা যাবে?",
          a: "একদম যাবে। এখান থেকেই সাইট ভিজিট বুক করুন অথবা সরাসরি কল করুন, আপনার সুবিধামতো সময়েই আমরা ঘুরিয়ে দেখাব পুরো প্রকল্প।",
        },
      ],
    },
    booking: {
      eyebrow: "আপনার সাইট ভিজিট বুক করুন",
      title: "দেখে যান আপনার আগামীর ঠিকানা",
      sub: "ছবিতে বোঝা যায় সামান্যই। জমিতে দাঁড়ালে বোঝা যায় পুরোটাই। ফর্মটি পূরণ করুন, আমাদের টিম আপনার ভিজিট নিশ্চিত করবে খুব শিগগিরই।",
      form: {
        name: "নাম",
        namePlaceholder: "আপনার পূর্ণ নাম",
        phone: "মোবাইল নম্বর",
        phonePlaceholder: "যেমন: ০১XXXXXXXXX",
        date: "পছন্দের তারিখ",
        message: "বার্তা (ঐচ্ছিক)",
        messagePlaceholder: "আমাদের কিছু জানাতে চান?",
        submit: "সাইট ভিজিট বুক করুন",
        successToast: "আপনার তথ্যসহ হোয়াটসঅ্যাপ খোলা হচ্ছে...",
        errorToast: "অনুগ্রহ করে আপনার নাম ও মোবাইল নম্বর দিন।",
      },
      orCall: "অথবা সরাসরি যোগাযোগ করুন:",
      callButton: "কল করুন",
      whatsappButton: "হোয়াটসঅ্যাপ",
      requestPlanButton: "মাস্টার প্ল্যান নিন",
    },
    contact: {
      eyebrow: "যোগাযোগ",
      title: "যোগাযোগ করুন",
      corporateOfficeLabel: "কর্পোরেট অফিস",
      corporateOffice: "বাড়ি ২৪, রোড ৯/বি, নিকুঞ্জ ১, ঢাকা ১২২৯",
      siteOfficeLabel: "সাইট অফিস",
      siteOffice: "আঙিনা সিটি পূর্বাচল",
      phoneLabel: "ফোন",
      emailLabel: "ইমেইল",
      webLabel: "ওয়েব",
      hoursLabel: "সময়সূচি",
      hours: "প্রতিদিন খোলা, সকাল ১০টা থেকে সন্ধ্যা ৬টা",
      mapPlaceholder: "মানচিত্র শীঘ্রই আসছে",
      facebookLabel: "ফেসবুক",
      instagramLabel: "ইনস্টাগ্রাম",
    },
    footer: {
      tagline: "উন্নত জীবন, আঙিনায়।",
      secondary: "জমি থেকে জীবনধারা",
      quickLinksTitle: "শর্টকাট লিংক",
      contactTitle: "যোগাযোগ",
      isoLabel: "আইএসও ৯০০১:২০১৫ সার্টিফাইড",
      copyright: "© ২০২৬ সালসাবিল অ্যাসেটস লিমিটেড। সর্বস্বত্ব সংরক্ষিত।",
      logoAlt: "আঙিনা সিটি পূর্বাচল লোগো",
    },
  },
} as const;

export type Language = keyof typeof content;
export type SiteContent = (typeof content)[Language];
