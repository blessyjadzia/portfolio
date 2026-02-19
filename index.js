// script.js

// Theme functionality
const themeBtn = document.getElementById('themeBtn');
const themeIcon = themeBtn.querySelector('i');

// Check for saved theme or prefer color scheme
const savedTheme = localStorage.getItem('theme') || 
                  (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

// Apply saved theme
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

// Theme toggle with enhanced animation
themeBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    // Add transition class for smooth theme change
    document.body.classList.add('theme-transition');
    
    setTimeout(() => {
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Add sparkle effect
        createSparkleEffect(themeBtn);
        
        // Remove transition class after animation
        setTimeout(() => {
            document.body.classList.remove('theme-transition');
        }, 500);
    }, 100);
});

function updateThemeIcon(theme) {
    themeIcon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    themeIcon.style.transform = 'scale(1.2)';
    setTimeout(() => {
        themeIcon.style.transform = 'scale(1)';
    }, 200);
}

// Sparkle effect for theme toggle
function createSparkleEffect(element) {
    const rect = element.getBoundingClientRect();
    const sparkles = 8;
    
    for (let i = 0; i < sparkles; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: var(--primary);
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            animation: sparkleFloat 1s ease-out forwards;
        `;
        
        document.body.appendChild(sparkle);
        
        // Random direction and distance
        const angle = (i / sparkles) * Math.PI * 2;
        const distance = 50 + Math.random() * 50;
        
        sparkle.style.setProperty('--end-x', Math.cos(angle) * distance + 'px');
        sparkle.style.setProperty('--end-y', Math.sin(angle) * distance + 'px');
        
        setTimeout(() => sparkle.remove(), 1000);
    }
}

// Add sparkle animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkleFloat {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(var(--end-x), var(--end-y)) scale(0);
            opacity: 0;
        }
    }
    
    .theme-transition * {
        transition: all 0.3s ease !important;
    }
    
    .sparkle {
        filter: drop-shadow(0 0 5px var(--primary));
    }
`;
document.head.appendChild(style);

// Mobile menu functionality
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
        
        // Add bounce effect
        if (navLinks.classList.contains('active')) {
            animateMenuItems();
        }
    });
}

// Animate menu items with staggered delay
function animateMenuItems() {
    const menuItems = document.querySelectorAll('.nav-links li');
    menuItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(-20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    const scrollY = window.scrollY;
    
    if (scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 15, 0.95)';
        navbar.style.backdropFilter = 'blur(20px)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 243, 255, 0.1)';
        
        if (document.documentElement.getAttribute('data-theme') === 'light') {
            navbar.style.background = 'rgba(240, 240, 245, 0.95)';
        }
    } else {
        navbar.style.background = 'rgba(10, 10, 15, 0.8)';
        navbar.style.backdropFilter = 'blur(20px)';
        navbar.style.boxShadow = 'none';
        
        if (document.documentElement.getAttribute('data-theme') === 'light') {
            navbar.style.background = 'rgba(240, 240, 245, 0.8)';
        }
    }
});

// Close mobile menu when clicking on links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
        
        // Add click effect
        link.style.transform = 'scale(0.95)';
        setTimeout(() => {
            link.style.transform = 'scale(1)';
        }, 150);
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            // Add click effect
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
            
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Enhanced skill bars animation with progress tracking
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        const skillBar = skillBars[index];
        
        if (rect.top < window.innerHeight - 100 && rect.bottom >= 0) {
            const skillLevel = skillBar.getAttribute('data-level');
            
            // Animate with delay for each skill
            setTimeout(() => {
                skillBar.style.width = skillLevel + '%';
                
                // Add completion glow effect
                skillBar.style.boxShadow = '0 0 15px var(--primary)';
                setTimeout(() => {
                    skillBar.style.boxShadow = 'none';
                }, 1000);
            }, index * 200);
        }
    });
}

// Intersection Observer for better performance
const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateSkillBars();
        }
    });
}, observerOptions);

// Observe skills section
const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    observer.observe(skillsSection);
}

// Enhanced contact form with validation and effects
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    const formInputs = contactForm.querySelectorAll('input, textarea');
    
    // Add focus effects
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
            input.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', () => {
            input.parentElement.classList.remove('focused');
            input.style.transform = 'scale(1)';
        });
        
        // Add input validation styling
        input.addEventListener('input', () => {
            if (input.value.trim() !== '') {
                input.classList.add('has-value');
            } else {
                input.classList.remove('has-value');
            }
        });
    });
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Add submit animation
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> TRANSMITTING...';
        submitBtn.disabled = true;
        
        // Simulate sending with animation
        setTimeout(() => {
            // Create mailto link
            const mailtoLink = `mailto:stephnjonjo@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage: ${message}`)}`;
            
            // Show success animation
            submitBtn.innerHTML = '<i class="fas fa-check"></i> TRANSMISSION_SENT';
            submitBtn.style.background = 'var(--accent)';
            
            // Create success effect
            createSuccessEffect();
            
            setTimeout(() => {
                // Open email client
                window.location.href = mailtoLink;
                
                // Reset form and button
                setTimeout(() => {
                    this.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                    
                    // Remove has-value classes
                    formInputs.forEach(input => input.classList.remove('has-value'));
                }, 2000);
            }, 1000);
        }, 1500);
    });
}

// Success effect
function createSuccessEffect() {
    const effectCount = 20;
    const colors = ['#00f3ff', '#ff00ff', '#00ff88'];
    
    for (let i = 0; i < effectCount; i++) {
        const effect = document.createElement('div');
        effect.className = 'success-effect';
        effect.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            top: 50vh;
            left: 50vw;
            animation: successAnimation 2s ease-out forwards;
        `;
        
        document.body.appendChild(effect);
        
        // Random direction and distance
        const angle = Math.random() * Math.PI * 2;
        const distance = 100 + Math.random() * 150;
        
        effect.style.setProperty('--end-x', Math.cos(angle) * distance + 'px');
        effect.style.setProperty('--end-y', Math.sin(angle) * distance + 'px');
        
        setTimeout(() => effect.remove(), 2000);
    }
}

// Add success animation to CSS
const successStyle = document.createElement('style');
successStyle.textContent = `
    @keyframes successAnimation {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(var(--end-x), var(--end-y)) scale(0);
            opacity: 0;
        }
    }
    
    .form-group.focused label {
        color: var(--primary);
        transform: translateY(-2px);
    }
    
    input.has-value, textarea.has-value {
        border-color: var(--primary) !important;
        background: var(--bg-tertiary) !important;
    }
`;
document.head.appendChild(successStyle);

// Floating tech orb interactions
const techOrbs = document.querySelectorAll('.tech-orb');
techOrbs.forEach(orb => {
    orb.addEventListener('mouseenter', () => {
        orb.style.transform = 'scale(1.2)';
        orb.style.filter = 'brightness(1.5)';
    });
    
    orb.addEventListener('mouseleave', () => {
        orb.style.transform = '';
        orb.style.filter = '';
    });
});

// Project card interactions
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        const overlay = card.querySelector('.project-overlay');
        if (overlay) {
            overlay.style.opacity = '1';
        }
    });
    
    card.addEventListener('mouseleave', () => {
        const overlay = card.querySelector('.project-overlay');
        if (overlay) {
            overlay.style.opacity = '0';
        }
    });
});

// Initialize on load
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Add entrance animation to hero buttons
    const heroButtons = document.querySelectorAll('.hero-buttons .btn');
    heroButtons.forEach((btn, index) => {
        setTimeout(() => {
            btn.style.animation = 'fadeInUp 0.6s ease-out';
        }, index * 200);
    });
    
    // Add CSS for animations
    const animationsStyle = document.createElement('style');
    animationsStyle.textContent = `
        @keyframes fadeInUp {
            0% {
                opacity: 0;
                transform: translateY(30px);
            }
            100% {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .loaded .hero-content {
            animation: fadeInUp 1s ease-out;
        }
    `;
    document.head.appendChild(animationsStyle);
    
    // Add cursor follower effect
    const cursorFollower = document.createElement('div');
    cursorFollower.className = 'cursor-follower';
    cursorFollower.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, var(--primary) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        opacity: 0.3;
        transform: translate(-50%, -50%);
        transition: all 0.1s ease;
        mix-blend-mode: screen;
    `;
    document.body.appendChild(cursorFollower);
    
    document.addEventListener('mousemove', (e) => {
        cursorFollower.style.left = e.clientX + 'px';
        cursorFollower.style.top = e.clientY + 'px';
    });
    
    // Make cursor larger when hovering interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .btn, .project-card, .tech-orb');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorFollower.style.width = '40px';
            cursorFollower.style.height = '40px';
            cursorFollower.style.opacity = '0.5';
            cursorFollower.style.background = 'radial-gradient(circle, var(--secondary) 0%, transparent 70%)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursorFollower.style.width = '20px';
            cursorFollower.style.height = '20px';
            cursorFollower.style.opacity = '0.3';
            cursorFollower.style.background = 'radial-gradient(circle, var(--primary) 0%, transparent 70%)';
        });
    });
});

// Add scroll progress indicator
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 2px;
    background: var(--gradient-primary);
    z-index: 10000;
    transition: width 0.1s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const winHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    const scrollTop = window.pageYOffset;
    const scrollPercent = (scrollTop / (docHeight - winHeight)) * 100;
    progressBar.style.width = scrollPercent + '%';
});

// Terminal typing effect
function initTerminalTyping() {
    const terminalLines = document.querySelectorAll('.terminal-line');
    terminalLines.forEach((line, index) => {
        setTimeout(() => {
            line.style.opacity = '1';
            line.style.transform = 'translateX(0)';
        }, index * 500);
    });
}

// Initialize terminal typing on load
window.addEventListener('load', () => {
    setTimeout(initTerminalTyping, 1000);
});

console.log('🌸 Pink Portfolio loaded successfully! ✨');