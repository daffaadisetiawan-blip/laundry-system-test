// Animations JavaScript File

// Intersection Observer untuk animasi scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Tambahkan delay bertahap untuk cards
                if (entry.target.classList.contains('flip-card') || 
                    entry.target.classList.contains('price-card')) {
                    const cards = entry.target.parentElement.children;
                    Array.from(cards).forEach((card, index) => {
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, index * 200);
                    });
                }
            }
        });
    }, observerOptions);

    // Terapkan animasi pada sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Terapkan animasi pada cards
    document.querySelectorAll('.flip-card, .price-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Flip card hover effects
function initFlipCardEffects() {
    const flipCards = document.querySelectorAll('.flip-card');
    
    flipCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Running text animation control
function initRunningText() {
    const runningText = document.querySelector('.running-text');
    
    // Duplicate text untuk animasi yang smooth
    if (runningText) {
        const textContent = runningText.textContent;
        runningText.innerHTML = textContent + ' &nbsp; ' + textContent + ' &nbsp; ' + textContent;
    }
}

// Price card hover effects
function initPriceCardEffects() {
    const priceCards = document.querySelectorAll('.price-card');
    
    priceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const priceHeader = this.querySelector('.price-header');
            priceHeader.style.background = 'linear-gradient(135deg, #63b3ed, #4a90e2)';
            priceHeader.style.transition = 'background 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            const priceHeader = this.querySelector('.price-header');
            priceHeader.style.background = '#4a90e2';
        });
    });
}

// Initialize semua animasi
document.addEventListener('DOMContentLoaded', function() {
    initScrollAnimations();
    initFlipCardEffects();
    initRunningText();
    initPriceCardEffects();
    
    console.log('Animations Loaded Successfully!');
});
