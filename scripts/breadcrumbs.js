// Breadcrumbs functionality
function updateBreadcrumbs(currentSection) {
    const currentPageElement = document.getElementById('current-page');
    if (!currentPageElement) return;
    
    const sectionNames = {
        'home': 'Головна',
        'catalog': 'Каталог',
        'how-to-order': 'Як замовити',
        'order': 'Замовлення'
    };
    
    currentPageElement.textContent = sectionNames[currentSection] || 'Головна';
}

// Update breadcrumbs on scroll
function handleBreadcrumbsOnScroll() {
    const sections = ['home', 'catalog', 'how-to-order', 'order'];
    let currentSection = 'home';
    
    sections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        if (section) {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 150 && rect.bottom >= 150) {
                currentSection = sectionId;
            }
        }
    });
    
    updateBreadcrumbs(currentSection);
}

// Initialize breadcrumbs
document.addEventListener('DOMContentLoaded', function() {
    updateBreadcrumbs('home');
    window.addEventListener('scroll', handleBreadcrumbsOnScroll);
});

// Update breadcrumbs when navigating
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 120;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        
        // Update breadcrumbs after a short delay
        setTimeout(() => {
            updateBreadcrumbs(sectionId);
        }, 500);
    }
}