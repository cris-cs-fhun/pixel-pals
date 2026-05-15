// Pixel Pals Dressing Game - JavaScript Code
// This script handles the game logic for a single-page web app where users can dress up bunny or dog characters.
// The game consists of two main screens: character selection and dressing interface.
// Images are organized in an asset library with base characters and categorized overlays (expressions, clothing, accessories).
// Clicking on items adds them as overlays on the character; only one item per category can be active at a time.
// The app uses DOM manipulation to switch screens and add/remove overlay images.

// DATA STRUCTURE: Asset library organized by category
// Each character has a base image and nested objects for different types of overlays.
// Overlays are arrays of image paths that can be clicked to apply to the character.
const assetLibrary = {
    bunny: {
        base: 'assets/bunny.png',
        expressions: {
            eyebrows: ['assets/angry_eyebrows_bunny.png', 'assets/bunny_eyebrows.png', 'assets/sad_bunny_eyebrows.png', 'assets/thick_eyebrows_bunny.png'],
            eyes: ['assets/candy_eyes_bunny.png', 'assets/close_eyes_bunny.png', 'assets/dot_eyes_bunny.png', 'assets/bunny_side_eye.png'],
            mouth: ['assets/grin_bunny.png', 'assets/pout_bunny.png', 'assets/smirk_bunny.png', 'assets/teeth_bunny.png', 'assets/tongue_bunny.png', 'assets/drool_bunny.png'],
        },
        clothing: {
            tops: ['assets/black_t-shirt.png', 'assets/white_t-shirt.png', 'assets/button_up_shirt.png', 'assets/red_stripe.png', 'assets/green_stripe.png' ],
            bottoms: ['assets/blue_pant.png', 'assets/red_pant.png', 'assets/blue_skirt.png', 'assets/yellow_skirt.png', 'assets/bib.png'],
        },
        accessories: {
            eyewear: ['assets/glasses.png', 'assets/sunglasses.png'],
            hair: ['assets/blue_ribbon.png', 'assets/blue_ribbon_(2).png', 'assets/pink_ribbon.png', 'assets/red_ribbon.png'],
            other: ['assets/blush.png', 'assets/tear.png'],
        }
    },
    dog: {
        base: 'assets/dog.png',
        expressions: {
            eyebrows: ['assets/angry_eyebrows_dog.png', 'assets/dog_eyebrows.png', 'assets/sad_dog_eyebrows.png', 'assets/thick_eyebrows_dog.png'],
            eyes: ['assets/candy_eyes_dog.png', 'assets/close_eyes_dog.png', 'assets/dot_eyes_dog.png', 'assets/dog_side_eye.png'],
            mouth: ['assets/grin_dog.png', 'assets/pout_dog.png', 'assets/smirk_dog.png', 'assets/teeth_dog.png', 'assets/tongue_dog.png', 'assets/drool_dog.png'],
        },
        clothing: {
            tops: ['assets/black_t-shirt.png', 'assets/white_t-shirt.png', 'assets/button_up_shirt.png', 'assets/red_stripe.png', 'assets/green_stripe.png'],
            bottoms: ['assets/blue_pant.png', 'assets/red_pant.png', 'assets/blue_skirt.png', 'assets/yellow_skirt.png', 'assets/bib.png'],
        },
        accessories: {
            eyewear: ['assets/glasses.png', 'assets/sunglasses.png'],
            hair: ['assets/blue_ribbon.png', 'assets/blue_ribbon_(2).png', 'assets/pink_ribbon.png', 'assets/red_ribbon.png'],
            other: ['assets/blush.png', 'assets/tear.png'],
        }
    }
};

// VARIABLES: store current character and game state
// currentCharacter: tracks which character (bunny or dog) is selected, null initially
// selectionContainer and gameContainer: references to the main DOM elements that hold the UI
let currentCharacter = null;
const selectionContainer = document.getElementById('selection-container');
const gameContainer = document.getElementById('game-container');

// FUNCTION: render character selection screen
// This function displays the initial screen where users choose between bunny and dog.
// It creates HTML elements for each character option and adds click event listeners to select a character.
function showCharacterSelection() {
    // Create the HTML content for the selection screen using a template string
    const selectionContent = `
        <div id="character-selection">
            <h2>Choose Your Character</h2>
            <div id="character-options">
                <div class="character-option" data-character="bunny">
                    <img src="assets/bunny.png" alt="Bunny">
                    <p>Bunny</p>
                </div>
                <div class="character-option" data-character="dog">
                    <img src="assets/dog.png" alt="Dog">
                    <p>Dog</p>
                </div>
            </div>
        </div>
    `;
    // Insert the content into the selection container and hide the game container
    selectionContainer.innerHTML = selectionContent;
    gameContainer.innerHTML = '';
    selectionContainer.classList.remove('hidden');
    gameContainer.classList.add('hidden');
    
    // EVENT LISTENERS: Add click handlers to each character option
    // When clicked, the data-character attribute is used to identify which character was selected
    document.querySelectorAll('.character-option').forEach(option => {
        option.addEventListener('click', () => {
            const character = option.getAttribute('data-character');
            selectCharacter(character);
        });
    });
}

// FUNCTION: select character and show dressing menu
// This function is called when a character is chosen. It updates the currentCharacter variable,
// hides the selection screen, and displays the dressing interface with the base character image
// and a menu of clothing/accessory options. It also sets up event listeners for the save and change buttons.
function selectCharacter(character) {
    // Update the global state to track the selected character
    currentCharacter = character;
    // Clear and hide the selection screen
    selectionContainer.innerHTML = '';
    selectionContainer.classList.add('hidden');
    gameContainer.classList.remove('hidden');
    
    // Create the HTML for the dressing screen: character display area and menu
    gameContainer.innerHTML = `
        <div id="character-area">
            <img id="character" src="${assetLibrary[character].base}" alt="${character}">
        </div>
        <div id="menu">
            <h2>Dress Your ${character.charAt(0).toUpperCase() + character.slice(1)}</h2>
            <div id="menu-content"></div>
            <button id="save-character">Save Character Image</button>
            <button id="change-character">Choose Different Character</button>
        </div>
    `;
    
    // Populate the menu with available items for the selected character
    populateMenu(character);
    // Add event listeners for the buttons
    document.getElementById('save-character').addEventListener('click', saveCharacterImage);
    document.getElementById('change-character').addEventListener('click', showCharacterSelection);
}

// FUNCTION: populate menu with items for selected character
// This function builds the side menu with clickable items organized by category (expressions, clothing, accessories).
// It iterates through predefined categories, creates DOM elements for each item, and attaches click listeners
// that call addClothing to apply the overlay.
function populateMenu(character) {
    const menuContent = document.getElementById('menu-content');
    const items = assetLibrary[character];
    
    // Define the categories to display in the menu, mapping to the asset library structure
    const categories = [
        { name: 'Eyebrows', type: 'expressions-eyebrows', items: items.expressions.eyebrows },
        { name: 'Eyes', type: 'expressions-eyes', items: items.expressions.eyes },
        { name: 'Mouth', type: 'expressions-mouth', items: items.expressions.mouth },
        { name: 'Tops', type: 'clothing-tops', items: items.clothing.tops },
        { name: 'Bottoms', type: 'clothing-bottoms', items: items.clothing.bottoms },
        { name: 'Eyewear', type: 'accessories-eyewear', items: items.accessories.eyewear },
        { name: 'Hair/Head', type: 'accessories-hair', items: items.accessories.hair },
        { name: 'Other', type: 'accessories-other', items: items.accessories.other }
    ];
    
    // For each category, create a section with a heading and clickable item images
    categories.forEach(category => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'menu-category';
        categoryDiv.innerHTML = `<h3>${category.name}</h3>`;
        
        // Create a clickable div for each item in the category
        category.items.forEach(itemSrc => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'clothing-item';
            itemDiv.setAttribute('data-type', category.type);
            itemDiv.innerHTML = `<img src="${itemSrc}" alt="${category.name}">`;
            
            // Attach click listener to apply the item as an overlay
            itemDiv.addEventListener('click', () => {
                addClothing(itemSrc, category.type);
            });
            
            categoryDiv.appendChild(itemDiv);
        });
        
        menuContent.appendChild(categoryDiv);
    });
}

// FUNCTION: add clothing/expression overlay or remove if already equipped
// Click an item to equip it. Click the same item again to unequip it.
// If you equip a different item of the same type, the previous one is automatically removed.
// This creates a toggle effect: one click to add, one click to remove.
function addClothing(src, type) {
    const characterImg = document.getElementById('character-area');
    
    // Check if this exact item is already equipped (same src and type)
    const existing = characterImg.querySelector(`.overlay[data-type="${type}"][src="${src}"]`);
    
    if (existing) {
        // Item is already equipped, so unequip it by removing it
        existing.remove();
        console.log(`Removed ${type}: ${src}`);
    } else {
        // Item is not equipped, so equip it
        // First, remove any other item of the same type
        const otherItem = characterImg.querySelector(`.overlay[data-type="${type}"]`);
        if (otherItem) {
            otherItem.remove();
        }
        
        // Create a new image element for the overlay
        const overlay = document.createElement('img');
        overlay.src = src;
        overlay.className = 'overlay';
        overlay.setAttribute('data-type', type);
        characterImg.appendChild(overlay);
        
        // Log the action for debugging
        console.log(`Added ${type}: ${src}`);
    }
}

// FUNCTION: save the current character as an image
// This function composites all the images (base character + overlays) into a single canvas,
// converts it to a PNG data URL, and triggers a download of the image file.
// It waits for all images to load before drawing to ensure the composite is complete.
function saveCharacterImage() {
    const characterArea = document.getElementById('character-area');
    // Get the dimensions of the character display area
    const width = characterArea.clientWidth;
    const height = characterArea.clientHeight;
    // Create a canvas element to draw the composite image
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    // Collect all img elements in the character area (base + overlays)
    const images = Array.from(characterArea.querySelectorAll('img'));
    // Create promises to wait for each image to load (or confirm it's already loaded)
    const loadPromises = images.map(img => {
        if (img.complete) {
            return Promise.resolve();
        }
        return new Promise(resolve => {
            img.onload = resolve;
            img.onerror = resolve; // Resolve even on error to avoid hanging
        });
    });

    // Once all images are loaded, draw them onto the canvas centered
    Promise.all(loadPromises).then(() => {
        images.forEach(img => {
            const imgWidth = img.width;
            const imgHeight = img.height;
            // Center each image in the canvas
            const x = (width - imgWidth) / 2;
            const y = (height - imgHeight) / 2;
            ctx.drawImage(img, x, y, imgWidth, imgHeight);
        });

        // Create a download link with the canvas data as PNG
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = `${currentCharacter || 'pixel-pal'}-character.png`;
        link.click(); // Trigger the download
    });
}

// INITIALIZATION: start the app by showing the character selection screen
showCharacterSelection();