// DOM Elements
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');
const langToggle = document.getElementById('lang-toggle');
const mobileLangToggle = document.getElementById('mobile-lang-toggle');
const navLinks = document.querySelectorAll('.nav-link');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

// Initialize AOS Animation Library if available
if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true
    });
}

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
    
    // Animate hamburger to X
    const spans = mobileMenuBtn.querySelectorAll('span');
    spans.forEach(span => span.classList.toggle('active'));
});

// Close mobile menu when clicking a link
mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.classList.remove('no-scroll');
        
        const spans = mobileMenuBtn.querySelectorAll('span');
        spans.forEach(span => span.classList.remove('active'));
    });
});

// Language Switching
function toggleLanguage() {
    const isArabic = document.body.classList.toggle('arabic');
    
    // Update button text
    const newText = isArabic ? 'English' : 'العربية';
    langToggle.textContent = newText;
    mobileLangToggle.textContent = newText;
    
    // Store language preference
    localStorage.setItem('language', isArabic ? 'arabic' : 'english');
}

// Language toggle event listeners
langToggle.addEventListener('click', toggleLanguage);
mobileLangToggle.addEventListener('click', toggleLanguage);

// Check for stored language preference
document.addEventListener('DOMContentLoaded', () => {
    const storedLanguage = localStorage.getItem('language');
    if (storedLanguage === 'arabic') {
        document.body.classList.add('arabic');
        langToggle.textContent = 'English';
        mobileLangToggle.textContent = 'English';
    }
    
    // Add fade-in animation to sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        section.style.transitionDelay = `${index * 0.1}s`;
    });
    
    // Trigger animations when scrolling
    const observerOptions = {
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', smoothScroll);
});

mobileNavLinks.forEach(link => {
    link.addEventListener('click', smoothScroll);
});

function smoothScroll(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    const targetPosition = document.querySelector(targetId).offsetTop;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition - 80; // Adjust for header height
    const duration = 1000;
    let start = null;
    
    window.requestAnimationFrame(step);
    
    function step(timestamp) {
        if (!start) start = timestamp;
        const progress = timestamp - start;
        window.scrollTo(0, easeInOutCubic(progress, startPosition, distance, duration));
        if (progress < duration) window.requestAnimationFrame(step);
    }
}

// Easing function for smooth scrolling
function easeInOutCubic(t, b, c, d) {
    t /= d/2;
    if (t < 1) return c/2*t*t*t + b;
    t -= 2;
    return c/2*(t*t*t + 2) + b;
}

// Add active class to nav links on scroll
window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    
    // Sticky header effect
    const header = document.querySelector('header');
    if (scrollPosition > 50) {
        header.classList.add('sticky');
    } else {
        header.classList.remove('sticky');
    }
    
    // Highlight active nav link
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelector(`.nav-link[href*="${sectionId}"]`)?.classList.add('active');
            document.querySelector(`.mobile-nav-link[href*="${sectionId}"]`)?.classList.add('active');
        } else {
            document.querySelector(`.nav-link[href*="${sectionId}"]`)?.classList.remove('active');
            document.querySelector(`.mobile-nav-link[href*="${sectionId}"]`)?.classList.remove('active');
        }
    });
});

// Add CSS for active nav links and sticky header
const style = document.createElement('style');
style.textContent = `
    .nav-link.active, .mobile-nav-link.active {
        color: var(--secondary-color);
    }
    
    .nav-link.active::after {
        width: 100%;
    }
    
    header.sticky {
        padding: 0.5rem 0;
        background-color: rgba(40, 54, 24, 0.95);
    }
    
    .mobile-menu-btn span.active:nth-child(1) {
        transform: translateY(9px) rotate(45deg);
    }
    
    .mobile-menu-btn span.active:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-menu-btn span.active:nth-child(3) {
        transform: translateY(-9px) rotate(-45deg);
    }
    
    body.no-scroll {
        overflow: hidden;
    }
`;
document.head.appendChild(style);