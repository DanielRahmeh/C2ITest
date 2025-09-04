import { Translation } from './types';

export const translations: Record<'en' | 'fr', Translation> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      contact: "Contact",
      backToHome: "Back to Home"
    },
    hero: {
      welcome: "Welcome to",
      description: "We are committed to advancing digital technology in the industrial sector by providing innovative solutions that enhance productivity, optimize processes, and drive sustainable growth.",
      getStarted: "Get Started",
      learnMore: "Contact Us"
    },
    timeline: {
      title: "Historic",
      events: [
        {
          year: "2011",
          title: "Company founded",
          description: "The company was established with a strong focus on the automotive industry. From the very beginning, its mission has been to promote digital transformation within industrial environments."
        },
        {
          year: "2014",
          title: "Partnership with Siemens",
          description: "A key milestone in the company's growth, this partnership marked the beginning of collaboration using a wide range of Siemens tools and technologies, including TIA Portal and WinCC Unified."
        },
        {
          year: "2014",
          title: "International operations",
          description: "The company expanded its reach with on-site projects across Europe, including operations in the United Kingdom, Poland, and Slovakia—gaining valuable international experience."
        },
        {
          year: "2021",
          title: "Company's own premises",
          description: "A major step toward independence, the company moved into its own dedicated offices in Héricourt, located in the northern part of the Franche-Comté region of France."
        },
        {
          year: "2022",
          title: "Partnership with Microsoft",
          description: "Recognition of the company's technical expertise was solidified through a partnership with Microsoft. This collaboration involves the use of cutting-edge tools and technologies such as Visual Studio and C#."
        },
        {
          year: "2025",
          title: "Office improvements",
          description: "To foster better collaboration and accommodate growth, the company is relocating to more spacious and better-equipped facilities, creating an optimized work environment for its teams."
        }
      ]
    },
    carousel: {
      title: "Our Services",
      learnMore: "Learn More",
      slide1: {
        title: "Siemens PLC Decryption",
        description: "Advanced security solutions for Siemens PLC systems, providing professional decryption services and cybersecurity expertise.",
        image: "https://ds.static.rtbf.be/article/image/1920x1080/4/3/2/dd57b9b156f89c895cf8972edc9ca269-1615814295.jpg",
        features: [
          { icon: "Key", label: "Recovery", text: "Password recovery for protected PLC programs" },
          { icon: "Shield", label: "Security", text: "Security analysis and vulnerability assessment" },
          { icon: "Lock", label: "Protection", text: "Implementation of robust protection measures" },
          { icon: "CheckCircle", label: "Compliance", text: "Compliance with industrial security standards" }
        ]
      },
      slide2: {
        title: "HMI Development",
        description: "Create powerful and intuitive human-machine interfaces using WinCC Comfort/Advanced and WinCC Unified platforms.",
        image: "https://a.storyblok.com/f/40131/1200x627/2d343d4f8d/1_hmi_for_all_og.jpg",
        features: [
          { icon: "Palette", label: "Design", text: "Custom interface design and development" },
          { icon: "Activity", label: "Monitor", text: "Real-time monitoring and control systems" },
          { icon: "Smartphone", label: "Responsive", text: "Responsive and adaptive HMI solutions" },
          { icon: "Network", label: "Integration", text: "Integration with existing industrial systems" }
        ]
      },
      slide3: {
        title: "OPC UA Communication",
        description: "Seamless integration and management of industrial communication networks using the OPC UA protocol.",
        image: "https://assets.new.siemens.com/siemens/assets/api/uuid:c5a706df680bce54e80f84f89022295ee31d6b51/width:2048/quality:high/crop:0,008:0,2012012012012012:0,992:0,6756756756756757/Smart-machines-in-the-industrial-internet-of-Things-IIoT.jpg",
        features: [
          { icon: "Share2", label: "Connect", text: "Multi-vendor PLC communication setup" },
          { icon: "Zap", label: "Optimize", text: "Real-time data exchange optimization" },
          { icon: "Robot", label: "Robotics", text: "Industrial robot integration" },
          { icon: "Server", label: "Network", text: "Secure and reliable network configuration" }
        ]
      }
    },
    expertise: {
      title: "Expertise",
      cards: [
        {
          title: "Industrial IT",
          description: "We develop industrial standards that serve as a reference to ensure the quality and interoperability of systems. We implement production management systems, MES, and SCADA supervisory systems.",
          image: "https://www.eaii.fr/assets/images/informatique_industrielle.jpeg",
          icon: "Server",
          features: [
            { icon: "Server", title: "MES Systems", text: "Manufacturing Execution Systems for production management" },
            { icon: "Database", title: "SCADA", text: "Supervisory Control and Data Acquisition systems" },
            { icon: "Code", title: "Custom Solutions", text: "Tailored software solutions for industrial needs" },
            { icon: "Network", title: "Integration", text: "Seamless system integration and interoperability" }
          ]
        },
        {
          title: "Automation",
          description: "We design custom automated solutions by developing standards and programs that specifically meet our clients' needs.",
          image: "https://versa-info.com/wp-content/uploads/2024/10/header-versa-automatisme-72.jpg",
          icon: "Cog",
          features: [
            { icon: "Cog", title: "Custom Solutions", text: "Tailored automation solutions for specific industry needs" },
            { icon: "Settings", title: "Process Control", text: "Advanced process control and optimization" },
            { icon: "Cpu", title: "PLC Programming", text: "Expert PLC programming and implementation" },
            { icon: "Gauge", title: "Performance", text: "Optimization and monitoring of automated systems" }
          ]
        },
        {
          title: "Simulation",
          description: "We develop advanced simulation tools that provide the ability to create virtual models of production processes and internal communication systems.",
          image: "https://www.cad-schroer.fr/wp-content/uploads/2019/11/mise-en-oeuvre-facile-et-rapide-de-lusine-virtuelle-avec-m4-virtual-review.jpg",
          icon: "Laptop",
          features: [
            { icon: "Laptop", title: "Virtual Models", text: "Create detailed virtual models of production systems" },
            { icon: "Monitor", title: "Real-time Simulation", text: "Live simulation of production processes" },
            { icon: "Play", title: "Process Testing", text: "Test and validate processes before implementation" },
            { icon: "BarChart", title: "Performance Analysis", text: "Analyze and optimize system performance" }
          ]
        }
      ]
    },
    clients: {
      title: "Our Clients and Partners"
    },
    contact: {
      title: "Contact Us",
      firstName: "First Name",
      lastName: "Last Name",
      email: "Email",
      message: "Message",
      submit: "Send Message"
    },
    pages: {
      whyChoose: "Why Choose Our",
      service: "Service?",
      features: "Key Features",
      details: "Detailed Information",
      solutions: "Solutions",
      technology: "Technology"
    }
  },
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      services: "Services",
      contact: "Contact",
      backToHome: "Retour à l'accueil"
    },
    hero: {
      welcome: "Bienvenue chez",
      description: "Nous nous engageons à faire progresser la technologie numérique dans le secteur industriel en fournissant des solutions innovantes qui améliorent la productivité, optimisent les processus et favorisent une croissance durable.",
      getStarted: "Commencer",
      learnMore: "Contactez-nous"
    },
    timeline: {
      title: "Historique",
      events: [
        {
          year: "2011",
          title: "Création de l'entreprise",
          description: "L'entreprise a été créée avec un fort accent sur l'industrie automobile. Dès le début, sa mission a été de promouvoir la transformation numérique dans les environnements industriels."
        },
        {
          year: "2014",
          title: "Partenariat avec Siemens",
          description: "Une étape clé dans la croissance de l'entreprise, ce partenariat a marqué le début de la collaboration utilisant une large gamme d'outils et de technologies Siemens, notamment TIA Portal et WinCC Unified."
        },
        {
          year: "2014",
          title: "Opérations internationales",
          description: "L'entreprise a étendu sa portée avec des projets sur site à travers l'Europe, notamment des opérations au Royaume-Uni, en Pologne et en Slovaquie, acquérant une précieuse expérience internationale."
        },
        {
          year: "2021",
          title: "Locaux propres à l'entreprise",
          description: "Une étape majeure vers l'indépendance, l'entreprise s'est installée dans ses propres bureaux dédiés à Héricourt, situés dans la partie nord de la région Franche-Comté."
        },
        {
          year: "2022",
          title: "Partenariat avec Microsoft",
          description: "La reconnaissance de l'expertise technique de l'entreprise s'est concrétisée par un partenariat avec Microsoft. Cette collaboration implique l'utilisation d'outils et de technologies de pointe tels que Visual Studio et C#."
        },
        {
          year: "2025",
          title: "Améliorations des bureaux",
          description: "Pour favoriser une meilleure collaboration et accompagner la croissance, l'entreprise déménage dans des locaux plus spacieux et mieux équipés, créant un environnement de travail optimisé pour ses équipes."
        }
      ]
    },
    carousel: {
      title: "Nos Services",
      learnMore: "En savoir plus",
      slide1: {
        title: "Décryptage PLC Siemens",
        description: "Solutions de sécurité avancées pour les systèmes PLC Siemens, offrant des services de décryptage professionnels et une expertise en cybersécurité.",
        image: "https://ds.static.rtbf.be/article/image/1920x1080/4/3/2/dd57b9b156f89c895cf8972edc9ca269-1615814295.jpg",
        features: [
          { icon: "Key", label: "Récupération", text: "Récupération de mots de passe pour programmes PLC protégés" },
          { icon: "Shield", label: "Sécurité", text: "Analyse de sécurité et évaluation des vulnérabilités" },
          { icon: "Lock", label: "Protection", text: "Mise en place de mesures de protection robustes" },
          { icon: "CheckCircle", label: "Conformité", text: "Conformité aux normes de sécurité industrielle" }
        ]
      },
      slide2: {
        title: "Développement IHM",
        description: "Créez des interfaces homme-machine puissantes et intuitives utilisant les plateformes WinCC Comfort/Advanced et WinCC Unified.",
        image: "https://a.storyblok.com/f/40131/1200x627/2d343d4f8d/1_hmi_for_all_og.jpg",
        features: [
          { icon: "Palette", label: "Design", text: "Conception et développement d'interfaces personnalisées" },
          { icon: "Activity", label: "Moniteur", text: "Systèmes de surveillance et de contrôle en temps réel" },
          { icon: "Smartphone", label: "Responsive", text: "Solutions IHM réactives et adaptatives" },
          { icon: "Network", label: "Intégration", text: "Intégration avec les systèmes industriels existants" }
        ]
      },
      slide3: {
        title: "Communication OPC UA",
        description: "Intégration et gestion transparentes des réseaux de communication industriels utilisant le protocole OPC UA.",
        image: "https://assets.new.siemens.com/siemens/assets/api/uuid:c5a706df680bce54e80f84f89022295ee31d6b51/width:2048/quality:high/crop:0,008:0,2012012012012012:0,992:0,6756756756756757/Smart-machines-in-the-industrial-internet-of-Things-IIoT.jpg",
        features: [
          { icon: "Share2", label: "Connecter", text: "Configuration de communication PLC multi-vendeurs" },
          { icon: "Zap", label: "Optimiser", text: "Optimisation des échanges de données en temps réel" },
          { icon: "Robot", label: "Robotique", text: "Intégration de robots industriels" },
          { icon: "Server", label: "Réseau", text: "Configuration réseau sécurisée et fiable" }
        ]
      }
    },
    expertise: {
      title: "Expertise",
      cards: [
        {
          title: "IT Industriel",
          description: "Nous développons des standards industriels qui servent de référence pour assurer la qualité et l'interopérabilité des systèmes. Nous implémentons des systèmes de gestion de production, MES et des systèmes de supervision SCADA.",
          image: "https://www.eaii.fr/assets/images/informatique_industrielle.jpeg",
          icon: "Server",
          features: [
            { icon: "Server", title: "Systèmes MES", text: "Systèmes d'exécution de la fabrication pour la gestion de la production" },
            { icon: "Database", title: "SCADA", text: "Systèmes de contrôle et d'acquisition de données" },
            { icon: "Code", title: "Solutions personnalisées", text: "Solutions logicielles sur mesure pour les besoins industriels" },
            { icon: "Network", title: "Intégration", text: "Intégration et interopérabilité transparentes des systèmes" }
          ]
        },
        {
          title: "Automatisation",
          description: "Nous concevons des solutions automatisées sur mesure en développant des standards et des programmes qui répondent spécifiquement aux besoins de nos clients.",
          image: "https://versa-info.com/wp-content/uploads/2024/10/header-versa-automatisme-72.jpg",
          icon: "Cog",
          features: [
            { icon: "Cog", title: "Solutions sur mesure", text: "Solutions d'automatisation adaptées aux besoins spécifiques de l'industrie" },
            { icon: "Settings", title: "Contrôle des processus", text: "Contrôle et optimisation avancés des processus" },
            { icon: "Cpu", title: "Programmation PLC", text: "Programmation et implémentation expertes de PLC" },
            { icon: "Gauge", title: "Performance", text: "Optimisation et surveillance des systèmes automatisés" }
          ]
        },
        {
          title: "Simulation",
          description: "Nous développons des outils de simulation avancés qui permettent de créer des modèles virtuels des processus de production et des systèmes de communication interne.",
          image: "https://www.cad-schroer.fr/wp-content/uploads/2019/11/mise-en-oeuvre-facile-et-rapide-de-lusine-virtuelle-avec-m4-virtual-review.jpg",
          icon: "Laptop",
          features: [
            { icon: "Laptop", title: "Modèles virtuels", text: "Création de modèles virtuels détaillés des systèmes de production" },
            { icon: "Monitor", title: "Simulation en temps réel", text: "Simulation en direct des processus de production" },
            { icon: "Play", title: "Test des processus", text: "Test et validation des processus avant implémentation" },
            { icon: "BarChart", title: "Analyse des performances", text: "Analyse et optimisation des performances du système" }
          ]
        }
      ]
    },
    clients: {
      title: "Nos Clients et Partenaires"
    },
    contact: {
      title: "Contactez-nous",
      firstName: "Prénom",
      lastName: "Nom",
      email: "Email",
      message: "Message",
      submit: "Envoyer le message"
    },
    pages: {
      whyChoose: "Pourquoi choisir notre",
      service: "service ?",
      features: "Caractéristiques principales",
      details: "Informations détaillées",
      solutions: "Solutions",
      technology: "Technologie"
    }
  }
};