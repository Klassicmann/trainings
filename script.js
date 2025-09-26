// Vanilla JS version of the training hub
// Uses Tailwind CDN for styling; no frameworks required

window.addEventListener('DOMContentLoaded', function () {
  try {
  // ----------------------- Supabase Setup -----------------------
  const supabaseUrl = 'https://spsqmfivtpnesuiofpow.supabase.co';
  const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNwc3FtZml2dHBuZXN1aW9mcG93Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg5MTg4NzMsImV4cCI6MjA3NDQ5NDg3M30.mZeahK8Q8B3Ffr35dFplsZeC4gGm3gCaiurBJMentc8';
  const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

  // ----------------------- State -----------------------
  let language = 'en'; // 'en' | 'fr'
  let cart = [];       // individual trainings
  let bundleCart = []; // bundles
  let selectedTraining = null; // for details modal
  let selectedBundle = null;   // for details modal
  let showWelcomeForm = false;  // show welcome form on first visit (commented out for now)
  let userInfo = { name: '', phone: '' }; // store user info

  // -------------------- Translations -------------------
  const t = {
    en: {
      brandName: 'THE NET',
      tagline: 'Transform Your Digital Career',
      heroDescription:
        "Master in-demand digital skills with our comprehensive training programs. From web development to AI, design to marketing - we've got you covered.",
      browseTrainings: 'Browse All Trainings',
      viewCertificates: 'View Certificates',
      featuredPrograms: 'Featured Training Programs',
      allPrograms: 'All Training Programs',
      cart: 'Cart',
      shoppingCart: 'Shopping Cart',
      cartEmpty: 'Your cart is empty',
      cartItems: 'training(s) in your cart',
      total: 'Total',
      proceedCheckout: 'Proceed to Checkout',
      remove: 'Remove',
      viewDetails: 'View Details',
      details: 'Details',
      addToCart: 'Add to Cart',
      added: 'Added',
      addedToCart: 'Added to Cart',
      featured: 'Featured',
      duration: 'Duration',
      price: 'Price',
      whatYouLearn: "What You'll Learn",
      prerequisites: 'Prerequisites',
      instructor: 'by',
      quickLinks: 'Quick Links',
      allTrainings: 'All Trainings',
      certificates: 'Certificates',
      aboutUs: 'About Us',
      contact: 'Contact',
      support: 'Support',
      helpCenter: 'Help Center',
      liveChat: 'Live Chat',
      community: 'Community',
      faq: 'FAQ',
      contactInfo: 'Contact Info',
      email: 'Email',
      phone: 'Phone',
      address: 'Address',
      copyright: 'All rights reserved',
      companyDescription:
        'Empowering professionals with cutting-edge digital skills through comprehensive, practical training programs.',
      courseBundles: 'Course Bundles',
      individualCourses: 'Individual Courses',
      bundle: 'Bundle',
      includes: 'Includes',
      courses: 'courses',
      save: 'Save',
      originalPrice: 'Original Price',
      bundlePrice: 'Bundle Price',
      viewBundle: 'View Bundle',
      addBundle: 'Add Bundle',
      bundleAdded: 'Bundle Added',
      savings: 'Savings',
      Name: 'Name',
      PreferredSchedule: 'Preferred schedule',
      CheckoutHint: 'Please confirm availability and schedule.',
      levels: { Beginner: 'Beginner', Intermediate: 'Intermediate', Advanced: 'Advanced' },
      // Welcome form
      welcomeTitle: 'Welcome to THE NET!',
      welcomeSubtitle: 'Please tell us a bit about yourself to get started',
      welcomeName: 'Your Name',
      welcomePhone: 'Phone Number',
      welcomeSubmit: 'Get Started',
      welcomeSkip: 'Skip for now',
      welcomeSaving: 'Saving...',
      welcomeError: 'Error saving data, but you can continue'
    },
    fr: {
      brandName: 'THE NET',
      tagline: 'Transformez Votre Carrière Numérique',
      heroDescription:
        "Maîtrisez les compétences numériques recherchées avec nos programmes de formation complets. Du développement web à l'IA, du design au marketing - nous avons tout ce qu'il vous faut.",
      browseTrainings: 'Parcourir Toutes les Formations',
      viewCertificates: 'Voir les Certificats',
      featuredPrograms: 'Programmes de Formation Vedettes',
      allPrograms: 'Tous les Programmes de Formation',
      cart: 'Panier',
      shoppingCart: "Panier d'Achat",
      cartEmpty: 'Votre panier est vide',
      cartItems: 'formation(s) dans votre panier',
      total: 'Total',
      proceedCheckout: 'Procéder au Paiement',
      remove: 'Supprimer',
      viewDetails: 'Voir les Détails',
      details: 'Détails',
      addToCart: 'Ajouter au Panier',
      added: 'Ajouté',
      addedToCart: 'Ajouté au Panier',
      featured: 'Vedette',
      duration: 'Durée',
      price: 'Prix',
      whatYouLearn: 'Ce Que Vous Apprendrez',
      prerequisites: 'Prérequis',
      instructor: 'par',
      quickLinks: 'Liens Rapides',
      allTrainings: 'Toutes les Formations',
      certificates: 'Certificats',
      aboutUs: 'À Propos',
      contact: 'Contact',
      support: 'Support',
      helpCenter: "Centre d'Aide",
      liveChat: 'Chat en Direct',
      community: 'Communauté',
      faq: 'FAQ',
      contactInfo: 'Informations de Contact',
      email: 'Courriel',
      phone: 'Téléphone',
      address: 'Adresse',
      copyright: 'Tous droits réservés',
      companyDescription:
        "Donner aux professionnels les moyens d'acquérir des compétences numériques de pointe grâce à des programmes de formation complets et pratiques.",
      courseBundles: 'Packs de Formation',
      individualCourses: 'Formations Individuelles',
      bundle: 'Pack',
      includes: 'Inclut',
      courses: 'formations',
      save: 'Économisez',
      originalPrice: 'Prix Original',
      bundlePrice: 'Prix du Pack',
      viewBundle: 'Voir le Pack',
      addBundle: 'Ajouter le Pack',
      bundleAdded: 'Pack Ajouté',
      savings: 'Économies',
      Name: 'Nom',
      PreferredSchedule: 'Disponibilités',
      CheckoutHint: 'Veuillez confirmer la disponibilité et le calendrier.',
      levels: { Beginner: 'Débutant', Intermediate: 'Intermédiaire', Advanced: 'Avancé' },
      // Welcome form
      welcomeTitle: 'Bienvenue chez THE NET!',
      welcomeSubtitle: 'Parlez-nous un peu de vous pour commencer',
      welcomeName: 'Votre Nom',
      welcomePhone: 'Numéro de Téléphone',
      welcomeSubmit: 'Commencer',
      welcomeSkip: 'Passer pour maintenant',
      welcomeSaving: 'Enregistrement...',
      welcomeError: 'Erreur lors de la sauvegarde, mais vous pouvez continuer'
    }
  };

  // ------------------ Data (simplified) ----------------
  // Icons are omitted for simplicity in vanilla version.
  const trainings = [
    {
      id: 'fullstack',
      title: { en: 'Full Stack Web Development', fr: 'Développement Web Full Stack' },
      description: {
        en: 'Master modern web development with React on the frontend and Python/Django on the backend. Build complete, production-ready web applications, including AI agent integration.',
        fr: "Maîtrisez le développement web moderne avec React en frontend et Python/Django en backend. Construisez des applications web prêtes pour la production, y compris l'intégration d'agents IA."
      },
      price: 150000,
      duration: '4 mois',
      level: 'Beginner',
      modules: {
        en: [
          'HTML5, CSS3 & JavaScript Fundamentals',
          'React & Modern Frontend Development',
          'Python Fundamentals & Virtual Environments',
          'Django Framework (Models, Views, Templates)',
          'Django REST Framework (DRF) for APIs',
          'Databases with PostgreSQL (Design & ORM)',
          'Authentication, Authorization & Security',
          'AI Agents with Python (LLMs, Tools, Memory)',
          'Building Agents with LangChain/LLM Providers',
          'Integrating AI Agents into Django/REST',
          'Deployment (Docker, CI/CD) & Observability',
          'Testing & Quality Assurance'
        ],
        fr: [
          'Fondamentaux HTML5, CSS3 et JavaScript',
          'React et Développement Frontend Moderne',
          'Fondamentaux Python et Environnements Virtuels',
          'Framework Django (Modèles, Vues, Templates)',
          'Django REST Framework (DRF) pour APIs',
          'Bases de Données avec PostgreSQL (Conception & ORM)',
          'Authentification, Autorisation et Sécurité',
          'Agents IA avec Python (LLMs, Outils, Mémoire)',
          'Construction d\'agents avec LangChain/Fournisseurs LLM',
          "Intégration d'agents IA dans Django/REST",
          'Déploiement (Docker, CI/CD) et Observabilité',
          'Tests et Assurance Qualité'
        ]
      },
      prerequisites: { en: ['No prior experience required'], fr: ['Aucune expérience préalable requise'] },
      instructor: 'Sarah Johnson',
      rating: 4.9,
      featured: true
    },
    {
      id: 'flutter-mobile',
      title: { en: 'Mobile App Development', fr: "Développement d'Applications Mobiles" },
      description: {
        en: 'Build cross-platform mobile applications with Flutter. Learn Dart programming and create beautiful, performant apps for iOS and Android.',
        fr: "Créez des applications mobiles multiplateformes avec Flutter. Apprenez la programmation Dart et créez de belles applications performantes pour iOS et Android."
      },
      price: 150000,
      duration: '4 mois',
      level: 'Beginner',
      modules: { en: ['Dart', 'Flutter', 'State Management', 'Navigation', 'API', 'Storage', 'Publishing'], fr: ['Dart', 'Flutter', "Gestion d'État", 'Navigation', 'API', 'Stockage', 'Publication'] },
      prerequisites: { en: ['No prior experience required'], fr: ['Aucune expérience préalable requise'] },
      instructor: 'Alex Kumar',
      rating: 4.8,
      featured: true
    },
    {
      id: 'web-design',
      title: { en: 'Modern Web Design', fr: 'Design Web Moderne' },
      description: {
        en: 'Design beautiful, user-friendly websites using Figma and modern design principles. Focus on UX/UI best practices.',
        fr: 'Concevez de beaux sites web conviviaux en utilisant Figma et les principes de design modernes. Focus sur les meilleures pratiques UX/UI.'
      },
      price: 40000,
      duration: '1 mois',
      level: 'Beginner',
      modules: { en: ['UX/UI', 'Figma', 'Responsive', 'Research', 'Design Systems'], fr: ['UX/UI', 'Figma', 'Responsive', 'Recherche', 'Systèmes de Design'] },
      prerequisites: { en: ['No prior experience required'], fr: ['Aucune expérience préalable requise'] },
      instructor: 'Lisa Wang',
      rating: 4.8
    },
    {
      id: 'digital-marketing',
      title: { en: 'Digital Marketing Strategy', fr: 'Stratégie de Marketing Digital' },
      description: {
        en: 'Master digital marketing across all channels. Learn SEO, social media marketing, email campaigns, and analytics.',
        fr: 'Maîtrisez le marketing digital sur tous les canaux. Apprenez le SEO, le marketing des médias sociaux, les campagnes email et les analytiques.'
      },
      price: 60000,
      duration: '2 mois',
      level: 'Beginner',
      modules: { en: ['SEO basics', 'Social', 'Email', 'PPC', 'Content', 'Analytics'], fr: ['Bases du SEO', 'Médias Sociaux', 'Email', 'PPC', 'Contenu', 'Analytiques'] },
      prerequisites: { en: ['No prior experience required'], fr: ['Aucune expérience préalable requise'] },
      instructor: 'Rachel Martinez',
      rating: 4.7
    },
    {
      id: 'community',
      title: { en: 'Community Management', fr: 'Gestion de Communauté' },
      description: {
        en: 'Learn to build, engage, and grow online communities. Master social media strategy and brand advocacy.',
        fr: 'Apprenez à créer, engager et développer des communautés en ligne. Maîtrisez la stratégie des médias sociaux et le plaidoyer de marque.'
      },
      price: 40000,
      duration: '6 semaines',
      level: 'Beginner',
      modules: { en: ['Community', 'Content', 'Engagement', 'Analytics', 'Crisis'], fr: ['Communauté', 'Contenu', 'Engagement', 'Analytiques', 'Crise'] },
      prerequisites: { en: ['No prior experience required'], fr: ['Aucune expérience préalable requise'] },
      instructor: 'Marcus Chen',
      rating: 4.7
    },
    {
      id: 'graphic-video-design',
      title: { en: 'Graphic Design & Video Editing', fr: 'Design Graphique et Montage Vidéo' },
      description: {
        en: 'Master visual design and video editing with Adobe Creative Suite. Learn graphic design, video editing, motion graphics, and create stunning content.',
        fr: 'Maîtrisez le design visuel et le montage vidéo avec Adobe Creative Suite. Apprenez le design graphique, le montage vidéo, les motion graphics et créez du contenu époustouflant.'
      },
      price: 70000,
      duration: '3 mois',
      level: 'Beginner',
      modules: { en: ['Photoshop', 'Illustrator', 'Typography', 'Premiere Pro', 'After Effects'], fr: ['Photoshop', 'Illustrator', 'Typographie', 'Premiere Pro', 'After Effects'] },
      prerequisites: { en: ['No prior experience required'], fr: ['Aucune expérience préalable requise'] },
      instructor: 'Elena Rodriguez',
      rating: 4.8,
      featured: true
    },
    {
      id: 'wordpress',
      title: { en: 'WordPress Development & Design', fr: 'Développement et Design WordPress' },
      description: {
        en: 'Master WordPress from basics to advanced customization. Learn theme development, plugin creation, and e-commerce integration.',
        fr: 'Maîtrisez WordPress des bases à la personnalisation avancée. Apprenez le développement de thèmes, la création de plugins et l\'intégration e-commerce.'
      },
      price: 60000,
      duration: '8 semaines',
      level: 'Beginner',
      modules: { en: ['Setup', 'Themes', 'CPT', 'Plugins', 'WooCommerce', 'SEO'], fr: ['Setup', 'Thèmes', 'Types personnalisés', 'Plugins', 'WooCommerce', 'SEO'] },
      prerequisites: { en: ['No prior experience required'], fr: ['Aucune expérience préalable requise'] },
      instructor: 'Marie Dubois',
      rating: 4.7
    },
    {
      id: 'ai-content-creation',
      title: { en: 'AI For Content Creation', fr: 'IA pour la Création de Contenu' },
      description: {
        en: 'Learn to use AI tools for content creation. Master ChatGPT, image generation, video creation, and other AI tools to enhance productivity and creativity.',
        fr: "Apprenez à utiliser les outils IA pour la création de contenu. Maîtrisez ChatGPT, la génération d'images, la création vidéo et d'autres outils IA pour améliorer la productivité et la créativité."
      },
      price: 20000,
      duration: '1 mois',
      level: 'Beginner',
      modules: { en: ['ChatGPT', 'Images', 'Video', 'Social', 'Writing', 'Automation', 'Ethics'], fr: ['ChatGPT', 'Images', 'Vidéo', 'Social', 'Écriture', 'Automatisation', 'Éthique'] },
      prerequisites: { en: ['No prior experience required'], fr: ['Aucune expérience préalable requise'] },
      instructor: 'Dr. James Thompson',
      rating: 4.9,
      featured: true
    },
    {
      id: 'seo-analytics',
      title: { en: 'SEO & Analytics Mastery', fr: 'Maîtrise SEO et Analytiques' },
      description: {
        en: 'Become an SEO expert and master web analytics. Drive organic traffic and measure digital marketing success.',
        fr: 'Devenez un expert SEO et maîtrisez les analytiques web. Générez du trafic organique et mesurez le succès du marketing numérique.'
      },
      price: 80000,
      duration: '2 mois',
      level: 'Beginner',
      modules: { en: ['SEO Strategy', 'Keywords', 'On-Page', 'Links', 'Analytics'], fr: ['Stratégie', 'Mots-clés', 'On-Page', 'Liens', 'Analytiques'] },
      prerequisites: { en: ['No prior experience required'], fr: ['Aucune expérience préalable requise'] },
      instructor: 'Tom Anderson',
      rating: 4.8
    },
    {
      id: 'secretariat-bureautique',
      title: { en: 'Secretarial Studies (Office Tools)', fr: 'Secrétariat Bureautique' },
      description: {
        en: 'Learn computer fundamentals and master Microsoft Office tools (Word, Excel, PowerPoint). Ideal for students and administrative assistants.',
        fr: "Apprenez les fondamentaux de l'informatique et maîtrisez les outils Microsoft Office (Word, Excel, PowerPoint). Idéal pour les étudiants et assistants administratifs."
      },
      price: 60000,
      duration: '2 mois',
      level: 'Beginner',
      modules: {
        en: [
          'Computer Basics & Operating System',
          'Typing & Document Formatting',
          'Microsoft Word Essentials',
          'Microsoft Excel Essentials',
          'Microsoft PowerPoint Essentials',
          'File Management & Cloud Storage',
          'Email & Internet Basics',
          'Practical Office Projects'
        ],
        fr: [
          "Bases de l'Informatique et Système d'Exploitation",
          'Dactylographie et Mise en Forme de Documents',
          'Notions Essentielles de Microsoft Word',
          'Notions Essentielles de Microsoft Excel',
          'Notions Essentielles de Microsoft PowerPoint',
          'Gestion des Fichiers et Stockage Cloud',
          "Courriel et Bases d'Internet",
          'Projets Bureautiques Pratiques'
        ]
      },
      prerequisites: { en: ['No prior experience required'], fr: ['Aucune expérience préalable requise'] },
      instructor: 'Claire Bernard',
      rating: 4.7
    }
  ];

  const bundles = [
    {
      id: 'web-developer-complete',
      title: { en: 'Web Developer Complete', fr: 'Développeur Web Complet' },
      description: {
        en: 'Master full-stack web development, modern design principles, and WordPress. Perfect for aspiring web developers who want to build complete websites.',
        fr: 'Maîtrisez le développement web full-stack, les principes de design moderne et WordPress. Parfait pour les développeurs web en herbe qui veulent construire des sites web complets.'
      },
      courseIds: ['fullstack', 'web-design', 'wordpress'],
      originalPrice: 250000,
      bundlePrice: 220000,
      savings: 30000,
      duration: '7 mois',
      featured: true
    },
    {
      id: 'digital-marketing-master',
      title: { en: 'Digital Marketing Master', fr: 'Maître en Marketing Digital' },
      description: {
        en: 'Complete digital marketing mastery including SEO, social media, community management, and analytics. Build and grow online businesses.',
        fr: 'Maîtrise complète du marketing digital incluant SEO, médias sociaux, gestion de communauté et analytiques. Construisez et développez des entreprises en ligne.'
      },
      courseIds: ['digital-marketing', 'seo-analytics', 'social-media', 'community'],
      originalPrice: 220000,
      bundlePrice: 150000,
      savings: 70000,
      duration: '6 mois',
      featured: true
    },
    {
      id: 'creative-designer',
      title: { en: 'Creative Designer Bundle', fr: 'Pack Créateur Designer' },
      description: {
        en: 'Master visual design, video editing, and web design. Perfect for creative professionals who want to offer complete design services.',
        fr: 'Maîtrisez le design visuel, le montage vidéo et le design web. Parfait pour les professionnels créatifs qui veulent offrir des services de design complets.'
      },
      courseIds: ['graphic-video-design', 'web-design'],
      originalPrice: 110000,
      bundlePrice: 95000,
      savings: 15000,
      duration: '4 mois'
    },
    {
      id: 'complete-digital-agency',
      title: { en: 'Complete Digital Agency', fr: 'Marketing Digital Complète' },
      description: {
        en: 'Everything you need to start your own digital agency. Web development, mobile apps, design, marketing, and AI. The ultimate digital skills package.',
        fr: "Tout ce dont vous avez besoin pour démarrer votre propre agence numérique. Développement web, applications mobiles, design, marketing et IA. Le package ultime de compétences numériques."
      },
      courseIds: trainings.map((c) => c.id),
      originalPrice: 710000,
      bundlePrice: 550000,
      savings: 160000,
      duration: '12+ mois',
      featured: true
    }
  ];

  // -------------------- Utilities ---------------------
  const currency = (n) => `${Number(n).toLocaleString()} FCFA`;
  const totalPrice = () => {
    const courseTotal = cart.reduce((acc, c) => acc + c.price, 0);
    const bundleTotal = bundleCart.reduce((acc, b) => acc + b.bundlePrice, 0);
    return courseTotal + bundleTotal;
  };
  const totalItems = () => cart.length + bundleCart.length;
  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-800';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'Advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // ------------------- Supabase Functions ------------------------
  const saveUserToDatabase = async (userData) => {
    try {
      const { data, error } = await supabase
        .from('users')
        .insert([
          {
            name: userData.name,
            phone: userData.phone,
            language: language,
            created_at: new Date().toISOString(),
            source: 'welcome_form'
          }
        ])
        .select();

      if (error) {
        console.error('Error saving user to database:', error);
        return { success: false, error };
      }

      console.log('User saved successfully:', data);
      return { success: true, data };
    } catch (err) {
      console.error('Database error:', err);
      return { success: false, error: err };
    }
  };

  const trackUserInteraction = async (action, details = {}) => {
    try {
      const { data, error } = await supabase
        .from('user_interactions')
        .insert([
          {
            user_name: userInfo.name || 'Anonymous',
            user_phone: userInfo.phone || null,
            action: action,
            details: details,
            language: language,
            created_at: new Date().toISOString()
          }
        ]);

      if (error) {
        console.error('Error tracking interaction:', error);
      }
    } catch (err) {
      console.error('Tracking error:', err);
    }
  };

  // ------------------- Actions ------------------------
  const addCourse = (trainingId) => {
    const training = trainings.find((t) => t.id === trainingId);
    if (!training) return;
    if (!cart.find((i) => i.id === training.id)) {
      cart.push(training);
      // Track course addition
      trackUserInteraction('course_added_to_cart', { 
        course_id: trainingId, 
        course_name: training.title[language],
        price: training.price 
      });
    }
    render();
    openCart();
  };
  const removeCourse = (trainingId) => {
    cart = cart.filter((i) => i.id !== trainingId);
    render();
  };

  const addBundle = (bundleId) => {
    const b = bundles.find((x) => x.id === bundleId);
    if (!b) return;
    if (!bundleCart.find((i) => i.id === b.id)) {
      bundleCart.push(b);
      // Track bundle addition
      trackUserInteraction('bundle_added_to_cart', { 
        bundle_id: bundleId, 
        bundle_name: b.title[language],
        price: b.bundlePrice,
        savings: b.savings 
      });
    }
    render();
    openCart();
  };
  const removeBundle = (bundleId) => {
    bundleCart = bundleCart.filter((i) => i.id !== bundleId);
    render();
  };

  const toggleLang = () => {
    language = language === 'en' ? 'fr' : 'en';
    render();
  };

  const handleCheckout = () => {
    const whatsappNumber = '+237654118518'; // set to your number
    const sanitized = whatsappNumber.replace(/\D/g, '');
    if (!sanitized || sanitized.length < 8) {
      alert(
        language === 'en'
          ? 'Please configure a valid WhatsApp number in international format (e.g., 237620187631).'
          : "Veuillez configurer un numéro WhatsApp valide au format international (ex.: 237620187631)."
      );
      return;
    }

    const tt = t[language];

    const itemsLines = [];
    cart.forEach((c) => itemsLines.push(`• ${c.title[language]} - ${currency(c.price)}`));
    bundleCart.forEach((b) => itemsLines.push(`• [${language === 'en' ? 'Bundle' : 'Pack'}] ${b.title[language]} - ${currency(b.bundlePrice)}`));

    const name = document.getElementById('cust-name')?.value || '';
    const email = document.getElementById('cust-email')?.value || '';
    const phone = document.getElementById('cust-phone')?.value || '';
    const schedule = document.getElementById('cust-schedule')?.value || '';

    const messageTitle = language === 'en' ? 'New training order' : 'Nouvelle commande de formation';
    const messageBody = itemsLines.length ? itemsLines.join('\n') : language === 'en' ? 'No items listed.' : 'Aucun article.';
    const totalLine = `${tt.total}: ${currency(totalPrice())}`;
    const customerBlock = [
      name ? `${language === 'en' ? 'Name' : 'Nom'}: ${name}` : null,
      email ? `${language === 'en' ? 'Email' : 'Email'}: ${email}` : null,
      phone ? `${language === 'en' ? 'Phone' : 'Téléphone'}: ${phone}` : null,
      schedule ? `${tt.PreferredSchedule}: ${schedule}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const closing = tt.CheckoutHint;
    const text = `${messageTitle}\n${messageBody}\n${totalLine}${customerBlock ? `\n\n${customerBlock}` : ''}\n${closing}`;
    const url = `https://wa.me/${sanitized}?text=${encodeURIComponent(text)}`;
    
    // Track checkout attempt
    trackUserInteraction('whatsapp_checkout_initiated', {
      total_amount: totalPrice(),
      courses_count: cart.length,
      bundles_count: bundleCart.length,
      courses: cart.map(c => ({ id: c.id, name: c.title[language], price: c.price })),
      bundles: bundleCart.map(b => ({ id: b.id, name: b.title[language], price: b.bundlePrice }))
    });
    
    window.open(url, '_blank');
  };

  // -------------------- Rendering ---------------------
  const root = document.getElementById('root');

  const renderHeader = () => {
    const tt = t[language];
    return `
      <header class="glass border-b sticky top-0 z-40">
        <div class="container mx-auto px-4 py-2">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              <span class="h-7 w-7 md:h-9 md:w-9 rounded-lg bg-gradient-to-br from-sky-500 to-cyan-500 inline-flex items-center justify-center text-white font-bold shadow-sm shrink-0">N</span>
              <h1 class="text-lg md:text-2xl font-semibold text-slate-900 whitespace-nowrap">${tt.brandName}</h1>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <button id="btn-lang" class="button ghost">
                <span class="font-medium">${language === 'en' ? 'FR' : 'EN'}</span>
              </button>
              <button id="btn-cart" class="button text-sm md:text-base">
                <span>🛒</span>
                <span class="hidden sm:inline">${tt.cart} (${totalItems()})</span>
                <span class="sm:hidden text-xs">(${totalItems()})</span>
                ${
                  totalItems() > 0
                    ? `<span class=\"ml-2 bg-blue-600 text-white rounded-full text-xs h-5 w-5 inline-flex items-center justify-center\">${totalItems()}</span>`
                    : ''
                }
              </button>
            </div>
          </div>
        </div>
      </header>
    `;
  };

  const renderHero = () => {
    const tt = t[language];
    return `
      <section class="bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50">
        <div class="container mx-auto px-4 py-14">
          <div class="bg-white/60 border border-slate-200 rounded-2xl shadow-sm p-8 sm:p-10 max-w-4xl">
            <h2 class="text-4xl font-extrabold tracking-tight text-slate-900">${tt.tagline}</h2>
            <p class="mt-4 text-slate-700 text-lg leading-relaxed">${tt.heroDescription}</p>
            <div class="mt-8 flex flex-wrap gap-3">
              <a href="#courses" class="button primary">${tt.browseTrainings}</a>
            </div>
          </div>
        </div>
      </section>
    `;
  };

  const renderBundleCard = (b) => {
    const tt = t[language];
    const inCart = !!bundleCart.find((x) => x.id === b.id);
    return `
      <div class="card">
        <div class="card-body">
          <div class="flex items-start justify-between">
            <div>
              <div class="flex items-center gap-2">
                <span class="badge bg-blue-600 text-white">${tt.bundle}</span>
                <h4 class="font-semibold text-slate-900">${b.title[language]}</h4>
              </div>
              <p class="text-sm text-slate-600 mt-1">${b.description[language]}</p>
              <p class="text-sm text-slate-700 mt-2">${tt.includes} ${b.courseIds.length} ${tt.courses}</p>
              <div class="mt-2 text-sm">
                <span class="line-through text-slate-400 mr-2">${currency(b.originalPrice)}</span>
                <span class="font-semibold text-slate-900">${currency(b.bundlePrice)}</span>
                <span class="text-green-700 ml-2">${tt.save} ${currency(b.savings)}</span>
              </div>
            </div>
          </div>
          <div class="mt-5 flex gap-2">
            <button data-view-bundle="${b.id}" class="button">${tt.viewBundle}</button>
            <button data-add-bundle="${b.id}" class="button ${inCart ? 'opacity-60 cursor-not-allowed' : ''}" ${inCart ? 'disabled' : ''}>
              ${inCart ? tt.bundleAdded : tt.addBundle}
            </button>
          </div>
        </div>
      </div>
    `;
  };

  const renderCourseCard = (c) => {
    const tt = t[language];
    const inCart = !!cart.find((x) => x.id === c.id);
    return `
      <div class="card">
        <div class="card-body">
          <div class="flex items-start justify-between">
            <div>
              <h4 class="font-semibold text-slate-900">${c.title[language]}</h4>
              <p class="text-sm text-slate-600 mt-1">${c.description[language]}</p>
              <div class="mt-2 flex items-center gap-2">
                <span class="badge ${getLevelColor(c.level)}">${t[language].levels[c.level]}</span>
                <span class="text-sm text-slate-700">${t[language].duration}: ${c.duration}</span>
              </div>
              <div class="mt-2 text-sm font-semibold text-slate-900">${currency(c.price)}</div>
            </div>
          </div>
          <div class="mt-5 flex gap-2">
            <button data-view-course="${c.id}" class="button">${tt.viewDetails}</button>
            <button data-add-course="${c.id}" class="button ${inCart ? 'opacity-60 cursor-not-allowed' : ''}" ${inCart ? 'disabled' : ''}>
              ${inCart ? tt.addedToCart : tt.addToCart}
            </button>
          </div>
        </div>
      </div>
    `;
  };

  const renderBundlesSection = () => {
    const tt = t[language];
    const featured = bundles.filter((b) => b.featured);
    return `
      <section class="container mx-auto px-4 py-10" id="bundles">
        <h3 class="text-2xl font-bold mb-6 text-slate-900">${tt.courseBundles}</h3>
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          ${featured.map(renderBundleCard).join('')}
        </div>
      </section>
    `;
  };

  const renderCoursesSection = () => {
    const tt = t[language];
    return `
      <section class="container mx-auto px-4 py-10" id="courses">
        <h3 class="text-2xl font-bold mb-6 text-slate-900">${tt.individualCourses}</h3>
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          ${trainings.map(renderCourseCard).join('')}
        </div>
      </section>
    `;
  };

  const renderFooter = () => {
    const tt = t[language];
    const year = new Date().getFullYear();
    return `
      <footer class="border-t bg-white mt-10">
        <div class="container mx-auto px-4 py-8">
          <p class="text-gray-600 text-sm">${tt.companyDescription}</p>
          <p class="text-gray-500 text-xs mt-2">© ${year} ${tt.brandName}. ${tt.copyright}.</p>
        </div>
      </footer>
    `;
  };

  const renderWhatsAppButton = () => {
    const message = language === 'en' 
      ? `Hello! I'm ${userInfo.name || 'interested in your training programs'}. Can you help me?`
      : `Bonjour! Je suis ${userInfo.name || 'intéressé par vos programmes de formation'}. Pouvez-vous m'aider?`;
    
    const tooltip = language === 'en' ? 'Chat with us' : 'Discutez avec nous';
    
    return `
      <a href="https://wa.me/237654118518?text=${encodeURIComponent(message)}" 
         target="_blank" 
         class="whatsapp-button"
         aria-label="${tooltip}">
        <div class="whatsapp-tooltip">${tooltip}</div>
        <svg viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.787"/>
        </svg>
      </a>
    `;
  };

  const renderWelcomeForm = () => {
    if (!showWelcomeForm) return '';
    
    const tt = t[language];
    return `
      <div class="welcome-modal" id="welcome-modal">
        <div class="welcome-form">
          <h3>${tt.welcomeTitle}</h3>
          <p>${tt.welcomeSubtitle}</p>
          <form id="welcome-form">
            <div class="form-group">
              <label class="form-label" for="welcome-name">${tt.welcomeName}</label>
              <input 
                type="text" 
                id="welcome-name" 
                class="form-input" 
                placeholder="${tt.welcomeName}"
                value="${userInfo.name}"
                required
              />
            </div>
            <div class="form-group">
              <label class="form-label" for="welcome-phone">${tt.welcomePhone}</label>
              <input 
                type="tel" 
                id="welcome-phone" 
                class="form-input" 
                placeholder="+237 6XX XXX XXX"
                value="${userInfo.phone}"
                required
              />
            </div>
            <button type="submit" class="button primary">${tt.welcomeSubmit}</button>
          </form>
          <span class="skip-link" id="skip-welcome">${tt.welcomeSkip}</span>
        </div>
      </div>
    `;
  };

  const renderCartModal = () => {
    const tt = t[language];
    return `
      <div id="cart-backdrop" class="backdrop hidden"></div>
      <div id="cart-modal" class="modal hidden">
        <div class="modal-header">
          <div class="font-semibold">${tt.shoppingCart}</div>
        </div>
        <div class="modal-body space-y-4">
          ${
            totalItems() === 0
              ? `<div class="text-gray-600 text-sm">${tt.cartEmpty}</div>`
              : `<div class="text-sm text-gray-600">${totalItems()} ${tt.cartItems}</div>`
          }
          <div class="space-y-3">
            ${cart
              .map(
                (item) => `
              <div class="flex items-center justify-between p-3 border rounded-lg">
                <div class="flex-1">
                  <h4 class="font-medium text-sm">${item.title[language]}</h4>
                  <p class="text-sm text-gray-600">${currency(item.price)}</p>
                </div>
                <button class="button ghost text-red-600" data-remove-course="${item.id}">${tt.remove}</button>
              </div>`
              )
              .join('')}

            ${bundleCart
              .map(
                (item) => `
              <div class="flex items-center justify-between p-3 border-2 border-blue-200 rounded-lg bg-blue-50">
                <div class="flex-1">
                  <div class="flex items-center gap-2">
                    <span class="badge bg-blue-600 text-white text-xs">${tt.bundle}</span>
                    <h4 class="font-medium text-sm">${item.title[language]}</h4>
                  </div>
                  <p class="text-sm text-gray-600">${currency(item.bundlePrice)}</p>
                  <p class="text-xs text-green-600">${tt.save} ${currency(item.savings)}</p>
                </div>
                <button class="button ghost text-red-600" data-remove-bundle="${item.id}">${tt.remove}</button>
              </div>`
              )
              .join('')}
          </div>

          <div class="border-t pt-3 mt-2">
            <div class="flex items-center justify-between">
              <div class="font-semibold">${tt.total}</div>
              <div class="font-semibold">${currency(totalPrice())}</div>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-2 mt-2">
            <input id="cust-name" class="border rounded-md px-3 py-2" placeholder="${language === 'en' ? 'Name' : 'Nom'}" />
            <input id="cust-email" class="border rounded-md px-3 py-2" placeholder="Email" />
            <input id="cust-phone" class="border rounded-md px-3 py-2" placeholder="${language === 'en' ? 'Phone' : 'Téléphone'}" />
            <input id="cust-schedule" class="border rounded-md px-3 py-2" placeholder="${t[language].PreferredSchedule}" />
          </div>
        </div>
        <div class="modal-footer flex items-center justify-between">
          <button id="btn-close-cart" class="button">Close</button>
          <button id="btn-checkout" class="button primary" ${totalItems() === 0 ? 'disabled class="button opacity-60"' : ''}>${tt.proceedCheckout}</button>
        </div>
      </div>
    `;
  };

  const renderDetailModal = () => {
    const tt = t[language];
    const course = selectedTraining;
    const bundle = selectedBundle;
    if (!course && !bundle) {
      return `<div id="detail-backdrop" class="backdrop hidden"></div><div id="detail-modal" class="modal hidden"></div>`;
    }

    if (course) {
      return `
        <div id="detail-backdrop" class="backdrop"></div>
        <div id="detail-modal" class="modal">
          <div class="modal-header flex items-center justify-between">
            <div class="font-semibold">${tt.details}</div>
            <button id="btn-close-detail" class="button">✕</button>
          </div>
          <div class="modal-body">
            <h3 class="text-lg font-semibold">${course.title[language]}</h3>
            <p class="text-sm text-gray-600 mt-1">${course.description[language]}</p>
            <div class="mt-3">
              <div class="font-medium">${tt.whatYouLearn}</div>
              <ul class="list-disc ml-5 text-sm mt-1">
                ${(course.modules[language] || []).map((m) => `<li>${m}</li>`).join('')}
              </ul>
            </div>
            <div class="mt-3">
              <div class="font-medium">${tt.prerequisites}</div>
              <ul class="list-disc ml-5 text-sm mt-1">
                ${(course.prerequisites[language] || []).map((p) => `<li>${p}</li>`).join('')}
              </ul>
            </div>
          </div>
          <div class="modal-footer flex items-center justify-end">
            <button id="btn-detail-add" class="button primary">${tt.addToCart}</button>
          </div>
        </div>
      `;
    }

    // bundle detail
    return `
      <div id="detail-backdrop" class="backdrop"></div>
      <div id="detail-modal" class="modal">
        <div class="modal-header flex items-center justify-between">
          <div class="font-semibold">${tt.viewBundle}</div>
          <button id="btn-close-detail" class="button">✕</button>
        </div>
        <div class="modal-body">
          <h3 class="text-lg font-semibold">${bundle.title[language]}</h3>
          <p class="text-sm text-gray-600 mt-1">${bundle.description[language]}</p>
          <div class="mt-3">
            <div class="font-medium">${tt.includes} ${bundle.courseIds.length} ${tt.courses}</div>
            <ul class="list-disc ml-5 text-sm mt-1">
              ${bundle.courseIds
                .map((cid) => trainings.find((c) => c.id === cid))
                .filter(Boolean)
                .map((c) => `<li>${c.title[language]} - ${currency(c.price)}</li>`)
                .join('')}
            </ul>
          </div>
          <div class="mt-3 text-sm">
            <span class="line-through text-gray-500 mr-2">${currency(bundle.originalPrice)}</span>
            <span class="font-semibold">${currency(bundle.bundlePrice)}</span>
            <span class="text-green-700 ml-2">${tt.save} ${currency(bundle.savings)}</span>
          </div>
        </div>
        <div class="modal-footer flex items-center justify-end">
          <button id="btn-detail-add-bundle" class="button primary">${tt.addBundle}</button>
        </div>
      </div>
    `;
  };

  function render() {
    if (!root) return;
    root.innerHTML = `
      <div class="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        ${renderHeader()}
        ${renderHero()}
        ${renderBundlesSection()}
        ${renderCoursesSection()}
        ${renderFooter()}
        ${renderWhatsAppButton()}
        ${renderCartModal()}
        ${renderDetailModal()}
        ${renderWelcomeForm()}
      </div>
    `;

    // header events
    document.getElementById('btn-lang')?.addEventListener('click', toggleLang);
    document.getElementById('btn-cart')?.addEventListener('click', openCart);

    // card events
    // courses
    document.querySelectorAll('[data-view-course]')?.forEach((el) =>
      el.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-view-course');
        selectedTraining = trainings.find((c) => c.id === id) || null;
        selectedBundle = null;
        updateDetailModal();
      })
    );
    document.querySelectorAll('[data-add-course]')?.forEach((el) =>
      el.addEventListener('click', (e) => addCourse(e.currentTarget.getAttribute('data-add-course')))
    );

    // bundles
    document.querySelectorAll('[data-view-bundle]')?.forEach((el) =>
      el.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-view-bundle');
        selectedBundle = bundles.find((b) => b.id === id) || null;
        selectedTraining = null;
        updateDetailModal();
      })
    );
    document.querySelectorAll('[data-add-bundle]')?.forEach((el) =>
      el.addEventListener('click', (e) => addBundle(e.currentTarget.getAttribute('data-add-bundle')))
    );

    // cart modal events
    document.getElementById('btn-close-cart')?.addEventListener('click', closeCart);
    document.getElementById('btn-checkout')?.addEventListener('click', handleCheckout);
    document.getElementById('cart-backdrop')?.addEventListener('click', closeCart);

    document.querySelectorAll('[data-remove-course]')?.forEach((el) =>
      el.addEventListener('click', (e) => removeCourse(e.currentTarget.getAttribute('data-remove-course')))
    );
    document.querySelectorAll('[data-remove-bundle]')?.forEach((el) =>
      el.addEventListener('click', (e) => removeBundle(e.currentTarget.getAttribute('data-remove-bundle')))
    );

    // detail modal events
    document.getElementById('btn-close-detail')?.addEventListener('click', () => {
      selectedTraining = null;
      selectedBundle = null;
      updateDetailModal();
    });
    document.getElementById('detail-backdrop')?.addEventListener('click', () => {
      selectedTraining = null;
      selectedBundle = null;
      updateDetailModal();
    });
    document.getElementById('btn-detail-add')?.addEventListener('click', () => {
      if (selectedTraining) addCourse(selectedTraining.id);
      selectedTraining = null;
      updateDetailModal();
    });
    document.getElementById('btn-detail-add-bundle')?.addEventListener('click', () => {
      if (selectedBundle) addBundle(selectedBundle.id);
      selectedBundle = null;
      updateDetailModal();
    });
  }

  function openCart() {
    document.getElementById('cart-backdrop')?.classList.remove('hidden');
    document.getElementById('cart-modal')?.classList.remove('hidden');
  }
  function closeCart() {
    document.getElementById('cart-backdrop')?.classList.add('hidden');
    document.getElementById('cart-modal')?.classList.add('hidden');
  }

  function updateDetailModal() {
    // only re-render the modal area to preserve overall UI
    const modalWrap = document.getElementById('detail-modal')?.parentElement;
    const container = document.createElement('div');
    container.innerHTML = renderDetailModal();

    const newBackdrop = container.querySelector('#detail-backdrop');
    const newModal = container.querySelector('#detail-modal');

    const oldBackdrop = document.getElementById('detail-backdrop');
    const oldModal = document.getElementById('detail-modal');

    if (oldBackdrop) oldBackdrop.replaceWith(newBackdrop);
    else document.body.insertAdjacentElement('beforeend', newBackdrop);

    if (oldModal) oldModal.replaceWith(newModal);
    else document.body.insertAdjacentElement('beforeend', newModal);

    // re-bind modal events
    document.getElementById('btn-close-detail')?.addEventListener('click', () => {
      selectedTraining = null;
      selectedBundle = null;
      updateDetailModal();
    });
    document.getElementById('detail-backdrop')?.addEventListener('click', () => {
      selectedTraining = null;
      selectedBundle = null;
      updateDetailModal();
    });
    document.getElementById('btn-detail-add')?.addEventListener('click', () => {
      if (selectedTraining) addCourse(selectedTraining.id);
      selectedTraining = null;
      updateDetailModal();
    });
    document.getElementById('btn-detail-add-bundle')?.addEventListener('click', () => {
      if (selectedBundle) addBundle(selectedBundle.id);
      selectedBundle = null;
      updateDetailModal();
    });
    // welcome form events
    document.getElementById('welcome-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('welcome-name')?.value.trim();
      const phone = document.getElementById('welcome-phone')?.value.trim();
      
      if (name && phone) {
        // Show loading state
        const submitBtn = document.getElementById('welcome-form').querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        const tt = t[language];
        submitBtn.textContent = tt.welcomeSaving;
        submitBtn.disabled = true;

        userInfo.name = name;
        userInfo.phone = phone;
        
        // Save to Supabase
        const result = await saveUserToDatabase(userInfo);
        
        if (result.success) {
          // Store in localStorage for future visits
          localStorage.setItem('theNetUserInfo', JSON.stringify(userInfo));
          showWelcomeForm = false;
          render();
          
          // Track successful registration
          await trackUserInteraction('user_registered', { name, phone });
        } else {
          // Handle error - still allow user to continue but show warning
          console.warn('Failed to save to database, continuing with local storage');
          localStorage.setItem('theNetUserInfo', JSON.stringify(userInfo));
          showWelcomeForm = false;
          render();
        }
        
        // Reset button state
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }
    });

    document.getElementById('skip-welcome')?.addEventListener('click', () => {
      showWelcomeForm = false;
      render();
      
      // Mark as skipped in localStorage
      localStorage.setItem('theNetWelcomeSkipped', 'true');
    });
  }

  // -------------------- Initial Setup ------------------
  // Check if user has already provided info or skipped
  const savedUserInfo = localStorage.getItem('theNetUserInfo');
  const welcomeSkipped = localStorage.getItem('theNetWelcomeSkipped');
  
  if (savedUserInfo) {
    userInfo = JSON.parse(savedUserInfo);
    showWelcomeForm = false;
  } else if (welcomeSkipped) {
    showWelcomeForm = false;
  }

  // initial render
  render();
  console.log('Static app initialized');
  } catch (err) {
    console.error('App failed to start:', err);
    const root = document.getElementById('root');
    if (root) {
      root.innerHTML = '<div style="padding:16px;color:#b91c1c">Failed to load app. Open the console for details.</div>';
    }
  }
});
