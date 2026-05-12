// DATA STRUCTURE: Asset library organized by category
const assetLibrary = {
    bunny: {
        base: 'assets/bunny.png',
        expressions: {
            eyebrows: ['assets/angry eyebrows bunny.png', 'assets/bunny eyebrows.png', 'assets/sad bunny eyebrows.png', 'assets/thick eyebrows bunny.png'],
            eyes: ['assets/candy eyes bunny.png', 'assets/close eyes bunny.png', 'assets/dot eyes bunny.png', 'assets/bunny side eye.png'],
            mouth: ['assets/grin bunny.png', 'assets/pout bunny.png', 'assets/smirk bunny.png', 'assets/teeth bunny.png', 'assets/tongue bunny.png', 'assets/no mouth bunny.png', 'assets/drool bunny.png'],
        },
        clothing: {
            tops: ['assets/black t-shirt.png', 'assets/white t-shirt.png', 'assets/button up shirt.png', 'assets/red stripe.png', 'assets/green stripe.png' ],
            bottoms: ['assets/blue pant.png', 'assets/red pant.png', 'assets/blue skirt.png', 'assets/yellow skirt.png', 'assets/bib.png'],
        },
        accessories: {
            eyewear: ['assets/glasses.png', 'assets/sunglasses.png'],
            hair: ['assets/blue ribbon.png', 'assets/blue ribbon (2).png', 'assets/pink ribbon.png', 'assets/red ribbon.png'],
            other: ['assets/blush\'.png', 'assets/tear.png'],
        }
    },
    dog: {
        base: 'assets/dog.png',
        expressions: {
            eyebrows: ['assets/angry eyebrows dog.png', 'assets/dog eyebrows.png', 'assets/sad dog eyebrows.png', 'assets/thick eyebrows dog.png'],
            eyes: ['assets/candy eyes dog.png', 'assets/close eyes dog.png', 'assets/dot eyes dog.png', 'assets/dog side eye.png'],
            mouth: ['assets/grin dog.png', 'assets/pout dog.png', 'assets/smirk dog.png', 'assets/teeth dog.png', 'assets/tongue dog.png', 'assets/no mouth dog.png', 'assets/drool dog.png'],
        },
        clothing: {
            tops: ['assets/black t-shirt.png', 'assets/white t-shirt.png', 'assets/button up shirt.png', 'assets/red stripe.png', 'assets/green stripe.png'],
            bottoms: ['assets/blue pant.png', 'assets/red pant.png', 'assets/blue skirt.png', 'assets/yellow skirt.png', 'assets/bib.png'],
        },
        accessories: {
            eyewear: ['assets/glasses.png', 'assets/sunglasses.png'],
            hair: ['assets/blue ribbon.png', 'assets/blue ribbon (2).png', 'assets/pink ribbon.png', 'assets/red ribbon.png'],
            other: ['assets/blush\'.png', 'assets/tear.png'],
        }
    }
};

// VARIABLES: store current character and game state
let currentCharacter = null;
const selectionContainer = document.getElementById('selection-container');
const gameContainer = document.getElementById('game-container');

// FUNCTION: render character selection screen
function showCharacterSelection() {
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
    selectionContainer.innerHTML = selectionContent;
    gameContainer.innerHTML = '';
    selectionContainer.classList.remove('hidden');
    gameContainer.classList.add('hidden');
    
    // EVENT LISTENERS: character selection
    document.querySelectorAll('.character-option').forEach(option => {
        option.addEventListener('click', () => {
            const character = option.getAttribute('data-character');
            selectCharacter(character);
        });
    });
}

// FUNCTION: select character and show dressing menu
function selectCharacter(character) {
    currentCharacter = character;
    selectionContainer.innerHTML = '';
    selectionContainer.classList.add('hidden');
    gameContainer.classList.remove('hidden');
    
    gameContainer.innerHTML = `
        <div id="character-area">
            <img id="character" src="${assetLibrary[character].base}" alt="${character}">
        </div>
        <div id="menu">
            <h2>Dress Your ${character.charAt(0).toUpperCase() + character.slice(1)}</h2>
            <div id="menu-content"></div>
            <button id="change-character">Choose Different Character</button>
        </div>
    `;
    
    populateMenu(character);
    document.getElementById('change-character').addEventListener('click', showCharacterSelection);
}

// FUNCTION: populate menu with items for selected character
function populateMenu(character) {
    const menuContent = document.getElementById('menu-content');
    const items = assetLibrary[character];
    
    // SEQUENCE: iterate through all categories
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
    
    categories.forEach(category => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'menu-category';
        categoryDiv.innerHTML = `<h3>${category.name}</h3>`;
        
        // ITERATION: add each item in category
        category.items.forEach(itemSrc => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'clothing-item';
            itemDiv.setAttribute('data-type', category.type);
            itemDiv.innerHTML = `<img src="${itemSrc}" alt="${category.name}">`;
            
            itemDiv.addEventListener('click', () => {
                addClothing(itemSrc, category.type);
            });
            
            categoryDiv.appendChild(itemDiv);
        });
        
        menuContent.appendChild(categoryDiv);
    });
}

// FUNCTION: add clothing/expression overlay
function addClothing(src, type) {
    const characterImg = document.getElementById('character-area');
    
    // CONDITIONAL: check if item of this type already exists, remove it
    const existing = characterImg.querySelector(`.overlay[data-type="${type}"]`);
    if (existing) {
        existing.remove();
    }
    
    // Create new overlay image
    const overlay = document.createElement('img');
    overlay.src = src;
    overlay.className = 'overlay';
    overlay.setAttribute('data-type', type);
    characterImg.appendChild(overlay);
    
    // OUTPUT: log to console
    console.log(`Added ${type}: ${src}`);
}

// INITIALIZATION: start with character selection
showCharacterSelection();