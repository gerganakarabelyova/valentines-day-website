// Track selected images
let selectedCount = 0;
const totalImages = 9;

// Initialize the image grid
function initImageGrid() {
    const imageGrid = document.getElementById('imageGrid');
    
    // Create 9 image cells
    for (let i = 1; i <= totalImages; i++) {
        const cell = document.createElement('div');
        cell.className = 'image-cell';
        cell.onclick = () => toggleImage(cell);
        
        // Create image element
        const img = document.createElement('img');
        // Using placeholder images - you'll replace these with your own photos
        img.src = `images/photo${i}.jpg`;
        img.alt = `Photo ${i}`;
        // Fallback if image doesn't load
        img.onerror = function() {
            this.src = `https://via.placeholder.com/200/FF69B4/FFFFFF?text=Photo+${i}`;
        };
        
        cell.appendChild(img);
        imageGrid.appendChild(cell);
    }
}

// Toggle image selection
function toggleImage(cell) {
    if (cell.classList.contains('selected')) {
        cell.classList.remove('selected');
        selectedCount--;
    } else {
        cell.classList.add('selected');
        selectedCount++;
    }
    
    // Enable verify button only when all images are selected
    const verifyBtn = document.getElementById('verifyBtn');
    if (selectedCount === totalImages) {
        verifyBtn.disabled = false;
    } else {
        verifyBtn.disabled = true;
    }
}

// Handle wrong answer (clicked "Yes" to robot question)
function wrongAnswer() {
    alert("Добър опит, но всички знаем, че не си робот, а сладур! 😊");
}

// Show image verification screen
function showImageCheck() {
    document.getElementById('robotQuestion').classList.remove('active');
    document.getElementById('imageCheck').classList.add('active');
}

// Verify and show Valentine's message
function verify() {
    if (selectedCount === totalImages) {
        document.getElementById('imageCheck').classList.remove('active');
        document.getElementById('valentineMessage').classList.add('active');
    }
}

// Initialize the grid when page loads
window.onload = function() {
    initImageGrid();
};
