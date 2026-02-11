// Get elements
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const navLinks = document.querySelectorAll('.nav-link');
const video = document.getElementById('featuredVideo');
const videoOverlay = document.getElementById('videoOverlay');
const videoContainer = document.getElementById('videoContainer');

// Hamburger menu toggle
hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    sidebar.classList.toggle('active');
});

// Close sidebar when clicking nav links
navLinks.forEach(function(link) {
    link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        sidebar.classList.remove('active');
    });
});

// Close sidebar when clicking outside
document.addEventListener('click', function(e) {
    if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove('active');
        sidebar.classList.remove('active');
    }
});

// Close sidebar with ESC key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        sidebar.classList.remove('active');
    }
});

// Arrow keys navigation
const sections = ['hero', 'about', 'projects', 'video', 'skills', 'contact'];
let currentSection = 0;

document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (currentSection < sections.length - 1) {
            currentSection++;
            document.getElementById(sections[currentSection]).scrollIntoView({ behavior: 'smooth' });
        }
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (currentSection > 0) {
            currentSection--;
            document.getElementById(sections[currentSection]).scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// Update current section on scroll
window.addEventListener('scroll', function() {
    const scrollPos = window.scrollY + window.innerHeight / 2;
    
    sections.forEach(function(sectionId, index) {
        const section = document.getElementById(sectionId);
        if (section) {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                currentSection = index;
            }
        }
    });
});

// Parallax effect on scroll (galaxy moves slower)
let ticking = false;

window.addEventListener('scroll', function() {
    if (!ticking) {
        window.requestAnimationFrame(function() {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero');
            const stars = document.querySelector('.stars');
            const stars2 = document.querySelector('.stars2');
            const stars3 = document.querySelector('.stars3');
            
            if (scrolled < hero.offsetHeight) {
                // Different speeds for parallax layers
                stars.style.transform = 'translateY(' + scrolled * 0.5 + 'px)';
                stars2.style.transform = 'translateY(' + scrolled * 0.3 + 'px)';
                stars3.style.transform = 'translateY(' + scrolled * 0.1 + 'px)';
            }
            
            ticking = false;
        });
        
        ticking = true;
    }
});

// Video auto-play/pause with IntersectionObserver
const videoObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            video.play();
            videoOverlay.classList.add('hidden');
        } else {
            video.pause();
            videoOverlay.classList.remove('hidden');
        }
    });
}, {
    threshold: 0.5
});

videoObserver.observe(videoContainer);

// Click to play/pause video
videoOverlay.addEventListener('click', function() {
    if (video.paused) {
        video.play();
        videoOverlay.classList.add('hidden');
    } else {
        video.pause();
        videoOverlay.classList.remove('hidden');
    }
});

videoContainer.addEventListener('click', function(e) {
    if (e.target === video) {
        if (!video.paused) {
            video.pause();
            videoOverlay.classList.remove('hidden');
        }
    }
});

// Project cards hover effect
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(function(card) {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Smooth scroll reveal for sections
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const sectionObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply fade-in effect to all sections except hero
document.querySelectorAll('section:not(.hero)').forEach(function(section) {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    sectionObserver.observe(section);
});