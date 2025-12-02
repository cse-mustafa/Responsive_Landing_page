const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');

        mobileMenuButton.addEventListener('click', () => {
            // Toggle visibility on click
            if (mobileMenu.style.display === 'block') {
                mobileMenu.style.display = 'none';
            } else {
                mobileMenu.style.display = 'block';
            }
        });

        // Hide menu when link is clicked
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (mobileMenu.style.display === 'block') {
                    mobileMenu.style.display = 'none';
                }
            });
        });

        // Auto-hide menu on desktop resize
        window.addEventListener('resize', () => {
            if (window.innerWidth >= 768) {
                mobileMenu.style.display = 'none';
            }
        });

  // Dynamic Year Update in Footer
const now = document.getElementById("dynamic_year");
now.textContent = new Date().getFullYear();