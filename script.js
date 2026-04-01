document.addEventListener("DOMContentLoaded", () => {
    
    // --- Dark Mode Toggle ---
    const themeToggleBtn = document.getElementById('themeToggle');
    const rootEl = document.documentElement;
    const savedTheme = localStorage.getItem('theme');
    
    if(savedTheme === 'dark') {
        rootEl.setAttribute('data-theme', 'dark');
        if(themeToggleBtn) themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }

    if(themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            let currentTheme = rootEl.getAttribute('data-theme');
            if(currentTheme === 'dark') {
                rootEl.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
            } else {
                rootEl.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
            }
        });
    }

    // --- Particles.js Initialization ---
    if (typeof particlesJS !== 'undefined') {
        particlesJS("particles-js", {
            "particles": {
                "number": { "value": window.innerWidth < 768 ? 20 : 40, "density": { "enable": true, "value_area": 800 } },
                "color": { "value": "#64748b" },
                "shape": { "type": "circle" },
                "opacity": { "value": 0.3, "random": false },
                "size": { "value": 3, "random": true },
                "line_linked": { "enable": true, "distance": 150, "color": "#94a3b8", "opacity": 0.2, "width": 1 },
                "move": { "enable": true, "speed": 1.5, "direction": "none", "out_mode": "out" }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": { "onhover": { "enable": window.innerWidth > 768, "mode": "grab" }, "onclick": { "enable": true, "mode": "push" }, "resize": true },
            },
            "retina_detect": true
        });
    }

    // --- Typed.js Initialization ---
    if (typeof Typed !== 'undefined' && document.querySelector('.typed-text')) {
        new Typed('.typed-text', {
            strings: ['Personal Loans', 'Business Loans', 'Gold Loans', 'Instant Credit'],
            typeSpeed: 60, backSpeed: 40, backDelay: 2000, startDelay: 500, loop: true
        });
    }

    // --- Number Count-up Animation ---
    const counters = document.querySelectorAll('.stat-number');
    const animateCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText.replace(/,/g, '');
                const inc = target / 200;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc).toLocaleString('en-IN');
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target.toLocaleString('en-IN');
                }
            };
            updateCount();
        });
    };

    const statsSection = document.querySelector('.stats-section');
    if(statsSection && counters.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            if(entries[0].isIntersecting) {
                animateCounters();
                observer.unobserve(statsSection);
            }
        }, { threshold: 0.3 });
        observer.observe(statsSection);
    }

    // --- AOS Optimization for Mobile ---
    if(typeof AOS !== 'undefined') {
        AOS.init({ 
            duration: 800, 
            once: true, 
            offset: window.innerWidth < 768 ? 20 : 100, // Mobile offset much smaller
            easing: 'ease-out-cubic' 
        });
    }

    // --- Vanilla-Tilt ---
    if(typeof VanillaTilt !== 'undefined' && window.innerWidth > 768) {
        VanillaTilt.init(document.querySelectorAll("[data-tilt]"), { max: 10, speed: 400, glare: true, "max-glare": 0.1 });
    }

    // --- Swiper for Testimonials ---
    if(typeof Swiper !== 'undefined') {
        new Swiper('.swiper-container', {
            slidesPerView: 1, spaceBetween: 20, loop: true,
            autoplay: { delay: 4000, disableOnInteraction: false },
            pagination: { el: '.swiper-pagination', clickable: true },
            breakpoints: { 768: { slidesPerView: 2, spaceBetween: 40 } }
        });
    }

    // --- Navbar Scroll & Drawer Menu Overlay ---
    const header = document.querySelector('header');
    const progressBar = document.getElementById('progressBar');
    
    window.addEventListener('scroll', () => {
        // Sticky Header logic
        if (window.scrollY > 50) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
        
        // Scroll Progress logic
        if(progressBar) {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + "%";
        }
    });

    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const menuOverlay = document.getElementById('menuOverlay');
    
    const closeMenu = () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
        menuOverlay.classList.remove('active');
    }

    const openMenu = () => {
        navLinks.classList.add('active');
        hamburger.classList.add('active');
        menuOverlay.classList.add('active');
    }

    if (hamburger && navLinks && menuOverlay) {
        hamburger.addEventListener('click', () => {
            if(navLinks.classList.contains('active')) closeMenu();
            else openMenu();
        });
        menuOverlay.addEventListener('click', closeMenu);
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // --- Magnetic Buttons Physics ---
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    if (window.innerWidth > 992) { // Only bind magnetic effect on desktop
        magneticBtns.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const position = btn.getBoundingClientRect();
                const x = e.pageX - position.left - position.width / 2;
                const y = e.pageY - position.top - position.height / 2;
                btn.style.transform = `translate(${x * 0.3}px, ${y * 0.5}px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0px, 0px)';
            });
        });
    }

    // --- Loan EMI Calculator ---
    const loanAmountInput = document.getElementById('loanAmount');
    const loanTenureInput = document.getElementById('loanTenure');
    const interestRateInput = document.getElementById('interestRate');
    
    function calculateEMI() {
        if(!loanAmountInput) return;
        let p = parseFloat(loanAmountInput.value);
        let r = parseFloat(interestRateInput.value) / 12 / 100;
        let n = parseFloat(loanTenureInput.value);
        
        document.getElementById('amountVal').textContent = '₹ ' + p.toLocaleString('en-IN');
        document.getElementById('tenureVal').textContent = n + ' Months';
        document.getElementById('rateVal').textContent = (parseFloat(interestRateInput.value)).toFixed(1) + '%';
        
        let emi = p * r * (Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        let totalAmount = emi * n;
        let totalInterest = totalAmount - p;
        
        document.getElementById('emiResult').textContent = '₹ ' + Math.round(emi).toLocaleString('en-IN');
        document.getElementById('principalResult').textContent = '₹ ' + Math.round(p).toLocaleString('en-IN');
        document.getElementById('totalInterestResult').textContent = '₹ ' + Math.round(totalInterest).toLocaleString('en-IN');
        document.getElementById('totalAmountResult').textContent = '₹ ' + Math.round(totalAmount).toLocaleString('en-IN');
    }

    if(loanAmountInput) {
        [loanAmountInput, loanTenureInput, interestRateInput].forEach(inp => inp.addEventListener('input', calculateEMI));
        calculateEMI();
    }

    // --- Multi-Step Form Wizard ---
    const wizardForm = document.getElementById('wizardForm');
    const steps = document.querySelectorAll('.wizard-step');
    const indicators = document.querySelectorAll('.step-indicator');
    const progressLine = document.getElementById('progressLine');
    let currentStep = 0;

    function updateWizard(stepIndex) {
        steps.forEach((step, index) => {
            if(index === stepIndex) step.classList.add('active');
            else step.classList.remove('active');
            
            if(index < stepIndex) {
                indicators[index].classList.add('completed');
                indicators[index].classList.remove('active');
                indicators[index].innerHTML = '<i class="fas fa-check"></i>';
            } else if (index === stepIndex) {
                indicators[index].classList.add('active');
                indicators[index].classList.remove('completed');
                indicators[index].innerHTML = index + 1;
            } else {
                indicators[index].classList.remove('active', 'completed');
                indicators[index].innerHTML = index + 1;
            }
        });
        if(progressLine) progressLine.style.width = (stepIndex / (steps.length - 1)) * 100 + '%';
    }

    if(wizardForm) {
        document.querySelectorAll('.btn-next').forEach(btn => {
            btn.addEventListener('click', () => {
                const inputs = steps[currentStep].querySelectorAll('input[required], select[required]');
                let valid = true;
                inputs.forEach(inp => {
                    if(!inp.checkValidity()) { inp.reportValidity(); valid = false; }
                });
                if(valid && currentStep < steps.length - 1) {
                    currentStep++;
                    updateWizard(currentStep);
                }
            });
        });
        document.querySelectorAll('.btn-prev').forEach(btn => {
            btn.addEventListener('click', () => {
                if(currentStep > 0) { currentStep--; updateWizard(currentStep); }
            });
        });

        const modalOverlay = document.getElementById('successModal');
        const modalClose = document.getElementById('closeModalBtn');
        const closeModal = () => modalOverlay.classList.remove('active');
        
        if(modalClose) modalClose.addEventListener('click', closeModal);
        if(modalOverlay) modalOverlay.addEventListener('click', (e) => { if(e.target === modalOverlay) closeModal(); });

        wizardForm.addEventListener('submit', function(e) {
            e.preventDefault();
            modalOverlay.classList.add('active');
            setTimeout(() => {
                wizardForm.reset();
                currentStep = 0;
                updateWizard(0);
            }, 600);
        });
        updateWizard(0);
    }
});
