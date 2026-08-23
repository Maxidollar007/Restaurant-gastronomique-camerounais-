const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15
        };
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, observerOptions);
        document.querySelectorAll('.reveal').forEach(element => {
            observer.observe(element);
        });
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.style.padding = '12px 8%';
                navbar.style.background = 'rgba(13, 12, 10, 0.95)';
            } else {
                navbar.style.padding = '20px 8%';
                navbar.style.background = 'rgba(13, 12, 10, 0.85)';
            }
        });