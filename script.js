document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. LOADING SCREEN
       ========================================================================== */
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        // Add a slight delay for a smoother premium entrance
        setTimeout(() => {
            loader.classList.add('loader-hidden');
        }, 1000);
    });

    // Fallback if window load takes too long
    setTimeout(() => {
        if (!loader.classList.contains('loader-hidden')) {
            loader.classList.add('loader-hidden');
        }
    }, 4000);


    /* ==========================================================================
       2. FIXED NAVBAR & MOBILE MENU
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const navLinksLinks = document.querySelectorAll('.nav-link');

    // Scroll Navbar Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    // Toggle Mobile Menu
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close Mobile Menu on Link Click
    navLinksLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });


    /* ==========================================================================
       3. SCROLL REVEAL ANIMATION (Intersection Observer)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Unobserve once revealed to keep layout light
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null, // viewport
        threshold: 0.15, // 15% of the element is visible
        rootMargin: '0px 0px -50px 0px' // offset bottom trigger point slightly
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* ==========================================================================
       4. BACK TO TOP BUTTON
       ========================================================================== */
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    /* ==========================================================================
       5. FAQ ACCORDION
       ========================================================================== */
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const faqItem = btn.parentElement;
            const faqAnswer = faqItem.querySelector('.faq-answer');
            const isActive = faqItem.classList.contains('active');

            // Close all open items first for a clean single-accordion feel
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-answer').style.maxHeight = null;
            });

            if (!isActive) {
                faqItem.classList.add('active');
                // Dynamically set height to trigger CSS transition
                faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px';
            }
        });
    });


    /* ==========================================================================
       6. INTERACTIVE CALCULATOR & CAKE VISUALIZER
       ========================================================================== */
    const calcFlavor = document.getElementById('calc-flavor');
    const calcSize = document.getElementById('calc-size');
    const calcPriceText = document.getElementById('calc-price');
    const calcOrderBtn = document.getElementById('calc-order-btn');
    
    // Cake visualizer tiers
    const tier1 = document.getElementById('cake-tier-1');
    const tier2 = document.getElementById('cake-tier-2');
    const tier3 = document.getElementById('cake-tier-3');
    
    // Spec bubbles
    const specDia = document.getElementById('spec-dia');
    const specSlices = document.getElementById('spec-slices');

    // Price and details mapping
    const pricingSpecs = {
        'p': { price: 95, label: 'Pequeno', desc: '1kg', dia: '15 cm', slices: '10 fatias', tiers: 1 },
        'm': { price: 165, label: 'Médio', desc: '2kg', dia: '20 cm', slices: '20 fatias', tiers: 2 },
        'g': { price: 245, label: 'Grande', desc: '3kg', dia: '25 cm', slices: '35 fatias', tiers: 2 },
        'prem': { price: 420, label: 'Premium', desc: '5kg', dia: '28 cm (2 andares)', slices: '60 fatias', tiers: 3 }
    };

    function updateCalculator() {
        const selectedSize = calcSize.value;
        const spec = pricingSpecs[selectedSize];
        const selectedFlavor = calcFlavor.value;

        // Update price text
        calcPriceText.textContent = `R$ ${spec.price.toFixed(2).replace('.', ',')}`;

        // Update specs bubbles
        specDia.textContent = spec.dia;
        specSlices.textContent = spec.slices;

        // Reset visual tiers
        tier1.style.opacity = '1';
        tier2.style.opacity = '0';
        tier3.style.opacity = '0';
        tier2.style.transform = 'scale(0.8)';
        tier3.style.transform = 'scale(0.8)';

        // Animate visual tiers based on selection
        if (spec.tiers >= 2) {
            tier2.style.opacity = '1';
            tier2.style.transform = 'scale(1)';
        }
        if (spec.tiers === 3) {
            tier3.style.opacity = '1';
            tier3.style.transform = 'scale(1)';
        }

        // Adjust widths subtly for visual contrast between Medium & Large which both have 2 tiers
        if (selectedSize === 'p') {
            tier1.style.width = '120px';
        } else if (selectedSize === 'm') {
            tier1.style.width = '140px';
            tier2.style.width = '100px';
        } else if (selectedSize === 'g') {
            tier1.style.width = '160px';
            tier2.style.width = '120px';
        } else if (selectedSize === 'prem') {
            tier1.style.width = '160px';
            tier2.style.width = '120px';
            tier3.style.width = '80px';
        }
    }

    // Trigger update on form changes
    calcSize.addEventListener('change', updateCalculator);
    calcFlavor.addEventListener('change', updateCalculator);

    // Order button WhatsApp integration
    calcOrderBtn.addEventListener('click', () => {
        const flavor = calcFlavor.value;
        const sizeKey = calcSize.value;
        const spec = pricingSpecs[sizeKey];
        
        const messageText = `Olá, gostaria de encomendar um bolo da Doce Encanto!\n\n🍰 Sabor: ${flavor}\n📏 Tamanho: ${spec.label} (${spec.desc} - ${spec.slices})\n💰 Valor aproximado: R$ ${spec.price},00\n\nComo faço para confirmar a data de entrega?`;
        const encodedText = encodeURIComponent(messageText);
        window.open(`https://wa.me/5513998882211?text=${encodedText}`, '_blank');
    });

    // Initialize calculator state
    updateCalculator();


    /* ==========================================================================
       7. MENU ORDER BUTTON LINKS
       ========================================================================== */
    const orderButtons = document.querySelectorAll('.order-btn');
    orderButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const selectedFlavor = btn.getAttribute('data-flavor');
            
            // Set flavor in calculator
            calcFlavor.value = selectedFlavor;
            updateCalculator();
            
            // Smooth scroll to calculator
            document.getElementById('tamanhos').scrollIntoView({
                behavior: 'smooth'
            });
            
            // Add a brief subtle pulse effect to the calculator container to guide user attention
            const calcWrapper = document.querySelector('.calc-wrapper');
            calcWrapper.style.transition = 'box-shadow 0.3s ease';
            calcWrapper.style.boxShadow = '0 0 25px rgba(201, 124, 93, 0.4)';
            setTimeout(() => {
                calcWrapper.style.boxShadow = 'var(--shadow-medium)';
            }, 1500);
        });
    });


    /* ==========================================================================
       8. CONTACT FORM SUBMISSION MOCKUP
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameVal = document.getElementById('name').value;
        const phoneVal = document.getElementById('phone').value;
        const msgVal = document.getElementById('message').value;

        // Custom premium toast/success overlay creation
        const overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.backgroundColor = 'rgba(42, 26, 16, 0.85)';
        overlay.style.backdropFilter = 'blur(10px)';
        overlay.style.display = 'flex';
        overlay.style.alignItems = 'center';
        overlay.style.justifyContent = 'center';
        overlay.style.zIndex = '99999';
        overlay.style.opacity = '0';
        overlay.style.transition = 'opacity 0.5s ease';

        const box = document.createElement('div');
        box.style.backgroundColor = 'var(--color-bg)';
        box.style.padding = '48px';
        box.style.borderRadius = 'var(--radius-lg)';
        box.style.textAlign = 'center';
        box.style.maxWidth = '450px';
        box.style.margin = '20px';
        box.style.boxShadow = '0 20px 45px rgba(0, 0, 0, 0.3)';
        box.style.transform = 'translateY(30px)';
        box.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';

        box.innerHTML = `
            <div style="width: 70px; height: 70px; background-color: var(--color-accent-light); color: var(--color-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 24px auto;">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            </div>
            <h3 style="font-family: var(--font-heading); font-size: 1.8rem; margin-bottom: 12px; color: var(--color-text-dark);">Mensagem Enviada!</h3>
            <p style="color: var(--color-text-muted); font-size: 0.95rem; margin-bottom: 30px;">Obrigado pelo contato, ${nameVal}. Retornaremos seu contato em breve ou, se preferir, pode falar direto no WhatsApp.</p>
            <button class="btn btn-primary btn-block" id="successCloseBtn">Entendido</button>
        `;

        overlay.appendChild(box);
        document.body.appendChild(overlay);

        // Animate entrance
        setTimeout(() => {
            overlay.style.opacity = '1';
            box.style.transform = 'translateY(0)';
        }, 10);

        // Reset form inputs
        contactForm.reset();

        // Close functionality
        const closeBtn = box.querySelector('#successCloseBtn');
        closeBtn.addEventListener('click', () => {
            overlay.style.opacity = '0';
            box.style.transform = 'translateY(-30px)';
            setTimeout(() => {
                document.body.removeChild(overlay);
            }, 500);
        });
    });

});
