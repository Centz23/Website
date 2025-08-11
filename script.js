// Carousel data
const carouselData = [
    {
        title: "Contemporary Cuisine at a Seaside Resort Bistro",
        description: "Chef Maxwell, michelin star chef and personality. A loss a day will keep you focus. Get buy-in on your plate re-inventing the wheel, but reinvent the wheel, but powerpoint. Golden goose it's not hard guys.",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=600&fit=crop"
    },
    {
        title: "Fresh Seafood & Ocean Views",
        description: "Experience the finest catch of the day prepared with innovative techniques. Our waterfront location provides stunning ocean views while you dine on expertly crafted seafood dishes that celebrate coastal flavors.",
        image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=600&fit=crop"
    },
    {
        title: "Award-Winning Wine Selection",
        description: "Discover our carefully curated wine collection featuring both local vintages and international selections. Our sommelier will guide you through perfect pairings that complement our seasonal menu offerings.",
        image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&h=600&fit=crop"
    }
];

// Current slide index
let currentSlide = 0;

// DOM elements
const titleElement = document.getElementById('carousel-title');
const descriptionElement = document.getElementById('carousel-description');
const imageElement = document.getElementById('carousel-image');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const dots = document.querySelectorAll('.dot');

// Update carousel content
function updateCarousel() {
    const current = carouselData[currentSlide];
    
    // Update content with fade effect
    titleElement.style.opacity = '0';
    descriptionElement.style.opacity = '0';
    imageElement.style.opacity = '0';
    
    setTimeout(() => {
        titleElement.textContent = current.title;
        descriptionElement.textContent = current.description;
        imageElement.src = current.image;
        imageElement.alt = current.title;
        
        titleElement.style.opacity = '1';
        descriptionElement.style.opacity = '1';
        imageElement.style.opacity = '1';
    }, 250);
    
    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

// Next slide
function nextSlide() {
    currentSlide = (currentSlide + 1) % carouselData.length;
    updateCarousel();
}

// Previous slide
function prevSlide() {
    currentSlide = (currentSlide - 1 + carouselData.length) % carouselData.length;
    updateCarousel();
}

// Go to specific slide
function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
}

// Event listeners
if (nextBtn) {
    nextBtn.addEventListener('click', nextSlide);
}

if (prevBtn) {
    prevBtn.addEventListener('click', prevSlide);
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => goToSlide(index));
});

// Add smooth transitions
titleElement.style.transition = 'opacity 0.25s ease-in-out';
descriptionElement.style.transition = 'opacity 0.25s ease-in-out';
imageElement.style.transition = 'opacity 0.5s ease-in-out';

// Initialize carousel
updateCarousel();