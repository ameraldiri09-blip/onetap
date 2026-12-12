/**
 * OneTap v4.0 App Catalogs
 * - Windows: 130 curated PC applications (Microsoft Winget)
 * - macOS:   108 curated Mac applications (Homebrew)
 */
window.ONETAP_CATALOGS = {
  windows: [
  {
    "id": "Google.Chrome",
    "name": "Google Chrome",
    "category": "browsers",
    "icon": "googlechrome",
    "domain": "google.com/chrome",
    "color": "#4285F4",
    "popular": true,
    "desc": {
      "ar": "متصفح ويب سريع وآمن من جوجل",
      "en": "Fast and secure web browser by Google",
      "fr": "Navigateur web rapide et sécurisé de Google",
      "tr": "Google'ın hızlı ve güvenli web tarayıcısı",
      "es": "Navegador web rápido y seguro de Google"
    }
  },
  {
    "id": "Brave.Brave",
    "name": "Brave Browser",
    "category": "browsers",
    "icon": "brave",
    "domain": "brave.com",
    "color": "#FB542B",
    "popular": true,
    "desc": {
      "ar": "متصفح خاص يحجب الإعلانات والمتتبعات تلقائياً",
      "en": "Privacy-first browser with built-in ad blocker",
      "fr": "Navigateur privé avec bloqueur de pub intégré",
      "tr": "Dahili reklam engelleyicili gizlilik odaklı tarayıcı",
      "es": "Navegador privado con bloqueador de anuncios"
    }
  },
  {
    "id": "Opera.Opera",
    "name": "Opera",
    "category": "browsers",
    "icon": "opera",
    "domain": "opera.com",
    "color": "#FF1B2D",
    "popular": true,
    "desc": {
      "ar": "متصفح أنيق مع VPN مجاني وشريط جانبي ذكي",
      "en": "Sleek browser with free VPN and smart sidebar",
      "fr": "Navigateur élégant avec VPN gratuit intégré",
      "tr": "Ücretsiz VPN ve akıllı kenar çubuklu tarayıcı",
      "es": "Navegador elegante con VPN gratuita integrada"
    }
  },
  {
    "id": "Opera.OperaGX",
    "name": "Opera GX",
    "category": "browsers",
    "icon": "operagx",
    "domain": "opera.com/gx",
    "color": "#FA1E4E",
    "popular": true,
    "desc": {
      "ar": "متصفح مخصص للألعاب مع تحكم بالرام والمعالج",
      "en": "Gaming browser with RAM and CPU limiters",
      "fr": "Navigateur gaming avec limiteur RAM et CPU",
      "tr": "RAM ve CPU sınırlayıcılı oyuncu tarayıcısı",
      "es": "Navegador gamer con limitador de RAM y CPU"
    }
  },
  {
    "id": "Mozilla.Firefox",
    "name": "Mozilla Firefox",
    "category": "browsers",
    "icon": "firefox",
    "domain": "mozilla.org",
    "color": "#FF7139",
    "popular": true,
    "desc": {
      "ar": "متصفح مفتوح المصدر يركز على الخصوصية والسرعة",
      "en": "Open-source browser focused on privacy and speed",
      "fr": "Navigateur open-source axé sur la vie privée",
      "tr": "Gizlilik ve hıza odaklı açık kaynak tarayıcı",
      "es": "Navegador de código abierto centrado en privacidad"
    }
  },
  {
    "id": "Vivaldi.Vivaldi",
    "name": "Vivaldi",
    "category": "browsers",
    "icon": "vivaldi",
    "domain": "vivaldi.com",
    "color": "#EF3939",
    "desc": {
      "ar": "متصفح قابل للتخصيص بالكامل للمستخدمين المحترفين",
      "en": "Highly customizable browser for power users",
      "fr": "Navigateur ultra-personnalisable pour pros",
      "tr": "İleri düzey kullanıcılar için özelleştirilebilir tarayıcı",
      "es": "Navegador altamente personalizable para expertos"
    }
  },
  {
    "id": "TorProject.TorBrowser",
    "name": "Tor Browser",
    "category": "browsers",
    "icon": "torbrowser",
    "domain": "torproject.org",
    "color": "#7D4698",
    "desc": {
      "ar": "تصفح مشفر ومجهول الهوية عبر شبكة تور",
      "en": "Encrypted and anonymous browsing via Tor network",
      "fr": "Navigation chiffrée et anonyme via Tor",
      "tr": "Tor ağı üzerinden şifreli ve anonim gezinme",
      "es": "Navegación cifrada y anónima mediante red Tor"
    }
  },
  {
    "id": "LibreWolf.LibreWolf",
    "name": "LibreWolf",
    "category": "browsers",
    "icon": "librewolf",
    "domain": "librewolf.net",
    "color": "#00ACFF",
    "desc": {
      "ar": "نسخة من فايرفوكس معززة بأقصى درجات الخصوصية",
      "en": "Privacy-hardened fork of Firefox without telemetry",
      "fr": "Fork de Firefox renforcé pour la confidentialité",
      "tr": "Telemetrisiz, gizlilik odaklı Firefox sürümü",
      "es": "Versión de Firefox enfocada en máxima privacidad"
    }
  },
  {
    "id": "Waterfox.Waterfox",
    "name": "Waterfox",
    "category": "browsers",
    "icon": "waterfox",
    "domain": "waterfox.net",
    "color": "#00AEF0",
    "desc": {
      "ar": "متصفح خفيف وسريع مبني على نواة فايرفوكس",
      "en": "Lightweight, fast privacy-oriented browser",
      "fr": "Navigateur léger et rapide basé sur Gecko",
      "tr": "Hızlı ve hafif gizlilik dostu tarayıcı",
      "es": "Navegador ligero y rápido orientado a privacidad"
    }
  },
  {
    "id": "Zen-Team.Zen-Browser",
    "name": "Zen Browser",
    "category": "browsers",
    "icon": "zenbrowser",
    "domain": "zen-browser.app",
    "color": "#F76F53",
    "desc": {
      "ar": "متصفح عصري بتصميم هادئ وتبويبات جانبية",
      "en": "Modern calm browser with vertical workspaces",
      "fr": "Navigateur moderne avec onglets verticaux",
      "tr": "Dikey sekmeli modern ve sade tarayıcı",
      "es": "Navegador moderno con pestañas verticales"
    }
  },
  {
    "id": "Valve.Steam",
    "name": "Steam",
    "category": "gaming",
    "icon": "steam",
    "domain": "store.steampowered.com",
    "color": "#1B2838",
    "popular": true,
    "desc": {
      "ar": "أكبر منصة عالمية لشراء وتشغيل ألعاب الكمبيوتر",
      "en": "World's largest PC gaming store and platform",
      "fr": "La plus grande plateforme de jeux PC",
      "tr": "Dünyanın en büyük PC oyun mağazası ve platformu",
      "es": "La mayor plataforma y tienda de juegos para PC"
    }
  },
  {
    "id": "EpicGames.EpicGamesLauncher",
    "name": "Epic Games Launcher",
    "category": "gaming",
    "icon": "epicgames",
    "domain": "epicgames.com",
    "color": "#313131",
    "popular": true,
    "desc": {
      "ar": "منصة ألعاب إيبك مع ألعاب مجانية أسبوعياً",
      "en": "Epic Games store with weekly free PC games",
      "fr": "Boutique Epic Games avec jeux gratuits chaque semaine",
      "tr": "Haftalık ücretsiz oyunlarıyla Epic Games mağazası",
      "es": "Tienda Epic Games con juegos gratis semanales"
    }
  },
  {
    "id": "Discord.Discord",
    "name": "Discord",
    "category": "gaming",
    "icon": "discord",
    "domain": "discord.com",
    "color": "#5865F2",
    "popular": true,
    "desc": {
      "ar": "محادثة صوتية ونصية ومجتمعات للاعبين",
      "en": "Voice, video, and text chat for gamers",
      "fr": "Chat vocal, vidéo et texte pour joueurs",
      "tr": "Oyuncular için sesli, görüntülü ve yazılı sohbet",
      "es": "Chat de voz, video y texto para jugadores"
    }
  },
  {
    "id": "ElectronicArts.EADesktop",
    "name": "EA App",
    "category": "gaming",
    "icon": "ea",
    "domain": "ea.com",
    "color": "#FF4747",
    "desc": {
      "ar": "منصة ألعاب EA مثل FC و Battlefield و Apex",
      "en": "Official launcher for EA Sports FC, Apex & more",
      "fr": "Lanceur officiel pour EA Sports FC et Apex",
      "tr": "EA Sports FC, Apex ve Battlefield başlatıcısı",
      "es": "Lanzador oficial de EA Sports FC, Apex y más"
    }
  },
  {
    "id": "Ubisoft.Connect",
    "name": "Ubisoft Connect",
    "category": "gaming",
    "icon": "ubisoft",
    "domain": "ubisoft.com",
    "color": "#0070FF",
    "desc": {
      "ar": "منصة ألعاب يوبيسوفت مثل Assassin's Creed و Far Cry",
      "en": "Ubisoft game launcher and cloud save ecosystem",
      "fr": "Lanceur de jeux Ubisoft et sauvegardes cloud",
      "tr": "Ubisoft oyun başlatıcısı ve bulut kayıt sistemi",
      "es": "Lanzador de juegos de Ubisoft y guardado en la nube"
    }
  },
  {
    "id": "Blizzard.BattleNet",
    "name": "Battle.net",
    "category": "gaming",
    "icon": "battledotnet",
    "domain": "battle.net",
    "color": "#00AEFF",
    "desc": {
      "ar": "منصة ألعاب Blizzard و Call of Duty و Overwatch",
      "en": "Launcher for Call of Duty, Overwatch & Diablo",
      "fr": "Lanceur pour Call of Duty, Overwatch et Diablo",
      "tr": "Call of Duty, Overwatch ve Diablo başlatıcısı",
      "es": "Lanzador para Call of Duty, Overwatch y Diablo"
    }
  },
  {
    "id": "GOG.Galaxy",
    "name": "GOG Galaxy",
    "category": "gaming",
    "icon": "gogdotcom",
    "domain": "gog.com",
    "color": "#86328A",
    "desc": {
      "ar": "مكتبة موحدة لجميع ألعابك بدون حماية DRM",
      "en": "Unified game library and DRM-free PC store",
      "fr": "Bibliothèque unifiée et jeux sans DRM",
      "tr": "DRM'siz oyun mağazası ve birleşik kütüphane",
      "es": "Biblioteca unificada y tienda de juegos sin DRM"
    }
  },
  {
    "id": "Nvidia.NvidiaApp",
    "name": "NVIDIA App",
    "category": "gaming",
    "icon": "nvidia",
    "domain": "nvidia.com",
    "color": "#76B900",
    "popular": true,
    "desc": {
      "ar": "تحديث تعريفات كروت RTX وتحسين أداء الألعاب",
      "en": "Update RTX drivers and optimize game settings",
      "fr": "Pilotes RTX et optimisation des jeux NVIDIA",
      "tr": "RTX sürücü güncelleme ve oyun optimizasyonu",
      "es": "Actualiza drivers RTX y optimiza tus juegos"
    }
  },
  {
    "id": "Guru3D.Afterburner",
    "name": "MSI Afterburner",
    "category": "gaming",
    "icon": "msi",
    "domain": "msi.com",
    "color": "#FF0000",
    "popular": true,
    "desc": {
      "ar": "مراقبة الفريمات والحرارة وكسر سرعة كرت الشاشة",
      "en": "FPS overlay, GPU monitoring and overclocking",
      "fr": "Overlay FPS, suivi GPU et overclocking",
      "tr": "FPS göstergesi, GPU izleme ve hız aşırtma",
      "es": "Monitor de FPS, temperaturas y overclock GPU"
    }
  },
  {
    "id": "Playnite.Playnite",
    "name": "Playnite",
    "category": "gaming",
    "icon": "playnite",
    "domain": "playnite.link",
    "color": "#E64A19",
    "desc": {
      "ar": "منظم ألعاب مفتوح المصدر يجمع كل المنصات والمحاكيات",
      "en": "Open-source game library manager for all launchers",
      "fr": "Gestionnaire open-source de bibliothèques de jeux",
      "tr": "Tüm platformları birleştiren açık kaynak oyun yöneticisi",
      "es": "Gestor de biblioteca de juegos de código abierto"
    }
  },
  {
    "id": "HeroicGamesLauncher.HeroicGamesLauncher",
    "name": "Heroic Launcher",
    "category": "gaming",
    "icon": "heroicgameslauncher",
    "domain": "heroicgameslauncher.com",
    "color": "#00B4D8",
    "desc": {
      "ar": "مشغل خفيف ومفتوح المصدر لألعاب Epic و GOG و Amazon",
      "en": "Fast open-source launcher for Epic, GOG & Amazon",
      "fr": "Lanceur léger pour Epic, GOG et Amazon Games",
      "tr": "Epic, GOG ve Amazon için hızlı açık kaynak başlatıcı",
      "es": "Lanzador ligero para Epic, GOG y Amazon Games"
    }
  },
  {
    "id": "PrismLauncher.PrismLauncher",
    "name": "Prism Launcher",
    "category": "gaming",
    "icon": "prismlauncher",
    "domain": "prismlauncher.org",
    "color": "#5CA043",
    "desc": {
      "ar": "مشغل احترافي لإدارة نسخ ومودات ماينكرافت",
      "en": "Custom Minecraft launcher with modpack management",
      "fr": "Lanceur Minecraft avancé avec gestion de mods",
      "tr": "Mod paketi yönetimli gelişmiş Minecraft başlatıcısı",
      "es": "Lanzador avanzado de Minecraft con gestión de mods"
    }
  },
  {
    "id": "Microsoft.VisualStudioCode",
    "name": "VS Code",
    "category": "dev",
    "icon": "visualstudiocode",
    "domain": "code.visualstudio.com",
    "color": "#007ACC",
    "popular": true,
    "desc": {
      "ar": "أشهر محرر أكواد برمجية خفيف ومتكامل",
      "en": "Popular lightweight and extensible code editor",
      "fr": "Éditeur de code léger et ultra-extensible",
      "tr": "Popüler, hafif ve eklenti destekli kod editörü",
      "es": "Editor de código ligero y altamente extensible"
    }
  },
  {
    "id": "Git.Git",
    "name": "Git",
    "category": "dev",
    "icon": "git",
    "domain": "git-scm.com",
    "color": "#F05032",
    "popular": true,
    "desc": {
      "ar": "نظام إدارة النسخ الموزع للمبرمجين والمشاريع",
      "en": "Distributed version control system for developers",
      "fr": "Système de contrôle de version distribué",
      "tr": "Geliştiriciler için dağıtık sürüm kontrol sistemi",
      "es": "Sistema de control de versiones distribuido"
    }
  },
  {
    "id": "Python.Python.3.13",
    "name": "Python 3.13",
    "category": "dev",
    "icon": "python",
    "domain": "python.org",
    "color": "#3776AB",
    "popular": true,
    "desc": {
      "ar": "لغة البرمجة الرائدة للذكاء الاصطناعي وتطوير الأنظمة",
      "en": "Leading programming language for AI and scripting",
      "fr": "Langage leader pour l'IA et le développement",
      "tr": "Yapay zeka ve yazılım için lider programlama dili",
      "es": "Lenguaje líder para IA, automatización y web"
    }
  },
  {
    "id": "OpenJS.NodeJS.LTS",
    "name": "Node.js LTS",
    "category": "dev",
    "icon": "nodedotjs",
    "domain": "nodejs.org",
    "color": "#5FA04E",
    "popular": true,
    "desc": {
      "ar": "بيئة تشغيل جافاسكريبت لبناء تطبيقات الويب",
      "en": "JavaScript runtime for modern web development",
      "fr": "Environnement d'exécution JavaScript côté serveur",
      "tr": "Modern web geliştirme için JavaScript çalışma zamanı",
      "es": "Entorno de ejecución JavaScript para desarrollo web"
    }
  },
  {
    "id": "GitHub.GitHubDesktop",
    "name": "GitHub Desktop",
    "category": "dev",
    "icon": "github",
    "domain": "desktop.github.com",
    "color": "#24292F",
    "desc": {
      "ar": "واجهة رسومية سهلة لإدارة مستودعات GitHub",
      "en": "Simple visual interface for GitHub repositories",
      "fr": "Interface graphique simple pour vos dépôts GitHub",
      "tr": "GitHub depoları için kolay görsel arayüz",
      "es": "Interfaz visual sencilla para repositorios GitHub"
    }
  },
  {
    "id": "Anysphere.Cursor",
    "name": "Cursor AI",
    "category": "dev",
    "icon": "cursor",
    "domain": "cursor.com",
    "color": "#111827",
    "popular": true,
    "desc": {
      "ar": "محرر أكواد ذكي مدعوم بالذكاء الاصطناعي",
      "en": "AI-powered code editor built for speed",
      "fr": "Éditeur de code propulsé par l'IA",
      "tr": "Yapay zeka destekli modern kod editörü",
      "es": "Editor de código impulsado por inteligencia artificial"
    }
  },
  {
    "id": "Google.AndroidStudio",
    "name": "Android Studio",
    "category": "dev",
    "icon": "androidstudio",
    "domain": "developer.android.com",
    "color": "#3DDC84",
    "desc": {
      "ar": "البيئة الرسمية لتطوير تطبيقات أندرويد و Flutter",
      "en": "Official IDE for Android, Kotlin & Flutter apps",
      "fr": "IDE officiel pour applications Android et Flutter",
      "tr": "Android, Kotlin ve Flutter için resmi geliştirme ortamı",
      "es": "IDE oficial para crear apps Android y Flutter"
    }
  },
  {
    "id": "JetBrains.Toolbox",
    "name": "JetBrains Toolbox",
    "category": "dev",
    "icon": "jetbrains",
    "domain": "jetbrains.com",
    "color": "#000000",
    "desc": {
      "ar": "إدارة جميع بيئات تطوير JetBrains مثل PyCharm و IntelliJ",
      "en": "Manage all JetBrains IDEs like PyCharm & IntelliJ",
      "fr": "Gérez tous les IDE JetBrains (PyCharm, IntelliJ)",
      "tr": "PyCharm ve IntelliJ gibi tüm JetBrains araçlarını yönetin",
      "es": "Gestiona todos los IDE de JetBrains fácilmente"
    }
  },
  {
    "id": "Docker.DockerDesktop",
    "name": "Docker Desktop",
    "category": "dev",
    "icon": "docker",
    "domain": "docker.com",
    "color": "#2496ED",
    "desc": {
      "ar": "تشغيل وإدارة الحاويات البرمجية بسهولة",
      "en": "Build, run, and manage software containers",
      "fr": "Créez et gérez vos conteneurs logiciels",
      "tr": "Yazılım konteynerlerini kolayca oluşturun ve yönetin",
      "es": "Crea, ejecuta y gestiona contenedores de software"
    }
  },
  {
    "id": "Postman.Postman",
    "name": "Postman",
    "category": "dev",
    "icon": "postman",
    "domain": "postman.com",
    "color": "#FF6C37",
    "desc": {
      "ar": "أداة احترافية لاختبار وتطوير واجهات API",
      "en": "API platform for testing and building endpoints",
      "fr": "Plateforme de test et développement d'API",
      "tr": "API test etme ve geliştirme platformu",
      "es": "Plataforma para probar y desarrollar APIs"
    }
  },
  {
    "id": "Microsoft.WindowsTerminal",
    "name": "Windows Terminal",
    "category": "dev",
    "icon": "windowsterminal",
    "domain": "microsoft.com",
    "color": "#4D4D4D",
    "desc": {
      "ar": "طرفية حديثة وسريعة بتبويبات متعددة لويندوز",
      "en": "Modern tabbed terminal for PowerShell and CMD",
      "fr": "Terminal moderne à onglets pour Windows",
      "tr": "PowerShell ve CMD için modern sekmeli terminal",
      "es": "Terminal moderno con pestañas para PowerShell"
    }
  },
  {
    "id": "Microsoft.PowerShell",
    "name": "PowerShell 7",
    "category": "dev",
    "icon": "powershell",
    "domain": "microsoft.com",
    "color": "#5391FE",
    "desc": {
      "ar": "الإصدار الأحدث والأسرع من PowerShell لأتمتة النظام",
      "en": "Latest cross-platform PowerShell automation shell",
      "fr": "Dernière version moderne de PowerShell",
      "tr": "Sistem otomasyonu için en yeni PowerShell sürümü",
      "es": "Última versión de PowerShell para automatización"
    }
  },
  {
    "id": "Notepad++.Notepad++",
    "name": "Notepad++",
    "category": "dev",
    "icon": "notepadplusplus",
    "domain": "notepad-plus-plus.org",
    "color": "#90E59A",
    "popular": true,
    "desc": {
      "ar": "محرر نصوص وأكواد خفيف وسريع جداً لويندوز",
      "en": "Fast, lightweight text and source code editor",
      "fr": "Éditeur de texte et code source ultra-rapide",
      "tr": "Hızlı ve hafif metin ve kaynak kodu düzenleyici",
      "es": "Editor de texto y código fuente ultraligero"
    }
  },
  {
    "id": "SublimeHQ.SublimeText.4",
    "name": "Sublime Text 4",
    "category": "dev",
    "icon": "sublimetext",
    "domain": "sublimetext.com",
    "color": "#FF9800",
    "desc": {
      "ar": "محرر أكواد فائق السرعة بتصميم أنيق وبسيط",
      "en": "Blazing-fast text editor with sleek interface",
      "fr": "Éditeur de code ultra-rapide au design soigné",
      "tr": "Şık arayüzlü ışık hızında kod düzenleyici",
      "es": "Editor de texto ultrarrápido y elegante"
    }
  },
  {
    "id": "Microsoft.VisualStudio.2022.Community",
    "name": "Visual Studio 2022",
    "category": "dev",
    "icon": "visualstudio",
    "domain": "visualstudio.microsoft.com",
    "color": "#5C2D91",
    "desc": {
      "ar": "بيئة تطوير متكاملة لـ C++ و C# و .NET",
      "en": "Full IDE for C++, C#, .NET and game engines",
      "fr": "IDE complet pour C++, C#, .NET et jeux",
      "tr": "C++, C#, .NET ve oyun motorları için tam IDE",
      "es": "IDE completo para C++, C#, .NET y videojuegos"
    }
  },
  {
    "id": "DBeaver.DBeaver.Community",
    "name": "DBeaver",
    "category": "dev",
    "icon": "dbeaver",
    "domain": "dbeaver.io",
    "color": "#382923",
    "desc": {
      "ar": "أداة شاملة لإدارة قواعد البيانات SQL و NoSQL",
      "en": "Universal database tool for SQL & NoSQL",
      "fr": "Outil universel de gestion de bases de données",
      "tr": "SQL ve NoSQL için evrensel veritabanı yöneticisi",
      "es": "Herramienta universal para bases de datos SQL"
    }
  },
  {
    "id": "VideoLAN.VLC",
    "name": "VLC Media Player",
    "category": "media",
    "icon": "vlcmediaplayer",
    "domain": "videolan.org",
    "color": "#FF8800",
    "popular": true,
    "desc": {
      "ar": "مشغل وسائط مجاني يدعم تشغيل جميع الصيغ",
      "en": "Free media player that plays almost any format",
      "fr": "Lecteur multimédia gratuit lisant tous les formats",
      "tr": "Neredeyse her formatı açan ücretsiz medya oynatıcı",
      "es": "Reproductor gratuito compatible con todos los formatos"
    }
  },
  {
    "id": "OBSProject.OBSStudio",
    "name": "OBS Studio",
    "category": "media",
    "icon": "obsstudio",
    "domain": "obsproject.com",
    "color": "#302E31",
    "popular": true,
    "desc": {
      "ar": "تصوير الشاشة والبث المباشر بجودة احترافية",
      "en": "Pro screen recording and live streaming studio",
      "fr": "Enregistrement d'écran et streaming professionnel",
      "tr": "Profesyonel ekran kaydı ve canlı yayın stüdyosu",
      "es": "Grabación de pantalla y streaming profesional"
    }
  },
  {
    "id": "Spotify.Spotify",
    "name": "Spotify",
    "category": "media",
    "icon": "spotify",
    "domain": "spotify.com",
    "color": "#1DB954",
    "popular": true,
    "desc": {
      "ar": "استمع لملايين المقاطع الصوتية والبودكاست",
      "en": "Stream millions of songs and podcasts",
      "fr": "Écoutez des millions de titres et podcasts",
      "tr": "Milyonlarca şarkı ve podcast dinleyin",
      "es": "Escucha millones de canciones y podcasts"
    }
  },
  {
    "id": "Daum.PotPlayer",
    "name": "PotPlayer",
    "category": "media",
    "icon": "potplayer",
    "domain": "potplayer.daum.net",
    "color": "#F59E0B",
    "desc": {
      "ar": "مشغل فيديو فائق السلاسة يدعم 4K و HDR",
      "en": "Ultra-smooth video player with 4K & HDR support",
      "fr": "Lecteur vidéo fluide avec support 4K et HDR",
      "tr": "4K ve HDR destekli akıcı video oynatıcı",
      "es": "Reproductor fluido con soporte 4K y HDR"
    }
  },
  {
    "id": "Audacity.Audacity",
    "name": "Audacity",
    "category": "media",
    "icon": "audacity",
    "domain": "audacityteam.org",
    "color": "#0000CC",
    "desc": {
      "ar": "تسجيل وتعديل الصوتيات وتنقية الميكروفون مجاناً",
      "en": "Free open-source audio recorder and editor",
      "fr": "Enregistreur et éditeur audio libre gratuit",
      "tr": "Ücretsiz açık kaynak ses kaydedici ve düzenleyici",
      "es": "Grabador y editor de audio gratuito y libre"
    }
  },
  {
    "id": "HandBrake.HandBrake",
    "name": "HandBrake",
    "category": "media",
    "icon": "handbrake",
    "domain": "handbrake.fr",
    "color": "#E67E22",
    "desc": {
      "ar": "ضغط وتحويل صيغ الفيديو مع الحفاظ على الجودة",
      "en": "Open-source video transcoder and compressor",
      "fr": "Convertisseur et compresseur vidéo open-source",
      "tr": "Açık kaynak video dönüştürücü ve sıkıştırıcı",
      "es": "Conversor y compresor de video de código abierto"
    }
  },
  {
    "id": "CodecGuide.K-LiteCodecPack.Standard",
    "name": "K-Lite Codec Pack",
    "category": "media",
    "icon": "mediaplayer",
    "domain": "codecguide.com",
    "color": "#0284C7",
    "desc": {
      "ar": "حزمة الكوديك الشاملة لتشغيل جميع ملفات الفيديو",
      "en": "Essential audio & video codecs with MPC-HC",
      "fr": "Pack complet de codecs audio et vidéo",
      "tr": "MPC-HC ile temel ses ve video kodek paketi",
      "es": "Paquete esencial de códecs de audio y video"
    }
  },
  {
    "id": "AIMP.AIMP",
    "name": "AIMP",
    "category": "media",
    "icon": "aimp",
    "domain": "aimp.ru",
    "color": "#F39C12",
    "desc": {
      "ar": "مشغل صوتيات خفيف ونقي مع معادل صوت متقدم",
      "en": "Lightweight audio player with crystal-clear EQ",
      "fr": "Lecteur audio léger avec égaliseur avancé",
      "tr": "Gelişmiş ekolayzerli hafif ses oynatıcı",
      "es": "Reproductor de audio ligero con ecualizador"
    }
  },
  {
    "id": "Stremio.Stremio",
    "name": "Stremio",
    "category": "media",
    "icon": "stremio",
    "domain": "stremio.com",
    "color": "#7B5BF5",
    "desc": {
      "ar": "منظم وسائط حديث للأفلام والمسلسلات والوثائقيات",
      "en": "Modern media center for movies & series",
      "fr": "Centre multimédia moderne pour films et séries",
      "tr": "Film ve diziler için modern medya merkezi",
      "es": "Centro multimedia moderno para películas y series"
    }
  },
  {
    "id": "Plex.Plex",
    "name": "Plex Desktop",
    "category": "media",
    "icon": "plex",
    "domain": "plex.tv",
    "color": "#EBAF00",
    "desc": {
      "ar": "بث مكتبتك الخاصة من الأفلام والمسلسلات",
      "en": "Stream your personal media library anywhere",
      "fr": "Diffusez votre bibliothèque multimédia partout",
      "tr": "Kişisel medya arşivinizi her yerden izleyin",
      "es": "Transmite tu biblioteca multimedia personal"
    }
  },
  {
    "id": "BlenderFoundation.Blender",
    "name": "Blender",
    "category": "creative",
    "icon": "blender",
    "domain": "blender.org",
    "color": "#E87D0D",
    "popular": true,
    "desc": {
      "ar": "أقوى برنامج مجاني للتصميم ثلاثي الأبعاد والأنيميشن",
      "en": "Free 3D modeling, animation & rendering suite",
      "fr": "Suite 3D libre pour modélisation et animation",
      "tr": "Ücretsiz 3D modelleme ve animasyon yazılımı",
      "es": "Suite gratuita de modelado 3D y animación"
    }
  },
  {
    "id": "ByteDance.CapCut",
    "name": "CapCut",
    "category": "creative",
    "icon": "capcut",
    "domain": "capcut.com",
    "color": "#000000",
    "popular": true,
    "desc": {
      "ar": "مونتاج فيديو سريع وسهل لصناع المحتوى والريلز",
      "en": "Fast, creator-friendly video editor for desktop",
      "fr": "Montage vidéo rapide pour créateurs de contenu",
      "tr": "İçerik üreticileri için hızlı video düzenleyici",
      "es": "Editor de video rápido para creadores de contenido"
    }
  },
  {
    "id": "GIMP.GIMP",
    "name": "GIMP",
    "category": "creative",
    "icon": "gimp",
    "domain": "gimp.org",
    "color": "#5C5543",
    "desc": {
      "ar": "برنامج مجاني متقدم لتعديل الصور بديل الفوتوشوب",
      "en": "Free open-source raster image editor",
      "fr": "Éditeur d'images libre et puissant",
      "tr": "Ücretsiz açık kaynak gelişmiş fotoğraf düzenleyici",
      "es": "Editor de imágenes avanzado y gratuito"
    }
  },
  {
    "id": "Inkscape.Inkscape",
    "name": "Inkscape",
    "category": "creative",
    "icon": "inkscape",
    "domain": "inkscape.org",
    "color": "#000000",
    "desc": {
      "ar": "تصميم الشعارات والرسوم المتجهة SVG مجاناً",
      "en": "Professional vector graphics and SVG editor",
      "fr": "Éditeur vectoriel professionnel gratuit",
      "tr": "Profesyonel vektör grafik ve SVG editörü",
      "es": "Editor profesional de gráficos vectoriales SVG"
    }
  },
  {
    "id": "KDE.Krita",
    "name": "Krita",
    "category": "creative",
    "icon": "krita",
    "domain": "krita.org",
    "color": "#3BABFF",
    "desc": {
      "ar": "أداة رسم رقمي احترافية للفنانين والرسامين",
      "en": "Pro open-source digital painting studio",
      "fr": "Studio de peinture numérique open-source",
      "tr": "Açık kaynak profesyonel dijital çizim stüdyosu",
      "es": "Estudio profesional de pintura digital gratuito"
    }
  },
  {
    "id": "Figma.Figma",
    "name": "Figma",
    "category": "creative",
    "icon": "figma",
    "domain": "figma.com",
    "color": "#F24E1E",
    "popular": true,
    "desc": {
      "ar": "تصميم واجهات المستخدم UI/UX بشكل تعاوني",
      "en": "Collaborative UI/UX design & prototyping app",
      "fr": "Design d'interfaces UI/UX collaboratif",
      "tr": "İş birlikçi UI/UX tasarım ve prototipleme aracı",
      "es": "Diseño colaborativo de interfaces UI/UX"
    }
  },
  {
    "id": "Canva.Canva",
    "name": "Canva",
    "category": "creative",
    "icon": "canva",
    "domain": "canva.com",
    "color": "#00C4CC",
    "desc": {
      "ar": "تصميم منشورات وشعارات وعروض تقديمية بسهولة",
      "en": "Easy graphic design for posts, logos & slides",
      "fr": "Design graphique facile pour réseaux et logos",
      "tr": "Gönderi, logo ve sunumlar için kolay tasarım",
      "es": "Diseño gráfico fácil para redes, logos y slides"
    }
  },
  {
    "id": "KDE.Kdenlive",
    "name": "Kdenlive",
    "category": "creative",
    "icon": "kdenlive",
    "domain": "kdenlive.org",
    "color": "#527EB2",
    "desc": {
      "ar": "محرر فيديو مفتوح المصدر متعدد المسارات",
      "en": "Free multi-track open-source video editor",
      "fr": "Éditeur vidéo multipiste libre et complet",
      "tr": "Ücretsiz çok kanallı açık kaynak video editörü",
      "es": "Editor de video multipista gratuito y libre"
    }
  },
  {
    "id": "Meltytech.Shotcut",
    "name": "Shotcut",
    "category": "creative",
    "icon": "shotcut",
    "domain": "shotcut.org",
    "color": "#115C77",
    "desc": {
      "ar": "برنامج مونتاج فيديو خفيف ومجاني بدقة 4K",
      "en": "Lightweight free 4K video editor",
      "fr": "Monteur vidéo 4K gratuit et léger",
      "tr": "Hafif ve ücretsiz 4K video düzenleyici",
      "es": "Editor de video 4K ligero y gratuito"
    }
  },
  {
    "id": "dotPDN.PaintDotNet",
    "name": "Paint.NET",
    "category": "creative",
    "icon": "paintdotnet",
    "domain": "getpaint.net",
    "color": "#1D4ED8",
    "desc": {
      "ar": "محرر صور سريع وبسيط مع دعم الطبقات",
      "en": "Fast, intuitive photo editor with layer support",
      "fr": "Éditeur photo rapide avec gestion des calques",
      "tr": "Katman destekli hızlı ve kolay fotoğraf editörü",
      "es": "Editor de fotos rápido e intuitivo con capas"
    }
  },
  {
    "id": "ShareX.ShareX",
    "name": "ShareX",
    "category": "creative",
    "icon": "sharex",
    "domain": "getsharex.com",
    "color": "#1F2937",
    "desc": {
      "ar": "أقوى أداة لالتقاط الشاشة وتسجيل GIF ومشاركتها",
      "en": "Ultimate screenshot, GIF recorder & capture tool",
      "fr": "Outil ultime de capture d'écran et GIF",
      "tr": "Gelişmiş ekran görüntüsü ve GIF kaydetme aracı",
      "es": "Herramienta definitiva de capturas y GIFs"
    }
  },
  {
    "id": "Telegram.TelegramDesktop",
    "name": "Telegram",
    "category": "communication",
    "icon": "telegram",
    "domain": "desktop.telegram.org",
    "color": "#26A5E4",
    "popular": true,
    "desc": {
      "ar": "مراسلة سحابية فائقة السرعة ومشاركة ملفات كبيرة",
      "en": "Ultra-fast cloud messaging and large file sharing",
      "fr": "Messagerie cloud rapide et partage de gros fichiers",
      "tr": "Hızlı bulut mesajlaşma ve büyük dosya paylaşımı",
      "es": "Mensajería en la nube rápida y envío de archivos"
    }
  },
  {
    "id": "9NKSQGP7F2NH",
    "name": "WhatsApp",
    "category": "communication",
    "source": "msstore",
    "icon": "whatsapp",
    "domain": "whatsapp.com",
    "color": "#25D366",
    "popular": true,
    "desc": {
      "ar": "تطبيق واتساب الرسمي للكمبيوتر للمحادثات والمكالمات",
      "en": "Official WhatsApp desktop for chats and calls",
      "fr": "Application officielle WhatsApp pour PC",
      "tr": "Sohbet ve aramalar için resmi WhatsApp uygulaması",
      "es": "App oficial de WhatsApp para chats y llamadas"
    }
  },
  {
    "id": "Zoom.Zoom",
    "name": "Zoom Workplace",
    "category": "communication",
    "icon": "zoom",
    "domain": "zoom.us",
    "color": "#0B5CFF",
    "desc": {
      "ar": "اجتماعات فيديو ومحاضرات أونلاين بجودة عالية",
      "en": "HD video meetings, classes, and webinars",
      "fr": "Visioconférences HD et cours en ligne",
      "tr": "HD görüntülü toplantılar ve çevrimiçi dersler",
      "es": "Videollamadas HD, clases y reuniones online"
    }
  },
  {
    "id": "Microsoft.Teams",
    "name": "Microsoft Teams",
    "category": "communication",
    "icon": "microsoftteams",
    "domain": "teams.microsoft.com",
    "color": "#6264A7",
    "desc": {
      "ar": "تواصل فرق العمل والاجتماعات الجامعية والمهنية",
      "en": "Team chat, meetings, and collaboration hub",
      "fr": "Chat d'équipe, réunions et collaboration",
      "tr": "Ekip sohbeti, toplantılar ve iş birliği merkezi",
      "es": "Chat de equipo, reuniones y colaboración"
    }
  },
  {
    "id": "SlackTechnologies.Slack",
    "name": "Slack",
    "category": "communication",
    "icon": "slack",
    "domain": "slack.com",
    "color": "#4A154B",
    "desc": {
      "ar": "مساحة عمل منظمة للتواصل بين المبرمجين والشركات",
      "en": "Organized workspace messaging for teams",
      "fr": "Messagerie organisée pour équipes et entreprises",
      "tr": "Ekipler ve şirketler için düzenli iletişim alanı",
      "es": "Mensajería organizada para equipos de trabajo"
    }
  },
  {
    "id": "Rakuten.Viber",
    "name": "Viber",
    "category": "communication",
    "icon": "viber",
    "domain": "viber.com",
    "color": "#7360F2",
    "desc": {
      "ar": "مكالمات ومحادثات مجانية ومشفرة",
      "en": "Free encrypted calls and instant messaging",
      "fr": "Appels et messages gratuits et chiffrés",
      "tr": "Ücretsiz ve şifreli aramalar ve mesajlaşma",
      "es": "Llamadas y mensajes gratuitos y cifrados"
    }
  },
  {
    "id": "OpenWhisperSystems.Signal",
    "name": "Signal",
    "category": "communication",
    "icon": "signal",
    "domain": "signal.org",
    "color": "#3A76F0",
    "desc": {
      "ar": "تطبيق مراسلة مشفر بأعلى معايير الخصوصية",
      "en": "End-to-end encrypted private messaging app",
      "fr": "Messagerie privée à chiffrement de bout en bout",
      "tr": "Uçtan uca şifreli gizli mesajlaşma uygulaması",
      "es": "Mensajería privada con cifrado de extremo a extremo"
    }
  },
  {
    "id": "Mozilla.Thunderbird",
    "name": "Thunderbird",
    "category": "communication",
    "icon": "thunderbird",
    "domain": "thunderbird.net",
    "color": "#0A84FF",
    "desc": {
      "ar": "برنامج مجاني لإدارة جميع حسابات البريد الإلكتروني",
      "en": "Free open-source desktop email & calendar client",
      "fr": "Client mail et calendrier libre et gratuit",
      "tr": "Ücretsiz açık kaynak e-posta ve takvim istemcisi",
      "es": "Cliente gratuito de correo y calendario"
    }
  },
  {
    "id": "Element.Element",
    "name": "Element",
    "category": "communication",
    "icon": "element",
    "domain": "element.io",
    "color": "#0DBD8B",
    "desc": {
      "ar": "محادثات لا مركزية ومشفرة عبر بروتوكول Matrix",
      "en": "Decentralized secure chat built on Matrix",
      "fr": "Chat sécurisé décentralisé basé sur Matrix",
      "tr": "Matrix tabanlı merkeziyetsiz güvenli sohbet",
      "es": "Chat seguro y descentralizado sobre Matrix"
    }
  },
  {
    "id": "7zip.7zip",
    "name": "7-Zip",
    "category": "utilities",
    "icon": "7zip",
    "domain": "7-zip.org",
    "color": "#1E293B",
    "popular": true,
    "desc": {
      "ar": "أفضل برنامج مجاني لفك وضغط الملفات بسرعة عالية",
      "en": "Fast, free file archiver with high compression",
      "fr": "Archiveur gratuit à taux de compression élevé",
      "tr": "Yüksek sıkıştırmalı ücretsiz arşiv yöneticisi",
      "es": "Compresor gratuito de archivos de alta eficiencia"
    }
  },
  {
    "id": "RARLab.WinRAR",
    "name": "WinRAR",
    "category": "utilities",
    "icon": "winrar",
    "domain": "win-rar.com",
    "color": "#7C3AED",
    "popular": true,
    "desc": {
      "ar": "البرنامج الأشهر لإدارة ملفات RAR و ZIP",
      "en": "Classic archive manager for RAR & ZIP files",
      "fr": "Gestionnaire classique d'archives RAR et ZIP",
      "tr": "RAR ve ZIP dosyaları için klasik arşiv programı",
      "es": "Gestor clásico de archivos RAR y ZIP"
    }
  },
  {
    "id": "voidtools.Everything",
    "name": "Everything Search",
    "category": "utilities",
    "icon": "search",
    "domain": "voidtools.com",
    "color": "#F59E0B",
    "popular": true,
    "desc": {
      "ar": "بحث فوري عن أي ملف على جهازك بأجزاء من الثانية",
      "en": "Instant file search across your entire PC",
      "fr": "Recherche instantanée de fichiers sur tout le PC",
      "tr": "Tüm bilgisayarınızda anında dosya arama",
      "es": "Búsqueda instantánea de archivos en todo tu PC"
    }
  },
  {
    "id": "Microsoft.PowerToys",
    "name": "PowerToys",
    "category": "utilities",
    "icon": "microsoft",
    "domain": "learn.microsoft.com",
    "color": "#0078D4",
    "popular": true,
    "desc": {
      "ar": "مجموعة أدوات رسمية خارقة لزيادة إنتاجية ويندوز",
      "en": "Official Windows power-user utilities suite",
      "fr": "Suite d'outils avancés officielle pour Windows",
      "tr": "Windows için resmi gelişmiş araç seti",
      "es": "Suite oficial de utilidades avanzadas para Windows"
    }
  },
  {
    "id": "Rufus.Rufus",
    "name": "Rufus",
    "category": "utilities",
    "icon": "usb",
    "domain": "rufus.ie",
    "color": "#2563EB",
    "popular": true,
    "desc": {
      "ar": "حرق نسخ ويندوز ولينكس على الفلاشة USB بسهولة",
      "en": "Create bootable Windows & Linux USB drives",
      "fr": "Créez des clés USB bootables Windows et Linux",
      "tr": "Önyüklenebilir Windows ve Linux USB belleği oluşturun",
      "es": "Crea memorias USB booteables de Windows y Linux"
    }
  },
  {
    "id": "Tonec.InternetDownloadManager",
    "name": "IDM",
    "category": "utilities",
    "icon": "download",
    "domain": "internetdownloadmanager.com",
    "color": "#16A34A",
    "popular": true,
    "desc": {
      "ar": "مسرّع التحميل الأشهر لتنزيل الملفات والفيديوهات",
      "en": "Popular high-speed download accelerator",
      "fr": "Accélérateur de téléchargement haute vitesse",
      "tr": "Popüler yüksek hızlı dosya indirme yöneticisi",
      "es": "Popular acelerador y gestor de descargas"
    }
  },
  {
    "id": "SoftDeluxe.FreeDownloadManager",
    "name": "Free Download Manager",
    "category": "utilities",
    "icon": "fdm",
    "domain": "freedownloadmanager.org",
    "color": "#0EA5E9",
    "desc": {
      "ar": "مدير تحميل مجاني وسريع يدعم التورنت والروابط",
      "en": "Free modern download & torrent manager",
      "fr": "Gestionnaire gratuit de téléchargements et torrents",
      "tr": "Ücretsiz modern indirme ve torrent yöneticisi",
      "es": "Gestor gratuito de descargas y torrents"
    }
  },
  {
    "id": "qBittorrent.qBittorrent",
    "name": "qBittorrent",
    "category": "utilities",
    "icon": "qbittorrent",
    "domain": "qbittorrent.org",
    "color": "#2F67BA",
    "popular": true,
    "desc": {
      "ar": "برنامج تورنت مفتوح المصدر وخالٍ تماماً من الإعلانات",
      "en": "Clean, ad-free open-source torrent client",
      "fr": "Client BitTorrent libre et sans aucune publicité",
      "tr": "Reklamsız ve açık kaynak torrent istemcisi",
      "es": "Cliente torrent de código abierto sin anuncios"
    }
  },
  {
    "id": "LocalSend.LocalSend",
    "name": "LocalSend",
    "category": "utilities",
    "icon": "localsend",
    "domain": "localsend.org",
    "color": "#009688",
    "popular": true,
    "desc": {
      "ar": "نقل الملفات بسرعة بين الهاتف والكمبيوتر عبر Wi-Fi",
      "en": "Share files locally between phone & PC over Wi-Fi",
      "fr": "Partagez des fichiers en Wi-Fi entre PC et mobile",
      "tr": "Wi-Fi üzerinden telefon ve PC arası hızlı dosya aktarımı",
      "es": "Transfiere archivos entre móvil y PC por Wi-Fi"
    }
  },
  {
    "id": "CPUID.CPU-Z",
    "name": "CPU-Z",
    "category": "utilities",
    "icon": "cpuz",
    "domain": "cpuid.com",
    "color": "#6D28D9",
    "desc": {
      "ar": "عرض التفاصيل الدقيقة للمعالج والرام واللوحة الأم",
      "en": "Detailed hardware info for CPU, RAM & motherboard",
      "fr": "Infos détaillées sur CPU, RAM et carte mère",
      "tr": "İşlemci, RAM ve anakart için detaylı donanım bilgisi",
      "es": "Información detallada de CPU, RAM y placa base"
    }
  },
  {
    "id": "TechPowerUp.GPU-Z",
    "name": "GPU-Z",
    "category": "utilities",
    "icon": "gpuz",
    "domain": "techpowerup.com",
    "color": "#DC2626",
    "desc": {
      "ar": "مراقبة ومعلومات شاملة عن كرت الشاشة وحرارته",
      "en": "Lightweight graphics card info & sensor monitor",
      "fr": "Informations et capteurs de votre carte graphique",
      "tr": "Ekran kartı özellikleri ve sıcaklık sensör takibi",
      "es": "Información y sensores en tiempo real de tu GPU"
    }
  },
  {
    "id": "REALiX.HWiNFO",
    "name": "HWiNFO",
    "category": "utilities",
    "icon": "hwinfo",
    "domain": "hwinfo.com",
    "color": "#0284C7",
    "desc": {
      "ar": "فحص شامل لحرارة وفولتية جميع قطع الهاردوير",
      "en": "Comprehensive hardware diagnostics & telemetry",
      "fr": "Diagnostic matériel complet et capteurs temps réel",
      "tr": "Kapsamlı donanım analizi ve sensör izleme",
      "es": "Diagnóstico completo de hardware y temperaturas"
    }
  },
  {
    "id": "CrystalDewWorld.CrystalDiskInfo",
    "name": "CrystalDiskInfo",
    "category": "utilities",
    "icon": "crystaldisk",
    "domain": "crystalmark.info",
    "color": "#06B6D4",
    "desc": {
      "ar": "فحص صحة وسلامة أقراص SSD و HDD وحرارتها",
      "en": "Check SSD & HDD health, S.M.A.R.T. & temperature",
      "fr": "Vérifiez la santé et température de vos SSD/HDD",
      "tr": "SSD ve HDD sağlığını ve sıcaklığını kontrol edin",
      "es": "Comprueba la salud y temperatura de tus SSD/HDD"
    }
  },
  {
    "id": "AntibodySoftware.WizTree",
    "name": "WizTree",
    "category": "utilities",
    "icon": "wiztree",
    "domain": "diskanalyzer.com",
    "color": "#10B981",
    "desc": {
      "ar": "أسرع محلل لمساحة القرص لمعرفة ما يستهلك التخزين",
      "en": "Fastest disk space analyzer to find large files",
      "fr": "Analyseur d'espace disque ultra-rapide",
      "tr": "Disk alanını en hızlı analiz eden uygulama",
      "es": "El analizador de espacio en disco más rápido"
    }
  },
  {
    "id": "RevoUninstaller.RevoUninstaller",
    "name": "Revo Uninstaller",
    "category": "utilities",
    "icon": "revo",
    "domain": "revouninstaller.com",
    "color": "#2563EB",
    "desc": {
      "ar": "حذف البرامج من جذورها وتنظيف بقايا الريجستري",
      "en": "Deeply uninstall apps and clean leftover files",
      "fr": "Désinstallation profonde et nettoyage des restes",
      "tr": "Uygulamaları kalıntısız ve kökten kaldırın",
      "es": "Desinstala programas por completo sin residuos"
    }
  },
  {
    "id": "BleachBit.BleachBit",
    "name": "BleachBit",
    "category": "utilities",
    "icon": "bleachbit",
    "domain": "bleachbit.org",
    "color": "#EF4444",
    "desc": {
      "ar": "تنظيف الملفات المؤقتة وحماية الخصوصية مجاناً",
      "en": "Open-source disk cleaner and privacy tool",
      "fr": "Nettoyeur système libre pour libérer de l'espace",
      "tr": "Açık kaynak sistem temizleyici ve gizlilik aracı",
      "es": "Limpiador de sistema y privacidad de código abierto"
    }
  },
  {
    "id": "AutoHotkey.AutoHotkey",
    "name": "AutoHotkey",
    "category": "utilities",
    "icon": "autohotkey",
    "domain": "autohotkey.com",
    "color": "#334155",
    "desc": {
      "ar": "إنشاء اختصارات لوحة مفاتيح وأتمتة المهام المتكررة",
      "en": "Powerful keyboard shortcuts & Windows automation",
      "fr": "Raccourcis clavier puissants et automatisation",
      "tr": "Klavye kısayolları ve Windows görev otomasyonu",
      "es": "Atajos de teclado potentes y automatización"
    }
  },
  {
    "id": "TheDocumentFoundation.LibreOffice",
    "name": "LibreOffice",
    "category": "productivity",
    "icon": "libreoffice",
    "domain": "libreoffice.org",
    "color": "#18A303",
    "popular": true,
    "desc": {
      "ar": "حزمة مكتبية مجانية كاملة بديلة لمايكروسوفت أوفيس",
      "en": "Free full-featured office suite (Writer, Calc, Slides)",
      "fr": "Suite bureautique libre et complète",
      "tr": "Ücretsiz tam kapsamlı ofis paketi",
      "es": "Suite ofimática completa y gratuita"
    }
  },
  {
    "id": "ONLYOFFICE.DesktopEditors",
    "name": "ONLYOFFICE",
    "category": "productivity",
    "icon": "onlyoffice",
    "domain": "onlyoffice.com",
    "color": "#FF6F3D",
    "desc": {
      "ar": "محرر مستندات متوافق تماماً مع ملفات Word و Excel",
      "en": "Modern office editors with high DOCX/XLSX fidelity",
      "fr": "Éditeurs modernes compatibles Word, Excel et PPT",
      "tr": "Word ve Excel ile tam uyumlu modern ofis editörü",
      "es": "Editores modernos muy compatibles con Office"
    }
  },
  {
    "id": "Adobe.Acrobat.Reader.64-bit",
    "name": "Adobe Acrobat Reader",
    "category": "productivity",
    "icon": "adobeacrobatreader",
    "domain": "adobe.com",
    "color": "#EC1C24",
    "popular": true,
    "desc": {
      "ar": "القارئ الرسمي لملفات PDF مع التوقيع والملاحظات",
      "en": "Industry-standard PDF viewer and annotator",
      "fr": "Lecteur PDF standard avec annotations et signature",
      "tr": "Standart PDF görüntüleyici ve not ekleme aracı",
      "es": "Lector estándar de archivos PDF y anotaciones"
    }
  },
  {
    "id": "SumatraPDF.SumatraPDF",
    "name": "SumatraPDF",
    "category": "productivity",
    "icon": "sumatrapdf",
    "domain": "sumatrapdfreader.org",
    "color": "#EAB308",
    "desc": {
      "ar": "قارئ PDF وكتب إلكترونية خفيف يفتح بلمح البصر",
      "en": "Ultra-light, instant PDF and eBook reader",
      "fr": "Lecteur PDF et eBook ultra-léger et instantané",
      "tr": "Anında açılan ultra hafif PDF ve e-kitap okuyucu",
      "es": "Lector de PDF y libros electrónicos ultraligero"
    }
  },
  {
    "id": "Notion.Notion",
    "name": "Notion",
    "category": "productivity",
    "icon": "notion",
    "domain": "notion.so",
    "color": "#000000",
    "popular": true,
    "desc": {
      "ar": "مساحة متكاملة للملاحظات والمهام والمشاريع الدراسية",
      "en": "All-in-one workspace for notes, tasks & docs",
      "fr": "Espace tout-en-un pour notes, tâches et projets",
      "tr": "Notlar, görevler ve projeler için hepsi bir arada alan",
      "es": "Espacio todo en uno para notas, tareas y proyectos"
    }
  },
  {
    "id": "Obsidian.Obsidian",
    "name": "Obsidian",
    "category": "productivity",
    "icon": "obsidian",
    "domain": "obsidian.md",
    "color": "#7C3AED",
    "desc": {
      "ar": "تدوين ملاحظات Markdown مرتبطة تعمل بدون إنترنت",
      "en": "Offline-first Markdown knowledge base & notes",
      "fr": "Base de connaissances Markdown hors-ligne",
      "tr": "Çevrimdışı çalışan Markdown not ve bilgi ağı",
      "es": "Base de conocimiento Markdown sin conexión"
    }
  },
  {
    "id": "AnyDesk.AnyDesk",
    "name": "AnyDesk",
    "category": "productivity",
    "icon": "anydesk",
    "domain": "anydesk.com",
    "color": "#EF443B",
    "popular": true,
    "desc": {
      "ar": "تحكم سريع وآمن بالأجهزة عن بُعد بملف خفيف",
      "en": "Fast and reliable remote desktop access",
      "fr": "Accès bureau à distance rapide et fiable",
      "tr": "Hızlı ve güvenilir uzak masaüstü bağlantısı",
      "es": "Acceso de escritorio remoto rápido y fiable"
    }
  },
  {
    "id": "RustDesk.RustDesk",
    "name": "RustDesk",
    "category": "productivity",
    "icon": "rustdesk",
    "domain": "rustdesk.com",
    "color": "#024EFF",
    "desc": {
      "ar": "بديل مجاني ومفتوح المصدر للتحكم عن بعد مثل AnyDesk",
      "en": "Open-source remote desktop alternative to AnyDesk",
      "fr": "Bureau à distance open-source alternatif à AnyDesk",
      "tr": "AnyDesk'e açık kaynaklı uzak masaüstü alternatifi",
      "es": "Escritorio remoto libre alternativo a AnyDesk"
    }
  },
  {
    "id": "TeamViewer.TeamViewer",
    "name": "TeamViewer",
    "category": "productivity",
    "icon": "teamviewer",
    "domain": "teamviewer.com",
    "color": "#0E8EE9",
    "desc": {
      "ar": "الدعم الفني والوصول عن بُعد لأجهزة الكمبيوتر",
      "en": "Remote control and technical support software",
      "fr": "Contrôle à distance et support technique",
      "tr": "Uzaktan kontrol ve teknik destek yazılımı",
      "es": "Control remoto y soporte técnico multiplataforma"
    }
  },
  {
    "id": "Google.GoogleDrive",
    "name": "Google Drive",
    "category": "productivity",
    "icon": "googledrive",
    "domain": "drive.google.com",
    "color": "#4285F4",
    "desc": {
      "ar": "مزامنة ملفاتك السحابية مباشرة على جهاز الكمبيوتر",
      "en": "Sync and stream your cloud files on Windows",
      "fr": "Synchronisez vos fichiers cloud sur Windows",
      "tr": "Bulut dosyalarınızı Windows ile senkronize edin",
      "es": "Sincroniza tus archivos de la nube en Windows"
    }
  },
  {
    "id": "Cloudflare.Warp",
    "name": "Cloudflare WARP",
    "category": "security",
    "icon": "cloudflare",
    "domain": "one.one.one.one",
    "color": "#F38020",
    "popular": true,
    "desc": {
      "ar": "تسريع وتشفير اتصالك بالإنترنت عبر DNS 1.1.1.1",
      "en": "Fast, private internet tunnel powered by 1.1.1.1",
      "fr": "Connexion rapide et chiffrée via 1.1.1.1",
      "tr": "1.1.1.1 destekli hızlı ve gizli internet tüneli",
      "es": "Conexión rápida y cifrada impulsada por 1.1.1.1"
    }
  },
  {
    "id": "Proton.ProtonVPN",
    "name": "Proton VPN",
    "category": "security",
    "icon": "protonvpn",
    "domain": "protonvpn.com",
    "color": "#6D4AFF",
    "popular": true,
    "desc": {
      "ar": "خدمة VPN سويسرية موثوقة مع خطة مجانية غير محدودة",
      "en": "Trusted Swiss VPN with unlimited free tier",
      "fr": "VPN suisse fiable avec offre gratuite illimitée",
      "tr": "Sınırsız ücretsiz planlı güvenilir İsviçre VPN'i",
      "es": "VPN suiza confiable con plan gratuito ilimitado"
    }
  },
  {
    "id": "Bitwarden.Bitwarden",
    "name": "Bitwarden",
    "category": "security",
    "icon": "bitwarden",
    "domain": "bitwarden.com",
    "color": "#175DDC",
    "desc": {
      "ar": "مدير كلمات مرور مفتوح المصدر ومشفر بالكامل",
      "en": "Secure open-source password manager",
      "fr": "Gestionnaire de mots de passe libre et sûr",
      "tr": "Güvenli açık kaynak parola yöneticisi",
      "es": "Gestor de contraseñas seguro de código abierto"
    }
  },
  {
    "id": "KeePassXCTeam.KeePassXC",
    "name": "KeePassXC",
    "category": "security",
    "icon": "keepassxc",
    "domain": "keepassxc.org",
    "color": "#6CAC4D",
    "desc": {
      "ar": "خزنة كلمات مرور محلية مشفرة تعمل بدون إنترنت",
      "en": "Offline encrypted local password vault",
      "fr": "Coffre-fort local chiffré pour mots de passe",
      "tr": "Çevrimdışı şifreli yerel parola kasası",
      "es": "Bóveda local cifrada de contraseñas sin red"
    }
  },
  {
    "id": "Malwarebytes.Malwarebytes",
    "name": "Malwarebytes",
    "category": "security",
    "icon": "malwarebytes",
    "domain": "malwarebytes.com",
    "color": "#0E48D0",
    "desc": {
      "ar": "فحص وإزالة البرمجيات الخبيثة والفيروسات بدقة",
      "en": "Powerful anti-malware scanner & threat removal",
      "fr": "Antimalware puissant contre virus et menaces",
      "tr": "Güçlü zararlı yazılım tarayıcı ve temizleyici",
      "es": "Potente escáner antimalware y protección"
    }
  },
  {
    "id": "Tailscale.Tailscale",
    "name": "Tailscale",
    "category": "security",
    "icon": "tailscale",
    "domain": "tailscale.com",
    "color": "#242424",
    "desc": {
      "ar": "ربط أجهزتك بشبكة خاصة مشفرة بضغطة زر",
      "en": "Zero-config private mesh VPN for your devices",
      "fr": "Réseau privé maillé VPN sans configuration",
      "tr": "Cihazlarınız için sıfır ayarlı özel VPN ağı",
      "es": "Red VPN privada en malla sin configuración"
    }
  },
  {
    "id": "WireGuard.WireGuard",
    "name": "WireGuard",
    "category": "security",
    "icon": "wireguard",
    "domain": "wireguard.com",
    "color": "#88171A",
    "desc": {
      "ar": "عميل VPN حديث فائق السرعة وخفيف على النظام",
      "en": "Ultra-fast, modern lightweight VPN tunnel",
      "fr": "Tunnel VPN moderne, léger et ultra-rapide",
      "tr": "Ultra hızlı, modern ve hafif VPN protokolü",
      "es": "Túnel VPN moderno, ligero y ultrarrápido"
    }
  },
  {
    "id": "MullvadVPN.MullvadVPN",
    "name": "Mullvad VPN",
    "category": "security",
    "icon": "mullvad",
    "domain": "mullvad.net",
    "color": "#294D73",
    "desc": {
      "ar": "VPN يركز على الخصوصية القصوى بدون حساب إيميل",
      "en": "Privacy-focused VPN with zero personal tracking",
      "fr": "VPN axé sur l'anonymat total sans e-mail",
      "tr": "E-posta gerektirmeyen üst düzey gizlilik VPN'i",
      "es": "VPN enfocada en privacidad total sin registro"
    }
  },
  {
    "id": "Microsoft.VCRedist.2015+.x64",
    "name": "Visual C++ 2015–2022 (x64)",
    "category": "runtimes",
    "icon": "cplusplus",
    "domain": "microsoft.com",
    "color": "#00599C",
    "popular": true,
    "desc": {
      "ar": "مكتبات أساسية ضرورية لتشغيل الألعاب والبرامج 64-bit",
      "en": "Essential 64-bit C++ runtime for PC games & apps",
      "fr": "Bibliothèques C++ 64-bit requises pour jeux",
      "tr": "64-bit PC oyunları ve uygulamaları için temel paket",
      "es": "Librerías C++ 64-bit esenciales para juegos y apps"
    }
  },
  {
    "id": "Microsoft.VCRedist.2015+.x86",
    "name": "Visual C++ 2015–2022 (x86)",
    "category": "runtimes",
    "icon": "cplusplus",
    "domain": "microsoft.com",
    "color": "#0284C7",
    "desc": {
      "ar": "مكتبات أساسية لتشغيل البرامج والألعاب 32-bit",
      "en": "Essential 32-bit C++ runtime for legacy games",
      "fr": "Bibliothèques C++ 32-bit pour jeux classiques",
      "tr": "32-bit oyunlar ve uygulamalar için temel paket",
      "es": "Librerías C++ 32-bit para programas y juegos"
    }
  },
  {
    "id": "Microsoft.DotNet.DesktopRuntime.8",
    "name": ".NET Desktop Runtime 8",
    "category": "runtimes",
    "icon": "dotnet",
    "domain": "dotnet.microsoft.com",
    "color": "#512BD4",
    "popular": true,
    "desc": {
      "ar": "بيئة التشغيل المطلوبة لتشغيل تطبيقات ويندوز الحديثة",
      "en": "Required runtime for modern .NET 8 Windows apps",
      "fr": "Runtime requis pour les apps Windows .NET 8",
      "tr": "Modern .NET 8 Windows uygulamaları için gerekli",
      "es": "Entorno necesario para apps modernas de .NET 8"
    }
  },
  {
    "id": "Microsoft.DotNet.DesktopRuntime.9",
    "name": ".NET Desktop Runtime 9",
    "category": "runtimes",
    "icon": "dotnet",
    "domain": "dotnet.microsoft.com",
    "color": "#6D28D9",
    "desc": {
      "ar": "أحدث إصدار من بيئة تشغيل تطبيقات .NET لويندوز",
      "en": "Latest .NET 9 desktop runtime for Windows",
      "fr": "Dernier runtime de bureau .NET 9 pour Windows",
      "tr": "Windows için en yeni .NET 9 masaüstü ortamı",
      "es": "Último entorno de escritorio .NET 9 para Windows"
    }
  },
  {
    "id": "EclipseAdoptium.Temurin.21.JRE",
    "name": "Java 21 (Temurin JRE)",
    "category": "runtimes",
    "icon": "openjdk",
    "domain": "adoptium.net",
    "color": "#EA2D2E",
    "desc": {
      "ar": "بيئة جافا مفتوحة المصدر لتشغيل ماينكرافت وتطبيقات Java",
      "en": "Open-source Java 21 runtime for apps & Minecraft",
      "fr": "Environnement Java 21 libre pour apps et Minecraft",
      "tr": "Uygulamalar ve Minecraft için açık kaynak Java 21",
      "es": "Entorno Java 21 libre para apps y Minecraft"
    }
  },
  {
    "id": "Microsoft.DirectX",
    "name": "DirectX Runtime",
    "category": "runtimes",
    "icon": "directx",
    "domain": "microsoft.com",
    "color": "#107C10",
    "popular": true,
    "desc": {
      "ar": "مكتبات الرسوميات والصوتيات الأساسية لألعاب ويندوز",
      "en": "Core graphics & audio libraries for PC gaming",
      "fr": "Bibliothèques graphiques essentielles pour jeux PC",
      "tr": "PC oyunları için temel grafik ve ses kütüphaneleri",
      "es": "Librerías gráficas esenciales para juegos en PC"
    }
  },
  {
    "id": "TheBrowserCompany.Arc",
    "name": "Arc Browser",
    "category": "browsers",
    "icon": "arc",
    "domain": "arc.net",
    "color": "#4F46E5",
    "popular": true,
    "desc": {
      "ar": "متصفح حديث بتنظيم مساحات عمل وتبويبات جانبية ذكية",
      "en": "Modern workspace browser with clean vertical tabs",
      "fr": "Navigateur moderne avec espaces de travail fluides",
      "tr": "Çalışma alanlı ve dikey sekmeli modern tarayıcı",
      "es": "Navegador moderno con espacios de trabajo y pestañas"
    }
  },
  {
    "id": "RiotGames.Valorant.EU",
    "name": "Riot Client",
    "category": "gaming",
    "icon": "riotgames",
    "domain": "riotgames.com",
    "color": "#D32936",
    "desc": {
      "ar": "منصة ألعاب رايوت مثل Valorant و League of Legends",
      "en": "Official launcher for Valorant & League of Legends",
      "fr": "Lanceur officiel de Valorant et League of Legends",
      "tr": "Valorant ve League of Legends resmi başlatıcısı",
      "es": "Lanzador oficial de Valorant y League of Legends"
    }
  },
  {
    "id": "Roblox.Roblox",
    "name": "Roblox",
    "category": "gaming",
    "icon": "roblox",
    "domain": "roblox.com",
    "color": "#1E293B",
    "desc": {
      "ar": "منصة ألعاب وتجارب تفاعلية عالمية متعددة اللاعبين",
      "en": "Global multiplayer gaming & creation platform",
      "fr": "Plateforme mondiale de jeux multijoueurs et création",
      "tr": "Çok oyunculu oyun ve içerik oluşturma platformu",
      "es": "Plataforma global de juegos multijoueur y creación"
    }
  },
  {
    "id": "Modrinth.ModrinthApp",
    "name": "Modrinth App",
    "category": "gaming",
    "icon": "modrinth",
    "domain": "modrinth.com",
    "color": "#1BD96A",
    "desc": {
      "ar": "مشغل حديث وسريع لتنزيل مودات وحزم ماينكرافت",
      "en": "Modern open-source launcher for Minecraft mods",
      "fr": "Lanceur moderne pour installer des mods Minecraft",
      "tr": "Minecraft modları için modern açık kaynak başlatıcı",
      "es": "Lanzador moderno para instalar mods de Minecraft"
    }
  },
  {
    "id": "GodotEngine.GodotEngine",
    "name": "Godot Engine",
    "category": "dev",
    "icon": "godotengine",
    "domain": "godotengine.org",
    "color": "#478CBF",
    "popular": true,
    "desc": {
      "ar": "محرك ألعاب مجاني ومفتوح المصدر ثنائي وثلاثي الأبعاد",
      "en": "Free open-source 2D & 3D game engine",
      "fr": "Moteur de jeu 2D et 3D libre et gratuit",
      "tr": "Ücretsiz açık kaynak 2D ve 3D oyun motoru",
      "es": "Motor de videojuegos 2D y 3D libre y gratuito"
    }
  },
  {
    "id": "Unity.UnityHub",
    "name": "Unity Hub",
    "category": "dev",
    "icon": "unity",
    "domain": "unity.com",
    "color": "#222C37",
    "desc": {
      "ar": "إدارة إصدارات ومشاريع محرك الألعاب Unity",
      "en": "Manage Unity game engine versions and projects",
      "fr": "Gérez vos versions et projets du moteur Unity",
      "tr": "Unity oyun motoru sürümlerini ve projelerini yönetin",
      "es": "Gestiona versiones y proyectos del motor Unity"
    }
  },
  {
    "id": "Oracle.MySQLWorkbench",
    "name": "MySQL Workbench",
    "category": "dev",
    "icon": "mysql",
    "domain": "mysql.com",
    "color": "#4479A1",
    "desc": {
      "ar": "أداة تصميم وإدارة قواعد بيانات MySQL بواجهة مرئية",
      "en": "Visual database design & admin tool for MySQL",
      "fr": "Outil visuel de gestion de bases de données MySQL",
      "tr": "MySQL için görsel veritabanı tasarım ve yönetim aracı",
      "es": "Herramienta visual para diseñar y gestionar MySQL"
    }
  },
  {
    "id": "ApacheFriends.Xampp.8.2",
    "name": "XAMPP",
    "category": "dev",
    "icon": "xampp",
    "domain": "apachefriends.org",
    "color": "#FB7A24",
    "desc": {
      "ar": "خادم محلي متكامل لتشغيل PHP و Apache و MariaDB",
      "en": "Local Apache, PHP & MariaDB development server",
      "fr": "Serveur local complet Apache, PHP et MariaDB",
      "tr": "Apache, PHP ve MariaDB için yerel geliştirme sunucusu",
      "es": "Servidor local completo con Apache, PHP y MariaDB"
    }
  },
  {
    "id": "TimKosse.FileZilla.Client",
    "name": "FileZilla",
    "category": "dev",
    "icon": "filezilla",
    "domain": "filezilla-project.org",
    "color": "#BF0000",
    "desc": {
      "ar": "رفع وإدارة ملفات السيرفر عبر FTP و SFTP بسرعة",
      "en": "Fast cross-platform FTP & SFTP file manager",
      "fr": "Client FTP et SFTP rapide pour vos serveurs",
      "tr": "Sunucular için hızlı FTP ve SFTP dosya yöneticisi",
      "es": "Cliente FTP y SFTP rápido para gestionar servidores"
    }
  },
  {
    "id": "PuTTY.PuTTY",
    "name": "PuTTY",
    "category": "dev",
    "icon": "gnubash",
    "domain": "putty.org",
    "color": "#0284C7",
    "desc": {
      "ar": "أداة خفيفة للاتصال بالسيرفرات عبر SSH و Telnet",
      "en": "Lightweight SSH and Telnet terminal client",
      "fr": "Client terminal SSH et Telnet léger et fiable",
      "tr": "Hafif ve güvenilir SSH ve Telnet istemcisi",
      "es": "Cliente SSH y Telnet ligero y confiable"
    }
  },
  {
    "id": "Oracle.VirtualBox",
    "name": "VirtualBox",
    "category": "dev",
    "icon": "virtualbox",
    "domain": "virtualbox.org",
    "color": "#183A61",
    "desc": {
      "ar": "تشغيل أنظمة لينكس وويندوز كأجهزة وهمية مجاناً",
      "en": "Free virtual machine software for Linux & Windows",
      "fr": "Logiciel gratuit de machines virtuelles",
      "tr": "Linux ve Windows için ücretsiz sanal makine yazılımı",
      "es": "Software gratuito de máquinas virtuales"
    }
  },
  {
    "id": "Flow-Launcher.Flow-Launcher",
    "name": "Flow Launcher",
    "category": "utilities",
    "icon": "raycast",
    "domain": "flowlauncher.com",
    "color": "#0EA5E9",
    "popular": true,
    "desc": {
      "ar": "مشغّل بحث سريع للبرامج والملفات والويب باختصار واحد",
      "en": "Fast Spotlight-style quick launcher for Windows",
      "fr": "Lanceur rapide façon Spotlight pour Windows",
      "tr": "Windows için Spotlight tarzı hızlı uygulama başlatıcı",
      "es": "Lanzador rápido estilo Spotlight para Windows"
    }
  },
  {
    "id": "File-New-Project.EarTrumpet",
    "name": "EarTrumpet",
    "category": "utilities",
    "icon": "audio",
    "domain": "eartrumpet.app",
    "color": "#6366F1",
    "desc": {
      "ar": "تحكم متقدم وسريع بمستوى صوت كل تطبيق في ويندوز",
      "en": "Powerful per-app volume control for Windows",
      "fr": "Contrôle avancé du volume par application Windows",
      "tr": "Windows'ta her uygulama için gelişmiş ses kontrolü",
      "es": "Control avanzado de volumen por aplicación en Windows"
    }
  },
  {
    "id": "9PF4KZ2VN4W9",
    "name": "TranslucentTB",
    "category": "utilities",
    "source": "msstore",
    "icon": "windows",
    "domain": "translucenttb.github.io",
    "color": "#38BDF8",
    "desc": {
      "ar": "اجعل شريط المهام في ويندوز شفافاً وبشكل أنيق جداً",
      "en": "Make your Windows taskbar transparent or blurred",
      "fr": "Rendez votre barre des tâches Windows transparente",
      "tr": "Windows görev çubuğunu şeffaf ve modern yapın",
      "es": "Haz tu barra de tareas de Windows transparente"
    }
  },
  {
    "id": "QL-Win.QuickLook",
    "name": "QuickLook",
    "category": "utilities",
    "icon": "eye",
    "domain": "github.com/QL-Win/QuickLook",
    "color": "#10B981",
    "desc": {
      "ar": "معاينة فورية للصور والـ PDF بضغطة زر المسافة مثل ماك",
      "en": "Preview files instantly with Spacebar like macOS",
      "fr": "Aperçu instantané des fichiers avec la barre Espace",
      "tr": "macOS gibi Boşluk tuşuyla anında dosya önizleme",
      "es": "Previsualiza archivos al instante con Espacio como Mac"
    }
  },
  {
    "id": "Rem0o.FanControl",
    "name": "Fan Control",
    "category": "utilities",
    "icon": "fan",
    "domain": "getfancontrol.com",
    "color": "#F97316",
    "desc": {
      "ar": "تحكم ذكي ودقيق بسرعة مراوح الجهاز وتبريد الألعاب",
      "en": "Smart, precise GPU & CPU cooling fan controller",
      "fr": "Contrôle intelligent et précis de vos ventilateurs PC",
      "tr": "CPU ve GPU fan hızları için hassas soğutma kontrolü",
      "es": "Control inteligente y preciso de ventiladores de PC"
    }
  },
  {
    "id": "WinSCP.WinSCP",
    "name": "WinSCP",
    "category": "utilities",
    "icon": "winscp",
    "domain": "winscp.net",
    "color": "#15803D",
    "desc": {
      "ar": "نقل وإدارة ملفات السيرفرات الآمن عبر SFTP و SCP",
      "en": "Secure SFTP, SCP & FTP file transfer for Windows",
      "fr": "Transfert sécurisé SFTP, SCP et FTP pour Windows",
      "tr": "Windows için güvenli SFTP, SCP ve FTP dosya aktarımı",
      "es": "Transferencia segura de archivos SFTP y SCP en Windows"
    }
  },
  {
    "id": "Anki.Anki",
    "name": "Anki",
    "category": "productivity",
    "icon": "anki",
    "domain": "apps.ankiweb.net",
    "color": "#0284C7",
    "popular": true,
    "desc": {
      "ar": "بطاقات استذكار ذكية بالتكرار المتباعد للدراسة والجامعة",
      "en": "Smart spaced-repetition flashcards for studying",
      "fr": "Cartes mémoire intelligentes pour réviser efficacement",
      "tr": "Ders ve sınavlar için akıllı aralıklı tekrar kartları",
      "es": "Tarjetas inteligentes de estudio por repetición"
    }
  },
  {
    "id": "calibre.calibre",
    "name": "Calibre",
    "category": "productivity",
    "icon": "calibreweb",
    "domain": "calibre-ebook.com",
    "color": "#EA580C",
    "desc": {
      "ar": "مكتبة متكاملة لقراءة وتحويل الكتب الإلكترونية EPUB/PDF",
      "en": "Complete e-book library manager and format converter",
      "fr": "Bibliothèque complète et convertisseur d'e-books",
      "tr": "Kapsamlı e-kitap kütüphanesi ve format dönüştürücü",
      "es": "Gestor completo de biblioteca y conversor de e-books"
    }
  },
  {
    "id": "DigitalScholar.Zotero",
    "name": "Zotero",
    "category": "productivity",
    "icon": "zotero",
    "domain": "zotero.org",
    "color": "#CC2936",
    "desc": {
      "ar": "تنظيم الأبحاث الجامعية والمراجع العلمية وملفات PDF",
      "en": "Research assistant for academic papers & citations",
      "fr": "Assistant de recherche pour références et PDF",
      "tr": "Akademik makale ve kaynakça düzenleme asistanı",
      "es": "Asistente de investigación para citas y PDFs"
    }
  },
  {
    "id": "PureRef.PureRef",
    "name": "PureRef",
    "category": "creative",
    "icon": "image",
    "domain": "pureref.com",
    "color": "#334155",
    "desc": {
      "ar": "لوحة مرجعية عائمة للمصممين ومطوري الألعاب والـ 3D",
      "en": "Floating reference image board for artists & 3D devs",
      "fr": "Tableau de références flottant pour artistes et 3D",
      "tr": "Tasarımcılar ve 3D sanatçılar için referans panosu",
      "es": "Tablero flotante de referencias para artistas y 3D"
    }
  }
],
  macos: [
  {
    "id": "google-chrome",
    "name": "Google Chrome",
    "category": "browsers",
    "brewType": "cask",
    "icon": "googlechrome",
    "domain": "google.com/chrome",
    "color": "#4285F4",
    "desc": {
      "ar": "متصفح ويب سريع وآمن من جوجل",
      "en": "Fast and secure web browser by Google",
      "fr": "Navigateur web rapide et sécurisé de Google",
      "tr": "Google'ın hızlı ve güvenli web tarayıcısı",
      "es": "Navegador web rápido y seguro de Google"
    },
    "popular": true
  },
  {
    "id": "brave-browser",
    "name": "Brave Browser",
    "category": "browsers",
    "brewType": "cask",
    "icon": "brave",
    "domain": "brave.com",
    "color": "#FB542B",
    "desc": {
      "ar": "متصفح خاص يحجب الإعلانات والمتتبعات تلقائياً",
      "en": "Privacy-first browser with built-in ad blocker",
      "fr": "Navigateur privé avec bloqueur de pub intégré",
      "tr": "Dahili reklam engelleyicili gizlilik odaklı tarayıcı",
      "es": "Navegador privado con bloqueador de anuncios"
    },
    "popular": true
  },
  {
    "id": "opera",
    "name": "Opera",
    "category": "browsers",
    "brewType": "cask",
    "icon": "opera",
    "domain": "opera.com",
    "color": "#FF1B2D",
    "desc": {
      "ar": "متصفح أنيق مع VPN مجاني وشريط جانبي ذكي",
      "en": "Sleek browser with free VPN and smart sidebar",
      "fr": "Navigateur élégant avec VPN gratuit intégré",
      "tr": "Ücretsiz VPN ve akıllı kenar çubuklu tarayıcı",
      "es": "Navegador elegante con VPN gratuita integrada"
    },
    "popular": true
  },
  {
    "id": "opera-gx",
    "name": "Opera GX",
    "category": "browsers",
    "brewType": "cask",
    "icon": "operagx",
    "domain": "opera.com/gx",
    "color": "#FA1E4E",
    "desc": {
      "ar": "متصفح مخصص للألعاب مع تحكم بالرام والمعالج",
      "en": "Gaming browser with RAM and CPU limiters",
      "fr": "Navigateur gaming avec limiteur RAM et CPU",
      "tr": "RAM ve CPU sınırlayıcılı oyuncu tarayıcısı",
      "es": "Navegador gamer con limitador de RAM y CPU"
    },
    "popular": true
  },
  {
    "id": "firefox",
    "name": "Mozilla Firefox",
    "category": "browsers",
    "brewType": "cask",
    "icon": "firefox",
    "domain": "mozilla.org",
    "color": "#FF7139",
    "desc": {
      "ar": "متصفح مفتوح المصدر يركز على الخصوصية والسرعة",
      "en": "Open-source browser focused on privacy and speed",
      "fr": "Navigateur open-source axé sur la vie privée",
      "tr": "Gizlilik ve hıza odaklı açık kaynak tarayıcı",
      "es": "Navegador de código abierto centrado en privacidad"
    },
    "popular": true
  },
  {
    "id": "vivaldi",
    "name": "Vivaldi",
    "category": "browsers",
    "brewType": "cask",
    "icon": "vivaldi",
    "domain": "vivaldi.com",
    "color": "#EF3939",
    "desc": {
      "ar": "متصفح قابل للتخصيص بالكامل للمستخدمين المحترفين",
      "en": "Highly customizable browser for power users",
      "fr": "Navigateur ultra-personnalisable pour pros",
      "tr": "İleri düzey kullanıcılar için özelleştirilebilir tarayıcı",
      "es": "Navegador altamente personalizable para expertos"
    }
  },
  {
    "id": "tor-browser",
    "name": "Tor Browser",
    "category": "browsers",
    "brewType": "cask",
    "icon": "torbrowser",
    "domain": "torproject.org",
    "color": "#7D4698",
    "desc": {
      "ar": "تصفح مشفر ومجهول الهوية عبر شبكة تور",
      "en": "Encrypted and anonymous browsing via Tor network",
      "fr": "Navigation chiffrée et anonyme via Tor",
      "tr": "Tor ağı üzerinden şifreli ve anonim gezinme",
      "es": "Navegación cifrada y anónima mediante red Tor"
    }
  },
  {
    "id": "librewolf",
    "name": "LibreWolf",
    "category": "browsers",
    "brewType": "cask",
    "icon": "librewolf",
    "domain": "librewolf.net",
    "color": "#00ACFF",
    "desc": {
      "ar": "نسخة من فايرفوكس معززة بأقصى درجات الخصوصية",
      "en": "Privacy-hardened fork of Firefox without telemetry",
      "fr": "Fork de Firefox renforcé pour la confidentialité",
      "tr": "Telemetrisiz, gizlilik odaklı Firefox sürümü",
      "es": "Versión de Firefox enfocada en máxima privacidad"
    }
  },
  {
    "id": "waterfox",
    "name": "Waterfox",
    "category": "browsers",
    "brewType": "cask",
    "icon": "waterfox",
    "domain": "waterfox.net",
    "color": "#00AEF0",
    "desc": {
      "ar": "متصفح خفيف وسريع مبني على نواة فايرفوكس",
      "en": "Lightweight, fast privacy-oriented browser",
      "fr": "Navigateur léger et rapide basé sur Gecko",
      "tr": "Hızlı ve hafif gizlilik dostu tarayıcı",
      "es": "Navegador ligero y rápido orientado a privacidad"
    }
  },
  {
    "id": "zen-browser",
    "name": "Zen Browser",
    "category": "browsers",
    "brewType": "cask",
    "icon": "zenbrowser",
    "domain": "zen-browser.app",
    "color": "#F76F53",
    "desc": {
      "ar": "متصفح عصري بتصميم هادئ وتبويبات جانبية",
      "en": "Modern calm browser with vertical workspaces",
      "fr": "Navigateur moderne avec onglets verticaux",
      "tr": "Dikey sekmeli modern ve sade tarayıcı",
      "es": "Navegador moderno con pestañas verticales"
    }
  },
  {
    "id": "steam",
    "name": "Steam",
    "category": "gaming",
    "brewType": "cask",
    "icon": "steam",
    "domain": "store.steampowered.com",
    "color": "#1B2838",
    "desc": {
      "ar": "أكبر منصة عالمية لشراء وتشغيل ألعاب الكمبيوتر",
      "en": "World's largest PC gaming store and platform",
      "fr": "La plus grande plateforme de jeux PC",
      "tr": "Dünyanın en büyük PC oyun mağazası ve platformu",
      "es": "La mayor plataforma y tienda de juegos para PC"
    },
    "popular": true
  },
  {
    "id": "epic-games",
    "name": "Epic Games Launcher",
    "category": "gaming",
    "brewType": "cask",
    "icon": "epicgames",
    "domain": "epicgames.com",
    "color": "#313131",
    "desc": {
      "ar": "منصة ألعاب إيبك مع ألعاب مجانية أسبوعياً",
      "en": "Epic Games store with weekly free PC games",
      "fr": "Boutique Epic Games avec jeux gratuits chaque semaine",
      "tr": "Haftalık ücretsiz oyunlarıyla Epic Games mağazası",
      "es": "Tienda Epic Games con juegos gratis semanales"
    },
    "popular": true
  },
  {
    "id": "discord",
    "name": "Discord",
    "category": "gaming",
    "brewType": "cask",
    "icon": "discord",
    "domain": "discord.com",
    "color": "#5865F2",
    "desc": {
      "ar": "محادثة صوتية ونصية ومجتمعات للاعبين",
      "en": "Voice, video, and text chat for gamers",
      "fr": "Chat vocal, vidéo et texte pour joueurs",
      "tr": "Oyuncular için sesli, görüntülü ve yazılı sohbet",
      "es": "Chat de voz, video y texto para jugadores"
    },
    "popular": true
  },
  {
    "id": "battle-net",
    "name": "Battle.net",
    "category": "gaming",
    "brewType": "cask",
    "icon": "battledotnet",
    "domain": "battle.net",
    "color": "#00AEFF",
    "desc": {
      "ar": "منصة ألعاب Blizzard و Call of Duty و Overwatch",
      "en": "Launcher for Call of Duty, Overwatch & Diablo",
      "fr": "Lanceur pour Call of Duty, Overwatch et Diablo",
      "tr": "Call of Duty, Overwatch ve Diablo başlatıcısı",
      "es": "Lanzador para Call of Duty, Overwatch y Diablo"
    }
  },
  {
    "id": "gog-galaxy",
    "name": "GOG Galaxy",
    "category": "gaming",
    "brewType": "cask",
    "icon": "gogdotcom",
    "domain": "gog.com",
    "color": "#86328A",
    "desc": {
      "ar": "مكتبة موحدة لجميع ألعابك بدون حماية DRM",
      "en": "Unified game library and DRM-free PC store",
      "fr": "Bibliothèque unifiée et jeux sans DRM",
      "tr": "DRM'siz oyun mağazası ve birleşik kütüphane",
      "es": "Biblioteca unificada y tienda de juegos sin DRM"
    }
  },
  {
    "id": "heroic",
    "name": "Heroic Launcher",
    "category": "gaming",
    "brewType": "cask",
    "icon": "heroicgameslauncher",
    "domain": "heroicgameslauncher.com",
    "color": "#00B4D8",
    "desc": {
      "ar": "مشغل خفيف ومفتوح المصدر لألعاب Epic و GOG و Amazon",
      "en": "Fast open-source launcher for Epic, GOG & Amazon",
      "fr": "Lanceur léger pour Epic, GOG et Amazon Games",
      "tr": "Epic, GOG ve Amazon için hızlı açık kaynak başlatıcı",
      "es": "Lanzador ligero para Epic, GOG y Amazon Games"
    }
  },
  {
    "id": "prismlauncher",
    "name": "Prism Launcher",
    "category": "gaming",
    "brewType": "cask",
    "icon": "prismlauncher",
    "domain": "prismlauncher.org",
    "color": "#5CA043",
    "desc": {
      "ar": "مشغل احترافي لإدارة نسخ ومودات ماينكرافت",
      "en": "Custom Minecraft launcher with modpack management",
      "fr": "Lanceur Minecraft avancé avec gestion de mods",
      "tr": "Mod paketi yönetimli gelişmiş Minecraft başlatıcısı",
      "es": "Lanzador avanzado de Minecraft con gestión de mods"
    }
  },
  {
    "id": "visual-studio-code",
    "name": "VS Code",
    "category": "dev",
    "brewType": "cask",
    "icon": "visualstudiocode",
    "domain": "code.visualstudio.com",
    "color": "#007ACC",
    "desc": {
      "ar": "أشهر محرر أكواد برمجية خفيف ومتكامل",
      "en": "Popular lightweight and extensible code editor",
      "fr": "Éditeur de code léger et ultra-extensible",
      "tr": "Popüler, hafif ve eklenti destekli kod editörü",
      "es": "Editor de código ligero y altamente extensible"
    },
    "popular": true
  },
  {
    "id": "git",
    "name": "Git",
    "category": "dev",
    "brewType": "formula",
    "icon": "git",
    "domain": "git-scm.com",
    "color": "#F05032",
    "desc": {
      "ar": "نظام إدارة النسخ الموزع للمبرمجين والمشاريع",
      "en": "Distributed version control system for developers",
      "fr": "Système de contrôle de version distribué",
      "tr": "Geliştiriciler için dağıtık sürüm kontrol sistemi",
      "es": "Sistema de control de versiones distribuido"
    },
    "popular": true
  },
  {
    "id": "python@3.13",
    "name": "Python 3.13",
    "category": "dev",
    "brewType": "formula",
    "icon": "python",
    "domain": "python.org",
    "color": "#3776AB",
    "desc": {
      "ar": "لغة البرمجة الرائدة للذكاء الاصطناعي وتطوير الأنظمة",
      "en": "Leading programming language for AI and scripting",
      "fr": "Langage leader pour l'IA et le développement",
      "tr": "Yapay zeka ve yazılım için lider programlama dili",
      "es": "Lenguaje líder para IA, automatización y web"
    },
    "popular": true
  },
  {
    "id": "node",
    "name": "Node.js LTS",
    "category": "dev",
    "brewType": "formula",
    "icon": "nodedotjs",
    "domain": "nodejs.org",
    "color": "#5FA04E",
    "desc": {
      "ar": "بيئة تشغيل جافاسكريبت لبناء تطبيقات الويب",
      "en": "JavaScript runtime for modern web development",
      "fr": "Environnement d'exécution JavaScript côté serveur",
      "tr": "Modern web geliştirme için JavaScript çalışma zamanı",
      "es": "Entorno de ejecución JavaScript para desarrollo web"
    },
    "popular": true
  },
  {
    "id": "github",
    "name": "GitHub Desktop",
    "category": "dev",
    "brewType": "cask",
    "icon": "github",
    "domain": "desktop.github.com",
    "color": "#24292F",
    "desc": {
      "ar": "واجهة رسومية سهلة لإدارة مستودعات GitHub",
      "en": "Simple visual interface for GitHub repositories",
      "fr": "Interface graphique simple pour vos dépôts GitHub",
      "tr": "GitHub depoları için kolay görsel arayüz",
      "es": "Interfaz visual sencilla para repositorios GitHub"
    }
  },
  {
    "id": "cursor",
    "name": "Cursor AI",
    "category": "dev",
    "brewType": "cask",
    "icon": "cursor",
    "domain": "cursor.com",
    "color": "#111827",
    "desc": {
      "ar": "محرر أكواد ذكي مدعوم بالذكاء الاصطناعي",
      "en": "AI-powered code editor built for speed",
      "fr": "Éditeur de code propulsé par l'IA",
      "tr": "Yapay zeka destekli modern kod editörü",
      "es": "Editor de código impulsado por inteligencia artificial"
    },
    "popular": true
  },
  {
    "id": "android-studio",
    "name": "Android Studio",
    "category": "dev",
    "brewType": "cask",
    "icon": "androidstudio",
    "domain": "developer.android.com",
    "color": "#3DDC84",
    "desc": {
      "ar": "البيئة الرسمية لتطوير تطبيقات أندرويد و Flutter",
      "en": "Official IDE for Android, Kotlin & Flutter apps",
      "fr": "IDE officiel pour applications Android et Flutter",
      "tr": "Android, Kotlin ve Flutter için resmi geliştirme ortamı",
      "es": "IDE oficial para crear apps Android y Flutter"
    }
  },
  {
    "id": "jetbrains-toolbox",
    "name": "JetBrains Toolbox",
    "category": "dev",
    "brewType": "cask",
    "icon": "jetbrains",
    "domain": "jetbrains.com",
    "color": "#000000",
    "desc": {
      "ar": "إدارة جميع بيئات تطوير JetBrains مثل PyCharm و IntelliJ",
      "en": "Manage all JetBrains IDEs like PyCharm & IntelliJ",
      "fr": "Gérez tous les IDE JetBrains (PyCharm, IntelliJ)",
      "tr": "PyCharm ve IntelliJ gibi tüm JetBrains araçlarını yönetin",
      "es": "Gestiona todos los IDE de JetBrains fácilmente"
    }
  },
  {
    "id": "docker",
    "name": "Docker Desktop",
    "category": "dev",
    "brewType": "cask",
    "icon": "docker",
    "domain": "docker.com",
    "color": "#2496ED",
    "desc": {
      "ar": "تشغيل وإدارة الحاويات البرمجية بسهولة",
      "en": "Build, run, and manage software containers",
      "fr": "Créez et gérez vos conteneurs logiciels",
      "tr": "Yazılım konteynerlerini kolayca oluşturun ve yönetin",
      "es": "Crea, ejecuta y gestiona contenedores de software"
    }
  },
  {
    "id": "postman",
    "name": "Postman",
    "category": "dev",
    "brewType": "cask",
    "icon": "postman",
    "domain": "postman.com",
    "color": "#FF6C37",
    "desc": {
      "ar": "أداة احترافية لاختبار وتطوير واجهات API",
      "en": "API platform for testing and building endpoints",
      "fr": "Plateforme de test et développement d'API",
      "tr": "API test etme ve geliştirme platformu",
      "es": "Plataforma para probar y desarrollar APIs"
    }
  },
  {
    "id": "sublime-text",
    "name": "Sublime Text 4",
    "category": "dev",
    "brewType": "cask",
    "icon": "sublimetext",
    "domain": "sublimetext.com",
    "color": "#FF9800",
    "desc": {
      "ar": "محرر أكواد فائق السرعة بتصميم أنيق وبسيط",
      "en": "Blazing-fast text editor with sleek interface",
      "fr": "Éditeur de code ultra-rapide au design soigné",
      "tr": "Şık arayüzlü ışık hızında kod düzenleyici",
      "es": "Editor de texto ultrarrápido y elegante"
    }
  },
  {
    "id": "dbeaver-community",
    "name": "DBeaver",
    "category": "dev",
    "brewType": "cask",
    "icon": "dbeaver",
    "domain": "dbeaver.io",
    "color": "#382923",
    "desc": {
      "ar": "أداة شاملة لإدارة قواعد البيانات SQL و NoSQL",
      "en": "Universal database tool for SQL & NoSQL",
      "fr": "Outil universel de gestion de bases de données",
      "tr": "SQL ve NoSQL için evrensel veritabanı yöneticisi",
      "es": "Herramienta universal para bases de datos SQL"
    }
  },
  {
    "id": "vlc",
    "name": "VLC Media Player",
    "category": "media",
    "brewType": "cask",
    "icon": "vlcmediaplayer",
    "domain": "videolan.org",
    "color": "#FF8800",
    "desc": {
      "ar": "مشغل وسائط مجاني يدعم تشغيل جميع الصيغ",
      "en": "Free media player that plays almost any format",
      "fr": "Lecteur multimédia gratuit lisant tous les formats",
      "tr": "Neredeyse her formatı açan ücretsiz medya oynatıcı",
      "es": "Reproductor gratuito compatible con todos los formatos"
    },
    "popular": true
  },
  {
    "id": "obs",
    "name": "OBS Studio",
    "category": "media",
    "brewType": "cask",
    "icon": "obsstudio",
    "domain": "obsproject.com",
    "color": "#302E31",
    "desc": {
      "ar": "تصوير الشاشة والبث المباشر بجودة احترافية",
      "en": "Pro screen recording and live streaming studio",
      "fr": "Enregistrement d'écran et streaming professionnel",
      "tr": "Profesyonel ekran kaydı ve canlı yayın stüdyosu",
      "es": "Grabación de pantalla y streaming profesional"
    },
    "popular": true
  },
  {
    "id": "spotify",
    "name": "Spotify",
    "category": "media",
    "brewType": "cask",
    "icon": "spotify",
    "domain": "spotify.com",
    "color": "#1DB954",
    "desc": {
      "ar": "استمع لملايين المقاطع الصوتية والبودكاست",
      "en": "Stream millions of songs and podcasts",
      "fr": "Écoutez des millions de titres et podcasts",
      "tr": "Milyonlarca şarkı ve podcast dinleyin",
      "es": "Escucha millones de canciones y podcasts"
    },
    "popular": true
  },
  {
    "id": "audacity",
    "name": "Audacity",
    "category": "media",
    "brewType": "cask",
    "icon": "audacity",
    "domain": "audacityteam.org",
    "color": "#0000CC",
    "desc": {
      "ar": "تسجيل وتعديل الصوتيات وتنقية الميكروفون مجاناً",
      "en": "Free open-source audio recorder and editor",
      "fr": "Enregistreur et éditeur audio libre gratuit",
      "tr": "Ücretsiz açık kaynak ses kaydedici ve düzenleyici",
      "es": "Grabador y editor de audio gratuito y libre"
    }
  },
  {
    "id": "handbrake",
    "name": "HandBrake",
    "category": "media",
    "brewType": "cask",
    "icon": "handbrake",
    "domain": "handbrake.fr",
    "color": "#E67E22",
    "desc": {
      "ar": "ضغط وتحويل صيغ الفيديو مع الحفاظ على الجودة",
      "en": "Open-source video transcoder and compressor",
      "fr": "Convertisseur et compresseur vidéo open-source",
      "tr": "Açık kaynak video dönüştürücü ve sıkıştırıcı",
      "es": "Conversor y compresor de video de código abierto"
    }
  },
  {
    "id": "stremio",
    "name": "Stremio",
    "category": "media",
    "brewType": "cask",
    "icon": "stremio",
    "domain": "stremio.com",
    "color": "#7B5BF5",
    "desc": {
      "ar": "منظم وسائط حديث للأفلام والمسلسلات والوثائقيات",
      "en": "Modern media center for movies & series",
      "fr": "Centre multimédia moderne pour films et séries",
      "tr": "Film ve diziler için modern medya merkezi",
      "es": "Centro multimedia moderno para películas y series"
    }
  },
  {
    "id": "plex",
    "name": "Plex Desktop",
    "category": "media",
    "brewType": "cask",
    "icon": "plex",
    "domain": "plex.tv",
    "color": "#EBAF00",
    "desc": {
      "ar": "بث مكتبتك الخاصة من الأفلام والمسلسلات",
      "en": "Stream your personal media library anywhere",
      "fr": "Diffusez votre bibliothèque multimédia partout",
      "tr": "Kişisel medya arşivinizi her yerden izleyin",
      "es": "Transmite tu biblioteca multimedia personal"
    }
  },
  {
    "id": "blender",
    "name": "Blender",
    "category": "creative",
    "brewType": "cask",
    "icon": "blender",
    "domain": "blender.org",
    "color": "#E87D0D",
    "desc": {
      "ar": "أقوى برنامج مجاني للتصميم ثلاثي الأبعاد والأنيميشن",
      "en": "Free 3D modeling, animation & rendering suite",
      "fr": "Suite 3D libre pour modélisation et animation",
      "tr": "Ücretsiz 3D modelleme ve animasyon yazılımı",
      "es": "Suite gratuita de modelado 3D y animación"
    },
    "popular": true
  },
  {
    "id": "capcut",
    "name": "CapCut",
    "category": "creative",
    "brewType": "cask",
    "icon": "capcut",
    "domain": "capcut.com",
    "color": "#000000",
    "desc": {
      "ar": "مونتاج فيديو سريع وسهل لصناع المحتوى والريلز",
      "en": "Fast, creator-friendly video editor for desktop",
      "fr": "Montage vidéo rapide pour créateurs de contenu",
      "tr": "İçerik üreticileri için hızlı video düzenleyici",
      "es": "Editor de video rápido para creadores de contenido"
    },
    "popular": true
  },
  {
    "id": "gimp",
    "name": "GIMP",
    "category": "creative",
    "brewType": "cask",
    "icon": "gimp",
    "domain": "gimp.org",
    "color": "#5C5543",
    "desc": {
      "ar": "برنامج مجاني متقدم لتعديل الصور بديل الفوتوشوب",
      "en": "Free open-source raster image editor",
      "fr": "Éditeur d'images libre et puissant",
      "tr": "Ücretsiz açık kaynak gelişmiş fotoğraf düzenleyici",
      "es": "Editor de imágenes avanzado y gratuito"
    }
  },
  {
    "id": "inkscape",
    "name": "Inkscape",
    "category": "creative",
    "brewType": "cask",
    "icon": "inkscape",
    "domain": "inkscape.org",
    "color": "#000000",
    "desc": {
      "ar": "تصميم الشعارات والرسوم المتجهة SVG مجاناً",
      "en": "Professional vector graphics and SVG editor",
      "fr": "Éditeur vectoriel professionnel gratuit",
      "tr": "Profesyonel vektör grafik ve SVG editörü",
      "es": "Editor profesional de gráficos vectoriales SVG"
    }
  },
  {
    "id": "krita",
    "name": "Krita",
    "category": "creative",
    "brewType": "cask",
    "icon": "krita",
    "domain": "krita.org",
    "color": "#3BABFF",
    "desc": {
      "ar": "أداة رسم رقمي احترافية للفنانين والرسامين",
      "en": "Pro open-source digital painting studio",
      "fr": "Studio de peinture numérique open-source",
      "tr": "Açık kaynak profesyonel dijital çizim stüdyosu",
      "es": "Estudio profesional de pintura digital gratuito"
    }
  },
  {
    "id": "figma",
    "name": "Figma",
    "category": "creative",
    "brewType": "cask",
    "icon": "figma",
    "domain": "figma.com",
    "color": "#F24E1E",
    "desc": {
      "ar": "تصميم واجهات المستخدم UI/UX بشكل تعاوني",
      "en": "Collaborative UI/UX design & prototyping app",
      "fr": "Design d'interfaces UI/UX collaboratif",
      "tr": "İş birlikçi UI/UX tasarım ve prototipleme aracı",
      "es": "Diseño colaborativo de interfaces UI/UX"
    },
    "popular": true
  },
  {
    "id": "canva",
    "name": "Canva",
    "category": "creative",
    "brewType": "cask",
    "icon": "canva",
    "domain": "canva.com",
    "color": "#00C4CC",
    "desc": {
      "ar": "تصميم منشورات وشعارات وعروض تقديمية بسهولة",
      "en": "Easy graphic design for posts, logos & slides",
      "fr": "Design graphique facile pour réseaux et logos",
      "tr": "Gönderi, logo ve sunumlar için kolay tasarım",
      "es": "Diseño gráfico fácil para redes, logos y slides"
    }
  },
  {
    "id": "kdenlive",
    "name": "Kdenlive",
    "category": "creative",
    "brewType": "cask",
    "icon": "kdenlive",
    "domain": "kdenlive.org",
    "color": "#527EB2",
    "desc": {
      "ar": "محرر فيديو مفتوح المصدر متعدد المسارات",
      "en": "Free multi-track open-source video editor",
      "fr": "Éditeur vidéo multipiste libre et complet",
      "tr": "Ücretsiz çok kanallı açık kaynak video editörü",
      "es": "Editor de video multipista gratuito y libre"
    }
  },
  {
    "id": "shotcut",
    "name": "Shotcut",
    "category": "creative",
    "brewType": "cask",
    "icon": "shotcut",
    "domain": "shotcut.org",
    "color": "#115C77",
    "desc": {
      "ar": "برنامج مونتاج فيديو خفيف ومجاني بدقة 4K",
      "en": "Lightweight free 4K video editor",
      "fr": "Monteur vidéo 4K gratuit et léger",
      "tr": "Hafif ve ücretsiz 4K video düzenleyici",
      "es": "Editor de video 4K ligero y gratuito"
    }
  },
  {
    "id": "telegram",
    "name": "Telegram",
    "category": "communication",
    "brewType": "cask",
    "icon": "telegram",
    "domain": "desktop.telegram.org",
    "color": "#26A5E4",
    "desc": {
      "ar": "مراسلة سحابية فائقة السرعة ومشاركة ملفات كبيرة",
      "en": "Ultra-fast cloud messaging and large file sharing",
      "fr": "Messagerie cloud rapide et partage de gros fichiers",
      "tr": "Hızlı bulut mesajlaşma ve büyük dosya paylaşımı",
      "es": "Mensajería en la nube rápida y envío de archivos"
    },
    "popular": true
  },
  {
    "id": "whatsapp",
    "name": "WhatsApp",
    "category": "communication",
    "brewType": "cask",
    "icon": "whatsapp",
    "domain": "whatsapp.com",
    "color": "#25D366",
    "desc": {
      "ar": "تطبيق واتساب الرسمي للكمبيوتر للمحادثات والمكالمات",
      "en": "Official WhatsApp desktop for chats and calls",
      "fr": "Application officielle WhatsApp pour PC",
      "tr": "Sohbet ve aramalar için resmi WhatsApp uygulaması",
      "es": "App oficial de WhatsApp para chats y llamadas"
    },
    "popular": true
  },
  {
    "id": "zoom",
    "name": "Zoom Workplace",
    "category": "communication",
    "brewType": "cask",
    "icon": "zoom",
    "domain": "zoom.us",
    "color": "#0B5CFF",
    "desc": {
      "ar": "اجتماعات فيديو ومحاضرات أونلاين بجودة عالية",
      "en": "HD video meetings, classes, and webinars",
      "fr": "Visioconférences HD et cours en ligne",
      "tr": "HD görüntülü toplantılar ve çevrimiçi dersler",
      "es": "Videollamadas HD, clases y reuniones online"
    }
  },
  {
    "id": "microsoft-teams",
    "name": "Microsoft Teams",
    "category": "communication",
    "brewType": "cask",
    "icon": "microsoftteams",
    "domain": "teams.microsoft.com",
    "color": "#6264A7",
    "desc": {
      "ar": "تواصل فرق العمل والاجتماعات الجامعية والمهنية",
      "en": "Team chat, meetings, and collaboration hub",
      "fr": "Chat d'équipe, réunions et collaboration",
      "tr": "Ekip sohbeti, toplantılar ve iş birliği merkezi",
      "es": "Chat de equipo, reuniones y colaboración"
    }
  },
  {
    "id": "slack",
    "name": "Slack",
    "category": "communication",
    "brewType": "cask",
    "icon": "slack",
    "domain": "slack.com",
    "color": "#4A154B",
    "desc": {
      "ar": "مساحة عمل منظمة للتواصل بين المبرمجين والشركات",
      "en": "Organized workspace messaging for teams",
      "fr": "Messagerie organisée pour équipes et entreprises",
      "tr": "Ekipler ve şirketler için düzenli iletişim alanı",
      "es": "Mensajería organizada para equipos de trabajo"
    }
  },
  {
    "id": "viber",
    "name": "Viber",
    "category": "communication",
    "brewType": "cask",
    "icon": "viber",
    "domain": "viber.com",
    "color": "#7360F2",
    "desc": {
      "ar": "مكالمات ومحادثات مجانية ومشفرة",
      "en": "Free encrypted calls and instant messaging",
      "fr": "Appels et messages gratuits et chiffrés",
      "tr": "Ücretsiz ve şifreli aramalar ve mesajlaşma",
      "es": "Llamadas y mensajes gratuitos y cifrados"
    }
  },
  {
    "id": "signal",
    "name": "Signal",
    "category": "communication",
    "brewType": "cask",
    "icon": "signal",
    "domain": "signal.org",
    "color": "#3A76F0",
    "desc": {
      "ar": "تطبيق مراسلة مشفر بأعلى معايير الخصوصية",
      "en": "End-to-end encrypted private messaging app",
      "fr": "Messagerie privée à chiffrement de bout en bout",
      "tr": "Uçtan uca şifreli gizli mesajlaşma uygulaması",
      "es": "Mensajería privada con cifrado de extremo a extremo"
    }
  },
  {
    "id": "thunderbird",
    "name": "Thunderbird",
    "category": "communication",
    "brewType": "cask",
    "icon": "thunderbird",
    "domain": "thunderbird.net",
    "color": "#0A84FF",
    "desc": {
      "ar": "برنامج مجاني لإدارة جميع حسابات البريد الإلكتروني",
      "en": "Free open-source desktop email & calendar client",
      "fr": "Client mail et calendrier libre et gratuit",
      "tr": "Ücretsiz açık kaynak e-posta ve takvim istemcisi",
      "es": "Cliente gratuito de correo y calendario"
    }
  },
  {
    "id": "element",
    "name": "Element",
    "category": "communication",
    "brewType": "cask",
    "icon": "element",
    "domain": "element.io",
    "color": "#0DBD8B",
    "desc": {
      "ar": "محادثات لا مركزية ومشفرة عبر بروتوكول Matrix",
      "en": "Decentralized secure chat built on Matrix",
      "fr": "Chat sécurisé décentralisé basé sur Matrix",
      "tr": "Matrix tabanlı merkeziyetsiz güvenli sohbet",
      "es": "Chat seguro y descentralizado sobre Matrix"
    }
  },
  {
    "id": "free-download-manager",
    "name": "Free Download Manager",
    "category": "utilities",
    "brewType": "cask",
    "icon": "fdm",
    "domain": "freedownloadmanager.org",
    "color": "#0EA5E9",
    "desc": {
      "ar": "مدير تحميل مجاني وسريع يدعم التورنت والروابط",
      "en": "Free modern download & torrent manager",
      "fr": "Gestionnaire gratuit de téléchargements et torrents",
      "tr": "Ücretsiz modern indirme ve torrent yöneticisi",
      "es": "Gestor gratuito de descargas y torrents"
    }
  },
  {
    "id": "qbittorrent",
    "name": "qBittorrent",
    "category": "utilities",
    "brewType": "cask",
    "icon": "qbittorrent",
    "domain": "qbittorrent.org",
    "color": "#2F67BA",
    "desc": {
      "ar": "برنامج تورنت مفتوح المصدر وخالٍ تماماً من الإعلانات",
      "en": "Clean, ad-free open-source torrent client",
      "fr": "Client BitTorrent libre et sans aucune publicité",
      "tr": "Reklamsız ve açık kaynak torrent istemcisi",
      "es": "Cliente torrent de código abierto sin anuncios"
    },
    "popular": true
  },
  {
    "id": "localsend",
    "name": "LocalSend",
    "category": "utilities",
    "brewType": "cask",
    "icon": "localsend",
    "domain": "localsend.org",
    "color": "#009688",
    "desc": {
      "ar": "نقل الملفات بسرعة بين الهاتف والكمبيوتر عبر Wi-Fi",
      "en": "Share files locally between phone & PC over Wi-Fi",
      "fr": "Partagez des fichiers en Wi-Fi entre PC et mobile",
      "tr": "Wi-Fi üzerinden telefon ve PC arası hızlı dosya aktarımı",
      "es": "Transfiere archivos entre móvil y PC por Wi-Fi"
    },
    "popular": true
  },
  {
    "id": "libreoffice",
    "name": "LibreOffice",
    "category": "productivity",
    "brewType": "cask",
    "icon": "libreoffice",
    "domain": "libreoffice.org",
    "color": "#18A303",
    "desc": {
      "ar": "حزمة مكتبية مجانية كاملة بديلة لمايكروسوفت أوفيس",
      "en": "Free full-featured office suite (Writer, Calc, Slides)",
      "fr": "Suite bureautique libre et complète",
      "tr": "Ücretsiz tam kapsamlı ofis paketi",
      "es": "Suite ofimática completa y gratuita"
    },
    "popular": true
  },
  {
    "id": "onlyoffice",
    "name": "ONLYOFFICE",
    "category": "productivity",
    "brewType": "cask",
    "icon": "onlyoffice",
    "domain": "onlyoffice.com",
    "color": "#FF6F3D",
    "desc": {
      "ar": "محرر مستندات متوافق تماماً مع ملفات Word و Excel",
      "en": "Modern office editors with high DOCX/XLSX fidelity",
      "fr": "Éditeurs modernes compatibles Word, Excel et PPT",
      "tr": "Word ve Excel ile tam uyumlu modern ofis editörü",
      "es": "Editores modernos muy compatibles con Office"
    }
  },
  {
    "id": "adobe-acrobat-reader",
    "name": "Adobe Acrobat Reader",
    "category": "productivity",
    "brewType": "cask",
    "icon": "adobeacrobatreader",
    "domain": "adobe.com",
    "color": "#EC1C24",
    "desc": {
      "ar": "القارئ الرسمي لملفات PDF مع التوقيع والملاحظات",
      "en": "Industry-standard PDF viewer and annotator",
      "fr": "Lecteur PDF standard avec annotations et signature",
      "tr": "Standart PDF görüntüleyici ve not ekleme aracı",
      "es": "Lector estándar de archivos PDF y anotaciones"
    },
    "popular": true
  },
  {
    "id": "notion",
    "name": "Notion",
    "category": "productivity",
    "brewType": "cask",
    "icon": "notion",
    "domain": "notion.so",
    "color": "#000000",
    "desc": {
      "ar": "مساحة متكاملة للملاحظات والمهام والمشاريع الدراسية",
      "en": "All-in-one workspace for notes, tasks & docs",
      "fr": "Espace tout-en-un pour notes, tâches et projets",
      "tr": "Notlar, görevler ve projeler için hepsi bir arada alan",
      "es": "Espacio todo en uno para notas, tareas y proyectos"
    },
    "popular": true
  },
  {
    "id": "obsidian",
    "name": "Obsidian",
    "category": "productivity",
    "brewType": "cask",
    "icon": "obsidian",
    "domain": "obsidian.md",
    "color": "#7C3AED",
    "desc": {
      "ar": "تدوين ملاحظات Markdown مرتبطة تعمل بدون إنترنت",
      "en": "Offline-first Markdown knowledge base & notes",
      "fr": "Base de connaissances Markdown hors-ligne",
      "tr": "Çevrimdışı çalışan Markdown not ve bilgi ağı",
      "es": "Base de conocimiento Markdown sin conexión"
    }
  },
  {
    "id": "anydesk",
    "name": "AnyDesk",
    "category": "productivity",
    "brewType": "cask",
    "icon": "anydesk",
    "domain": "anydesk.com",
    "color": "#EF443B",
    "desc": {
      "ar": "تحكم سريع وآمن بالأجهزة عن بُعد بملف خفيف",
      "en": "Fast and reliable remote desktop access",
      "fr": "Accès bureau à distance rapide et fiable",
      "tr": "Hızlı ve güvenilir uzak masaüstü bağlantısı",
      "es": "Acceso de escritorio remoto rápido y fiable"
    },
    "popular": true
  },
  {
    "id": "rustdesk",
    "name": "RustDesk",
    "category": "productivity",
    "brewType": "cask",
    "icon": "rustdesk",
    "domain": "rustdesk.com",
    "color": "#024EFF",
    "desc": {
      "ar": "بديل مجاني ومفتوح المصدر للتحكم عن بعد مثل AnyDesk",
      "en": "Open-source remote desktop alternative to AnyDesk",
      "fr": "Bureau à distance open-source alternatif à AnyDesk",
      "tr": "AnyDesk'e açık kaynaklı uzak masaüstü alternatifi",
      "es": "Escritorio remoto libre alternativo a AnyDesk"
    }
  },
  {
    "id": "teamviewer",
    "name": "TeamViewer",
    "category": "productivity",
    "brewType": "cask",
    "icon": "teamviewer",
    "domain": "teamviewer.com",
    "color": "#0E8EE9",
    "desc": {
      "ar": "الدعم الفني والوصول عن بُعد لأجهزة الكمبيوتر",
      "en": "Remote control and technical support software",
      "fr": "Contrôle à distance et support technique",
      "tr": "Uzaktan kontrol ve teknik destek yazılımı",
      "es": "Control remoto y soporte técnico multiplataforma"
    }
  },
  {
    "id": "google-drive",
    "name": "Google Drive",
    "category": "productivity",
    "brewType": "cask",
    "icon": "googledrive",
    "domain": "drive.google.com",
    "color": "#4285F4",
    "desc": {
      "ar": "مزامنة ملفاتك السحابية مباشرة على جهاز الكمبيوتر",
      "en": "Sync and stream your cloud files on Windows",
      "fr": "Synchronisez vos fichiers cloud sur Windows",
      "tr": "Bulut dosyalarınızı Windows ile senkronize edin",
      "es": "Sincroniza tus archivos de la nube en Windows"
    }
  },
  {
    "id": "cloudflare-warp",
    "name": "Cloudflare WARP",
    "category": "security",
    "brewType": "cask",
    "icon": "cloudflare",
    "domain": "one.one.one.one",
    "color": "#F38020",
    "desc": {
      "ar": "تسريع وتشفير اتصالك بالإنترنت عبر DNS 1.1.1.1",
      "en": "Fast, private internet tunnel powered by 1.1.1.1",
      "fr": "Connexion rapide et chiffrée via 1.1.1.1",
      "tr": "1.1.1.1 destekli hızlı ve gizli internet tüneli",
      "es": "Conexión rápida y cifrada impulsada por 1.1.1.1"
    },
    "popular": true
  },
  {
    "id": "protonvpn",
    "name": "Proton VPN",
    "category": "security",
    "brewType": "cask",
    "icon": "protonvpn",
    "domain": "protonvpn.com",
    "color": "#6D4AFF",
    "desc": {
      "ar": "خدمة VPN سويسرية موثوقة مع خطة مجانية غير محدودة",
      "en": "Trusted Swiss VPN with unlimited free tier",
      "fr": "VPN suisse fiable avec offre gratuite illimitée",
      "tr": "Sınırsız ücretsiz planlı güvenilir İsviçre VPN'i",
      "es": "VPN suiza confiable con plan gratuito ilimitado"
    },
    "popular": true
  },
  {
    "id": "bitwarden",
    "name": "Bitwarden",
    "category": "security",
    "brewType": "cask",
    "icon": "bitwarden",
    "domain": "bitwarden.com",
    "color": "#175DDC",
    "desc": {
      "ar": "مدير كلمات مرور مفتوح المصدر ومشفر بالكامل",
      "en": "Secure open-source password manager",
      "fr": "Gestionnaire de mots de passe libre et sûr",
      "tr": "Güvenli açık kaynak parola yöneticisi",
      "es": "Gestor de contraseñas seguro de código abierto"
    }
  },
  {
    "id": "keepassxc",
    "name": "KeePassXC",
    "category": "security",
    "brewType": "cask",
    "icon": "keepassxc",
    "domain": "keepassxc.org",
    "color": "#6CAC4D",
    "desc": {
      "ar": "خزنة كلمات مرور محلية مشفرة تعمل بدون إنترنت",
      "en": "Offline encrypted local password vault",
      "fr": "Coffre-fort local chiffré pour mots de passe",
      "tr": "Çevrimdışı şifreli yerel parola kasası",
      "es": "Bóveda local cifrada de contraseñas sin red"
    }
  },
  {
    "id": "malwarebytes",
    "name": "Malwarebytes",
    "category": "security",
    "brewType": "cask",
    "icon": "malwarebytes",
    "domain": "malwarebytes.com",
    "color": "#0E48D0",
    "desc": {
      "ar": "فحص وإزالة البرمجيات الخبيثة والفيروسات بدقة",
      "en": "Powerful anti-malware scanner & threat removal",
      "fr": "Antimalware puissant contre virus et menaces",
      "tr": "Güçlü zararlı yazılım tarayıcı ve temizleyici",
      "es": "Potente escáner antimalware y protección"
    }
  },
  {
    "id": "tailscale",
    "name": "Tailscale",
    "category": "security",
    "brewType": "cask",
    "icon": "tailscale",
    "domain": "tailscale.com",
    "color": "#242424",
    "desc": {
      "ar": "ربط أجهزتك بشبكة خاصة مشفرة بضغطة زر",
      "en": "Zero-config private mesh VPN for your devices",
      "fr": "Réseau privé maillé VPN sans configuration",
      "tr": "Cihazlarınız için sıfır ayarlı özel VPN ağı",
      "es": "Red VPN privada en malla sin configuración"
    }
  },
  {
    "id": "mullvadvpn",
    "name": "Mullvad VPN",
    "category": "security",
    "brewType": "cask",
    "icon": "mullvad",
    "domain": "mullvad.net",
    "color": "#294D73",
    "desc": {
      "ar": "VPN يركز على الخصوصية القصوى بدون حساب إيميل",
      "en": "Privacy-focused VPN with zero personal tracking",
      "fr": "VPN axé sur l'anonymat total sans e-mail",
      "tr": "E-posta gerektirmeyen üst düzey gizlilik VPN'i",
      "es": "VPN enfocada en privacidad total sin registro"
    }
  },
  {
    "id": "dotnet-sdk",
    "name": ".NET Desktop Runtime 8",
    "category": "runtimes",
    "brewType": "cask",
    "icon": "dotnet",
    "domain": "dotnet.microsoft.com",
    "color": "#512BD4",
    "desc": {
      "ar": "بيئة التشغيل المطلوبة لتشغيل تطبيقات ويندوز الحديثة",
      "en": "Required runtime for modern .NET 8 Windows apps",
      "fr": "Runtime requis pour les apps Windows .NET 8",
      "tr": "Modern .NET 8 Windows uygulamaları için gerekli",
      "es": "Entorno necesario para apps modernas de .NET 8"
    },
    "popular": true
  },
  {
    "id": "temurin@21",
    "name": "Java 21 (Temurin JRE)",
    "category": "runtimes",
    "brewType": "cask",
    "icon": "openjdk",
    "domain": "adoptium.net",
    "color": "#EA2D2E",
    "desc": {
      "ar": "بيئة جافا مفتوحة المصدر لتشغيل ماينكرافت وتطبيقات Java",
      "en": "Open-source Java 21 runtime for apps & Minecraft",
      "fr": "Environnement Java 21 libre pour apps et Minecraft",
      "tr": "Uygulamalar ve Minecraft için açık kaynak Java 21",
      "es": "Entorno Java 21 libre para apps y Minecraft"
    }
  },
  {
    "id": "arc",
    "name": "Arc Browser",
    "category": "browsers",
    "brewType": "cask",
    "icon": "arc",
    "domain": "arc.net",
    "color": "#4F46E5",
    "desc": {
      "ar": "متصفح حديث بتنظيم مساحات عمل وتبويبات جانبية ذكية",
      "en": "Modern workspace browser with clean vertical tabs",
      "fr": "Navigateur moderne avec espaces de travail fluides",
      "tr": "Çalışma alanlı ve dikey sekmeli modern tarayıcı",
      "es": "Navegador moderno con espacios de trabajo y pestañas"
    },
    "popular": true
  },
  {
    "id": "modrinth",
    "name": "Modrinth App",
    "category": "gaming",
    "brewType": "cask",
    "icon": "modrinth",
    "domain": "modrinth.com",
    "color": "#1BD96A",
    "desc": {
      "ar": "مشغل حديث وسريع لتنزيل مودات وحزم ماينكرافت",
      "en": "Modern open-source launcher for Minecraft mods",
      "fr": "Lanceur moderne pour installer des mods Minecraft",
      "tr": "Minecraft modları için modern açık kaynak başlatıcı",
      "es": "Lanzador moderno para instalar mods de Minecraft"
    }
  },
  {
    "id": "godot",
    "name": "Godot Engine",
    "category": "dev",
    "brewType": "cask",
    "icon": "godotengine",
    "domain": "godotengine.org",
    "color": "#478CBF",
    "desc": {
      "ar": "محرك ألعاب مجاني ومفتوح المصدر ثنائي وثلاثي الأبعاد",
      "en": "Free open-source 2D & 3D game engine",
      "fr": "Moteur de jeu 2D et 3D libre et gratuit",
      "tr": "Ücretsiz açık kaynak 2D ve 3D oyun motoru",
      "es": "Motor de videojuegos 2D y 3D libre y gratuito"
    },
    "popular": true
  },
  {
    "id": "unity-hub",
    "name": "Unity Hub",
    "category": "dev",
    "brewType": "cask",
    "icon": "unity",
    "domain": "unity.com",
    "color": "#222C37",
    "desc": {
      "ar": "إدارة إصدارات ومشاريع محرك الألعاب Unity",
      "en": "Manage Unity game engine versions and projects",
      "fr": "Gérez vos versions et projets du moteur Unity",
      "tr": "Unity oyun motoru sürümlerini ve projelerini yönetin",
      "es": "Gestiona versiones y proyectos del motor Unity"
    }
  },
  {
    "id": "mysqlworkbench",
    "name": "MySQL Workbench",
    "category": "dev",
    "brewType": "cask",
    "icon": "mysql",
    "domain": "mysql.com",
    "color": "#4479A1",
    "desc": {
      "ar": "أداة تصميم وإدارة قواعد بيانات MySQL بواجهة مرئية",
      "en": "Visual database design & admin tool for MySQL",
      "fr": "Outil visuel de gestion de bases de données MySQL",
      "tr": "MySQL için görsel veritabanı tasarım ve yönetim aracı",
      "es": "Herramienta visual para diseñar y gestionar MySQL"
    }
  },
  {
    "id": "xampp",
    "name": "XAMPP",
    "category": "dev",
    "brewType": "cask",
    "icon": "xampp",
    "domain": "apachefriends.org",
    "color": "#FB7A24",
    "desc": {
      "ar": "خادم محلي متكامل لتشغيل PHP و Apache و MariaDB",
      "en": "Local Apache, PHP & MariaDB development server",
      "fr": "Serveur local complet Apache, PHP et MariaDB",
      "tr": "Apache, PHP ve MariaDB için yerel geliştirme sunucusu",
      "es": "Servidor local completo con Apache, PHP y MariaDB"
    }
  },
  {
    "id": "filezilla",
    "name": "FileZilla",
    "category": "dev",
    "brewType": "cask",
    "icon": "filezilla",
    "domain": "filezilla-project.org",
    "color": "#BF0000",
    "desc": {
      "ar": "رفع وإدارة ملفات السيرفر عبر FTP و SFTP بسرعة",
      "en": "Fast cross-platform FTP & SFTP file manager",
      "fr": "Client FTP et SFTP rapide pour vos serveurs",
      "tr": "Sunucular için hızlı FTP ve SFTP dosya yöneticisi",
      "es": "Cliente FTP y SFTP rápido para gestionar servidores"
    }
  },
  {
    "id": "virtualbox",
    "name": "VirtualBox",
    "category": "dev",
    "brewType": "cask",
    "icon": "virtualbox",
    "domain": "virtualbox.org",
    "color": "#183A61",
    "desc": {
      "ar": "تشغيل أنظمة لينكس وويندوز كأجهزة وهمية مجاناً",
      "en": "Free virtual machine software for Linux & Windows",
      "fr": "Logiciel gratuit de machines virtuelles",
      "tr": "Linux ve Windows için ücretsiz sanal makine yazılımı",
      "es": "Software gratuito de máquinas virtuales"
    }
  },
  {
    "id": "anki",
    "name": "Anki",
    "category": "productivity",
    "brewType": "cask",
    "icon": "anki",
    "domain": "apps.ankiweb.net",
    "color": "#0284C7",
    "desc": {
      "ar": "بطاقات استذكار ذكية بالتكرار المتباعد للدراسة والجامعة",
      "en": "Smart spaced-repetition flashcards for studying",
      "fr": "Cartes mémoire intelligentes pour réviser efficacement",
      "tr": "Ders ve sınavlar için akıllı aralıklı tekrar kartları",
      "es": "Tarjetas inteligentes de estudio por repetición"
    },
    "popular": true
  },
  {
    "id": "calibre",
    "name": "Calibre",
    "category": "productivity",
    "brewType": "cask",
    "icon": "calibreweb",
    "domain": "calibre-ebook.com",
    "color": "#EA580C",
    "desc": {
      "ar": "مكتبة متكاملة لقراءة وتحويل الكتب الإلكترونية EPUB/PDF",
      "en": "Complete e-book library manager and format converter",
      "fr": "Bibliothèque complète et convertisseur d'e-books",
      "tr": "Kapsamlı e-kitap kütüphanesi ve format dönüştürücü",
      "es": "Gestor completo de biblioteca y conversor de e-books"
    }
  },
  {
    "id": "zotero",
    "name": "Zotero",
    "category": "productivity",
    "brewType": "cask",
    "icon": "zotero",
    "domain": "zotero.org",
    "color": "#CC2936",
    "desc": {
      "ar": "تنظيم الأبحاث الجامعية والمراجع العلمية وملفات PDF",
      "en": "Research assistant for academic papers & citations",
      "fr": "Assistant de recherche pour références et PDF",
      "tr": "Akademik makale ve kaynakça düzenleme asistanı",
      "es": "Asistente de investigación para citas y PDFs"
    }
  },
  {
    "id": "raycast",
    "name": "Raycast",
    "category": "utilities",
    "brewType": "cask",
    "icon": "raycast",
    "domain": "raycast.com",
    "color": "#FF6363",
    "popular": true,
    "desc": {
      "ar": "أفضل بديل خارق لـ Spotlight لتشغيل البرامج والاختصارات",
      "en": "Blazingly fast Spotlight replacement for macOS",
      "fr": "Remplaçant ultra-rapide de Spotlight pour macOS",
      "tr": "macOS için ışık hızında Spotlight alternatifi",
      "es": "El mejor reemplazo ultrarrápido de Spotlight para Mac"
    }
  },
  {
    "id": "rectangle",
    "name": "Rectangle",
    "category": "utilities",
    "brewType": "cask",
    "icon": "apple",
    "domain": "rectangleapp.com",
    "color": "#4F46E5",
    "popular": true,
    "desc": {
      "ar": "تقسيم وترتيب النوافذ على ماك باختصارات الكيبورد بسهولة",
      "en": "Snap and arrange macOS windows with shortcuts",
      "fr": "Organisez vos fenêtres macOS au clavier facilement",
      "tr": "macOS pencerelerini kısayollarla hızla hizalayın",
      "es": "Organiza y ajusta ventanas en macOS con atajos"
    }
  },
  {
    "id": "iina",
    "name": "IINA",
    "category": "media",
    "brewType": "cask",
    "icon": "iina",
    "domain": "iina.io",
    "color": "#0EA5E9",
    "popular": true,
    "desc": {
      "ar": "أجمل وأسرع مشغل فيديو مصمم خصيصاً لنظام macOS",
      "en": "The modern open-source media player built for macOS",
      "fr": "Le lecteur vidéo moderne conçu pour macOS",
      "tr": "macOS için özel tasarlanmış modern video oynatıcı",
      "es": "El reproductor de video moderno creado para macOS"
    }
  },
  {
    "id": "iterm2",
    "name": "iTerm2",
    "category": "dev",
    "brewType": "cask",
    "icon": "iterm2",
    "domain": "iterm2.com",
    "color": "#1E293B",
    "popular": true,
    "desc": {
      "ar": "أفضل طرفية Terminal احترافية للمبرمجين على أجهزة ماك",
      "en": "Feature-rich terminal replacement for macOS devs",
      "fr": "Terminal avancé incontournable pour développeurs Mac",
      "tr": "macOS geliştiricileri için en güçlü terminal uygulaması",
      "es": "La terminal profesional favorita para programadores Mac"
    }
  },
  {
    "id": "warp",
    "name": "Warp Terminal",
    "category": "dev",
    "brewType": "cask",
    "icon": "warp",
    "domain": "warp.dev",
    "color": "#01A4FF",
    "popular": true,
    "desc": {
      "ar": "طرفية عصرية سريعة مدعومة بالذكاء الاصطناعي على ماك",
      "en": "Modern Rust-based terminal with AI workflows",
      "fr": "Terminal moderne rapide avec assistance IA intégrée",
      "tr": "Yapay zeka destekli modern ve hızlı terminal",
      "es": "Terminal moderno y veloz con asistencia de IA"
    }
  },
  {
    "id": "appcleaner",
    "name": "AppCleaner",
    "category": "utilities",
    "brewType": "cask",
    "icon": "trash",
    "domain": "freemacsoft.net",
    "color": "#EF4444",
    "popular": true,
    "desc": {
      "ar": "إزالة تطبيقات ماك مع جميع ملفاتها المخفية وبقاياها مجاناً",
      "en": "Thoroughly uninstall Mac apps and all leftover files",
      "fr": "Désinstallez proprement les apps Mac et leurs résidus",
      "tr": "Mac uygulamalarını tüm kalıntılarıyla temizce kaldırın",
      "es": "Desinstala apps de Mac borrando todos sus residuos"
    }
  },
  {
    "id": "keka",
    "name": "Keka",
    "category": "utilities",
    "brewType": "cask",
    "icon": "archive",
    "domain": "keka.io",
    "color": "#F59E0B",
    "popular": true,
    "desc": {
      "ar": "أقوى برنامج لضغط وفك ضغط ملفات RAR و 7z و ZIP على ماك",
      "en": "Powerful macOS file archiver for 7z, RAR & ZIP",
      "fr": "Archiveur puissant macOS pour 7z, RAR et ZIP",
      "tr": "macOS için güçlü 7z, RAR ve ZIP arşiv yöneticisi",
      "es": "Potente compresor para macOS (7z, RAR y ZIP)"
    }
  },
  {
    "id": "stats",
    "name": "Stats",
    "category": "utilities",
    "brewType": "cask",
    "icon": "activity",
    "domain": "github.com/exelban/stats",
    "color": "#10B981",
    "popular": true,
    "desc": {
      "ar": "مراقبة حرارة المعالج والرام والبطارية في شريط ماك العلوي",
      "en": "System monitor for CPU, RAM & battery in menu bar",
      "fr": "Moniteur CPU, RAM et batterie dans la barre de menu",
      "tr": "Menü çubuğunda CPU, RAM ve pil izleme aracı",
      "es": "Monitor de CPU, RAM y batería en la barra superior"
    }
  },
  {
    "id": "alt-tab",
    "name": "AltTab",
    "category": "utilities",
    "brewType": "cask",
    "icon": "layers",
    "domain": "alt-tab-macos.netlify.app",
    "color": "#6366F1",
    "desc": {
      "ar": "جلب ميزة التبديل بين النوافذ Alt+Tab مثل ويندوز إلى ماك",
      "en": "Brings Windows-style Alt-Tab window switcher to Mac",
      "fr": "Apporte le sélecteur de fenêtres Alt-Tab sur macOS",
      "tr": "Windows tarzı Alt-Tab pencere geçişini Mac'e getirir",
      "es": "Trae el selector de ventanas Alt-Tab de Windows a Mac"
    }
  },
  {
    "id": "maccy",
    "name": "Maccy",
    "category": "utilities",
    "brewType": "cask",
    "icon": "clipboard",
    "domain": "maccy.app",
    "color": "#0284C7",
    "desc": {
      "ar": "مدير حافظة Clipboard خفيف وسريع لحفظ كل ما تنسخه",
      "en": "Lightweight open-source clipboard manager for macOS",
      "fr": "Gestionnaire de presse-papiers léger pour macOS",
      "tr": "macOS için hafif açık kaynak pano yöneticisi",
      "es": "Gestor de portapapeles ligero para macOS"
    }
  },
  {
    "id": "mos",
    "name": "Mos",
    "category": "utilities",
    "brewType": "cask",
    "icon": "mouse",
    "domain": "mos.caldis.me",
    "color": "#14B8A6",
    "desc": {
      "ar": "تنعيم حركة عجلة الماوس الخارجية وفصل اتجاهها عن التراكباد",
      "en": "Smooth scrolling & independent direction for Mac mice",
      "fr": "Défilement fluide et inversé pour souris sur Mac",
      "tr": "Harici fareler için pürüzsüz kaydırma ve yön ayarı",
      "es": "Desplazamiento suave para ratones externos en Mac"
    }
  },
  {
    "id": "hiddenbar",
    "name": "Hidden Bar",
    "category": "utilities",
    "brewType": "cask",
    "icon": "eye",
    "domain": "github.com/dwarvesf/hidden",
    "color": "#64748B",
    "desc": {
      "ar": "إخفاء وترتيب الأيقونات الكثيرة في شريط القوائم العلوي",
      "en": "Hide clutter and organize your macOS menu bar icons",
      "fr": "Masquez et organisez les icônes de la barre de menu",
      "tr": "macOS menü çubuğundaki fazla simgeleri gizleyin",
      "es": "Oculta y organiza los iconos de la barra de menú"
    }
  },
  {
    "id": "karabiner-elements",
    "name": "Karabiner-Elements",
    "category": "utilities",
    "brewType": "cask",
    "icon": "keyboard",
    "domain": "karabiner-elements.pqrs.org",
    "color": "#334155",
    "desc": {
      "ar": "تخصيص وإعادة برمجة أزرار لوحة المفاتيح على نظام ماك",
      "en": "Powerful keyboard customizer and remapper for macOS",
      "fr": "Personnalisation avancée du clavier sur macOS",
      "tr": "macOS için gelişmiş klavye tuş özelleştirici",
      "es": "Potente personalizador de teclas para macOS"
    }
  },
  {
    "id": "aldente",
    "name": "AlDente",
    "category": "utilities",
    "brewType": "cask",
    "icon": "battery",
    "domain": "apphousekitchen.com",
    "color": "#16A34A",
    "popular": true,
    "desc": {
      "ar": "حماية بطارية ماك بوك عبر تحديد نسبة الشحن القصوى 80%",
      "en": "Extend MacBook battery health with charge limits",
      "fr": "Protégez la batterie MacBook en limitant la charge",
      "tr": "Şarj sınırı ile MacBook pil ömrünü koruyun",
      "es": "Cuida la batería del MacBook limitando la carga"
    }
  },
  {
    "id": "shottr",
    "name": "Shottr",
    "category": "creative",
    "brewType": "cask",
    "icon": "camera",
    "domain": "shottr.cc",
    "color": "#7C3AED",
    "popular": true,
    "desc": {
      "ar": "أداة فائقة السرعة للقطات الشاشة الطويلة والتعليق و OCR",
      "en": "Tiny, fast screenshot, scrolling capture & OCR app",
      "fr": "Capture d'écran rapide, défilement et OCR pour Mac",
      "tr": "Hızlı ekran görüntüsü, kaydırmalı çekim ve OCR",
      "es": "Capturas de pantalla ultrarrápidas, scroll y OCR"
    }
  },
  {
    "id": "whisky",
    "name": "Whisky",
    "category": "gaming",
    "brewType": "cask",
    "icon": "gamepad",
    "domain": "getwhisky.app",
    "color": "#D97706",
    "desc": {
      "ar": "تشغيل ألعاب وبرامج ويندوز على معالجات Apple Silicon",
      "en": "Run Windows games & apps on Apple Silicon Macs",
      "fr": "Lancez des jeux Windows sur Mac Apple Silicon",
      "tr": "Apple Silicon Mac'lerde Windows oyunlarını çalıştırın",
      "es": "Ejecuta juegos y apps de Windows en Mac Apple Silicon"
    }
  },
  {
    "id": "orbstack",
    "name": "OrbStack",
    "category": "dev",
    "brewType": "cask",
    "icon": "docker",
    "domain": "orbstack.dev",
    "color": "#6366F1",
    "desc": {
      "ar": "بديل فائق السرعة وخفيف لـ Docker ولينكس على ماك",
      "en": "Fast, light Docker containers & Linux VMs on Mac",
      "fr": "Alternative ultra-rapide à Docker et Linux sur Mac",
      "tr": "Mac'te Docker ve Linux için süper hızlı alternatif",
      "es": "Alternativa ultraligera y veloz a Docker en Mac"
    }
  },
  {
    "id": "zed",
    "name": "Zed Editor",
    "category": "dev",
    "brewType": "cask",
    "icon": "zedindustries",
    "domain": "zed.dev",
    "color": "#084CCF",
    "desc": {
      "ar": "محرر أكواد حديث فائق السرعة مكتوب بلغة Rust",
      "en": "Next-gen high-performance code editor built in Rust",
      "fr": "Éditeur de code nouvelle génération écrit en Rust",
      "tr": "Rust ile yazılmış yeni nesil yüksek hızlı kod editörü",
      "es": "Editor de código ultrarrápido de nueva generación"
    }
  },
  {
    "id": "utm",
    "name": "UTM",
    "category": "dev",
    "brewType": "cask",
    "icon": "qemu",
    "domain": "mac.getutm.app",
    "color": "#2563EB",
    "desc": {
      "ar": "تشغيل أنظمة ويندوز ولينكس الوهمية بسلاسة على ماك",
      "en": "Run Windows & Linux virtual machines on Apple Silicon",
      "fr": "Machines virtuelles Windows et Linux sur macOS",
      "tr": "Apple Silicon Mac'te Windows ve Linux sanal makineleri",
      "es": "Máquinas virtuales Windows y Linux en Apple Silicon"
    }
  },
  {
    "id": "lulu",
    "name": "LuLu Firewall",
    "category": "security",
    "brewType": "cask",
    "icon": "shield",
    "domain": "objective-see.org",
    "color": "#0F766E",
    "desc": {
      "ar": "جدار ناري مجاني ومفتوح المصدر لمراقبة اتصالات ماك",
      "en": "Free open-source macOS firewall blocking unknown traffic",
      "fr": "Pare-feu macOS gratuit et open-source",
      "tr": "macOS için ücretsiz açık kaynak güvenlik duvarı",
      "es": "Cortafuegos gratuito y libre para macOS"
    }
  },
  {
    "id": "ffmpeg",
    "name": "FFmpeg",
    "category": "runtimes",
    "brewType": "formula",
    "icon": "ffmpeg",
    "domain": "ffmpeg.org",
    "color": "#007808",
    "popular": true,
    "desc": {
      "ar": "المكتبة الأساسية لتحويل ومعالجة الصوت والفيديو عبر الطرفية",
      "en": "Essential CLI engine for audio & video processing",
      "fr": "Moteur CLI essentiel pour traitement audio et vidéo",
      "tr": "Ses ve video işleme için temel komut satırı motoru",
      "es": "Motor CLI esencial para procesar audio y video"
    }
  },
  {
    "id": "wget",
    "name": "wget & curl tools",
    "category": "runtimes",
    "brewType": "formula",
    "icon": "gnu",
    "domain": "gnu.org",
    "color": "#475569",
    "desc": {
      "ar": "أداة سطر الأوامر الأساسية لتحميل الملفات من الإنترنت",
      "en": "Essential command-line downloader for macOS Terminal",
      "fr": "Outil en ligne de commande essentiel pour télécharger",
      "tr": "Terminal üzerinden dosya indirmek için temel araç",
      "es": "Herramienta esencial de descarga en Terminal"
    }
  }
]
};

window.ONETAP_PRESETS = {
  "windows": [
    {
      "id": "essential",
      "icon": "sparkles",
      "apps": [
        "Google.Chrome",
        "Brave.Brave",
        "7zip.7zip",
        "VideoLAN.VLC",
        "voidtools.Everything",
        "Microsoft.PowerToys",
        "LocalSend.LocalSend",
        "Adobe.Acrobat.Reader.64-bit",
        "Microsoft.VCRedist.2015+.x64",
        "Microsoft.DirectX"
      ]
    },
    {
      "id": "gaming",
      "icon": "gamepad",
      "apps": [
        "Valve.Steam",
        "EpicGames.EpicGamesLauncher",
        "Discord.Discord",
        "Nvidia.NvidiaApp",
        "Guru3D.Afterburner",
        "OBSProject.OBSStudio",
        "Opera.OperaGX",
        "Microsoft.VCRedist.2015+.x64",
        "Microsoft.VCRedist.2015+.x86",
        "Microsoft.DirectX"
      ]
    },
    {
      "id": "developer",
      "icon": "code",
      "apps": [
        "Microsoft.VisualStudioCode",
        "Git.Git",
        "Python.Python.3.13",
        "OpenJS.NodeJS.LTS",
        "GitHub.GitHubDesktop",
        "Microsoft.WindowsTerminal",
        "Microsoft.PowerShell",
        "Notepad++.Notepad++",
        "Postman.Postman",
        "Docker.DockerDesktop"
      ]
    },
    {
      "id": "creator",
      "icon": "palette",
      "apps": [
        "OBSProject.OBSStudio",
        "ByteDance.CapCut",
        "BlenderFoundation.Blender",
        "Figma.Figma",
        "GIMP.GIMP",
        "Audacity.Audacity",
        "ShareX.ShareX",
        "HandBrake.HandBrake",
        "VideoLAN.VLC"
      ]
    }
  ],
  "macos": [
    {
      "id": "essential",
      "icon": "sparkles",
      "apps": [
        "google-chrome",
        "brave-browser",
        "raycast",
        "rectangle",
        "iina",
        "keka",
        "appcleaner",
        "stats",
        "localsend",
        "aldente"
      ]
    },
    {
      "id": "gaming",
      "icon": "gamepad",
      "apps": [
        "steam",
        "epic-games",
        "discord",
        "opera-gx",
        "whisky",
        "obs",
        "heroic",
        "prismlauncher"
      ]
    },
    {
      "id": "developer",
      "icon": "code",
      "apps": [
        "visual-studio-code",
        "cursor",
        "iterm2",
        "warp",
        "git",
        "python@3.13",
        "node",
        "orbstack",
        "postman",
        "github"
      ]
    },
    {
      "id": "creator",
      "icon": "palette",
      "apps": [
        "obs",
        "capcut",
        "blender",
        "figma",
        "shottr",
        "gimp",
        "audacity",
        "handbrake",
        "iina"
      ]
    }
  ]
};
