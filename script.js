// Variables: store references to elements and current clothing
const characterArea = document.getElementById('character-area');
const clothingItems = document.querySelectorAll('.clothing-item');

// Function: add clothing overlay
function addClothing(src, type) {
    // Conditional: check if clothing of this type already exists, remove it
    const existing = characterArea.querySelector(`.clothing-overlay[data-type="${type}"]`);
    if (existing) {
        existing.remove();
    }
    
    // Create new overlay image
    const overlay = document.createElement('img');
    overlay.src = src;
    overlay.className = 'clothing-overlay';
    overlay.setAttribute('data-type', type);
    characterArea.appendChild(overlay);
    
    // Output: log to console (for debugging)
    console.log(`Added ${type} clothing: ${src}`);
}

// Iteration: add event listeners to clothing items
clothingItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const type = item.getAttribute('data-type');
        addClothing(img.src, type);
    });
});