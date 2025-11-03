// Page flip functionality
let currentPage = 1;
const totalPages = 5;

// Get all pages
const pages = document.querySelectorAll('.page');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Initialize
updateButtons();

// Next page function
function nextPage() {
    if (currentPage < totalPages) {
        const page = document.querySelector(`.page[data-page="${currentPage}"]`);
        page.classList.add('flipped');
        currentPage++;
        updateButtons();
    }
}

// Previous page function
function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        const page = document.querySelector(`.page[data-page="${currentPage}"]`);
        page.classList.remove('flipped');
        updateButtons();
    }
}

// Update button states
function updateButtons() {
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
}

// Button event listeners
nextBtn.addEventListener('click', nextPage);
prevBtn.addEventListener('click', prevPage);

// Click on page to flip forward
pages.forEach(page => {
    page.addEventListener('click', (e) => {
        // Only flip forward if clicking on an unflipped page
        if (!page.classList.contains('flipped') && currentPage < totalPages) {
            nextPage();
        }
    });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
        nextPage();
    } else if (e.key === 'ArrowLeft') {
        prevPage();
    }
});

// Touch/swipe support
let touchStartX = 0;
let touchEndX = 0;

const book = document.querySelector('.book');

book.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

book.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swiped left - next page
            nextPage();
        } else {
            // Swiped right - previous page
            prevPage();
        }
    }
}

// Mouse drag support for desktop
let mouseStartX = 0;
let mouseEndX = 0;
let isDragging = false;

book.addEventListener('mousedown', (e) => {
    isDragging = true;
    mouseStartX = e.clientX;
});

book.addEventListener('mousemove', (e) => {
    if (isDragging) {
        mouseEndX = e.clientX;
    }
});

book.addEventListener('mouseup', (e) => {
    if (isDragging) {
        mouseEndX = e.clientX;
        handleMouseDrag();
        isDragging = false;
    }
});

book.addEventListener('mouseleave', () => {
    isDragging = false;
});

function handleMouseDrag() {
    const dragThreshold = 50;
    const diff = mouseStartX - mouseEndX;
    
    if (Math.abs(diff) > dragThreshold) {
        if (diff > 0) {
            // Dragged left - next page
            nextPage();
        } else {
            // Dragged right - previous page
            prevPage();
        }
    }
}

// Add page flip sound effect (optional - uncomment if you want sound)
/*
const flipSound = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIGWi78OScTgwNUKXh8LdjHAU2kdLxy3goBS17xvDhijwJFF7D6OSlUxALRp3e8rxtIQUsgc7y2Yk2CBlou+3nm04MDVCl4fC3YxwFNpHS8ct4KAU');
flipSound.volume = 0.3;

function playFlipSound() {
    flipSound.currentTime = 0;
    flipSound.play().catch(() => {});
}

// Add sound to page flips
const originalNextPage = nextPage;
const originalPrevPage = prevPage;

nextPage = function() {
    originalNextPage();
    playFlipSound();
};

prevPage = function() {
    originalPrevPage();
    playFlipSound();
};
*/
