// ===================================
// PAGINATION SYSTEM
// ===================================

class NewsPagination {
    constructor() {
        this.currentPage = 1;
        this.itemsPerPage = 6;
        this.newsCards = document.querySelectorAll('.news-card');
        this.totalPages = Math.ceil(this.newsCards.length / this.itemsPerPage);

        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.currentPageEl = document.getElementById('currentPage');
        this.totalPagesEl = document.getElementById('totalPages');

        this.init();
    }

    init() {
        // Set total pages
        this.totalPagesEl.textContent = this.totalPages;

        // Add event listeners
        this.prevBtn.addEventListener('click', () => this.goToPreviousPage());
        this.nextBtn.addEventListener('click', () => this.goToNextPage());

        // Show initial page
        this.showPage(this.currentPage);
    }

    showPage(pageNumber) {
        // Hide all cards
        this.newsCards.forEach(card => {
            card.style.display = 'none';
        });

        // Calculate start and end indices
        const startIndex = (pageNumber - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;

        // Show cards for current page
        for (let i = startIndex; i < endIndex && i < this.newsCards.length; i++) {
            this.newsCards[i].style.display = 'block';
        }

        // Update current page display
        this.currentPageEl.textContent = pageNumber;

        // Update button states
        this.updateButtonStates();

        // Smooth scroll to news section
        if (pageNumber !== 1) {
            document.querySelector('.news-section').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    updateButtonStates() {
        // Disable/enable previous button
        if (this.currentPage === 1) {
            this.prevBtn.disabled = true;
        } else {
            this.prevBtn.disabled = false;
        }

        // Disable/enable next button
        if (this.currentPage === this.totalPages) {
            this.nextBtn.disabled = true;
        } else {
            this.nextBtn.disabled = false;
        }
    }

    goToNextPage() {
        if (this.currentPage < this.totalPages) {
            this.currentPage++;
            this.showPage(this.currentPage);
        }
    }

    goToPreviousPage() {
        if (this.currentPage > 1) {
            this.currentPage--;
            this.showPage(this.currentPage);
        }
    }
}

// ===================================
// VIDEO BACKGROUND HANDLER
// ===================================

class VideoBackground {
    constructor() {
        this.video = document.querySelector('.hero-video');
        this.init();
    }

    init() {
        // Ensure video plays on load
        if (this.video) {
            this.video.play().catch(error => {
                console.log('Video autoplay failed:', error);
            });

            // Handle video end (loop manually if needed)
            this.video.addEventListener('ended', () => {
                this.video.currentTime = 0;
                this.video.play();
            });
        }
    }
}

// ===================================
//    SMOOTH SCROLL FOR NAVIGATION
// ===================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===================================
//      HEADER SCROLL EFFECT
// ===================================

function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add shadow on scroll
        if (currentScroll > 0) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
        } else {
            header.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    });
}

// ===================================
// NEWS CARD ANIMATIONS
// ===================================

function initNewsCardAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.news-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
}

// ===================================
// INITIALIZE ALL FEATURES
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize pagination system
    new NewsPagination();

    // Initialize video background
    new VideoBackground();

    // Initialize smooth scrolling
    initSmoothScroll();

    // Initialize header scroll effects
    initHeaderScroll();

    // Initialize news card animations
    initNewsCardAnimations();

    console.log('League of Legends Clone - Initialized successfully! 🎮');
});

// ===================================
// UTILITY FUNCTIONS
// ===================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle window resize
window.addEventListener('resize', debounce(() => {
    console.log('Window resized');
}, 250));
