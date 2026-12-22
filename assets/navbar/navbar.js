fetch("/assets/navbar/navbar.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("navbar-container").innerHTML = data;

        const navbar = document.getElementById('navbar');
        const menuToggle = document.getElementById('menu-toggle');
        const navLinks = document.getElementById('nav-links');

        // Récupération dynamique des couleurs depuis les variables CSS de la page
        const rootStyles = getComputedStyle(document.documentElement);
        const topThemeColor = rootStyles.getPropertyValue('--nb-top-theme').trim() || '#d7f1e0';
        const scrollThemeColor = rootStyles.getPropertyValue('--nb-scroll-theme').trim() || '#e0ffd6';

        let themeColorMeta = document.querySelector('meta[name="theme-color"]');
        if (!themeColorMeta) {
            themeColorMeta = document.createElement('meta');
            themeColorMeta.setAttribute('name', 'theme-color');
            document.head.appendChild(themeColorMeta);
        }
        themeColorMeta.setAttribute('content', topThemeColor);

        // Détection automatique de la page active
        const currentPath = window.location.pathname.split("/").pop() || "index.html";
        navLinks.querySelectorAll("a").forEach(link => {
            if (link.getAttribute("href") === currentPath) {
                link.classList.add("active");
            }
        });

        // Gestion du scroll
        const handleScroll = () => {
            if (window.scrollY > 20) {
                navbar.classList.add('scrolled');
                themeColorMeta.setAttribute('content', scrollThemeColor);
            } else {
                navbar.classList.remove('scrolled');
                themeColorMeta.setAttribute('content', topThemeColor);
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        // Ouverture / fermeture menu mobile
        if (menuToggle && navLinks) {
            menuToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                const isOpen = navLinks.classList.toggle('active');
                menuToggle.classList.toggle('open', isOpen);
                menuToggle.setAttribute('aria-expanded', isOpen);
            });

            // Fermer le menu si clic à l'extérieur
            document.addEventListener('click', (e) => {
                if (!navbar.contains(e.target) && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    menuToggle.classList.remove('open');
                    menuToggle.setAttribute('aria-expanded', 'false');
                }
            });
        }
    })
    .catch(err => console.error("Erreur de chargement de la navbar :", err));