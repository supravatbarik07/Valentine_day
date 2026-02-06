// Get elements
const magicBtn = document.getElementById('magicBtn');
const message = document.getElementById('message');
const flowerContainer = document.getElementById('flowerContainer');
const magicSound = document.getElementById('magicSound');

// Flower emojis
const flowers = ['🌹', '🌺', '🌸', '🌼', '🌻', '💐'];

// Determine number of flowers based on device
const flowerCount = window.innerWidth <= 480 ? 15 : (window.innerWidth <= 768 ? 20 : 30);

// Button click event
magicBtn.addEventListener('click', triggerMagic);

// Add touch support for mobile
magicBtn.addEventListener('touchstart', function(e) {
    e.preventDefault();
    triggerMagic();
});

// Main magic trigger function
function triggerMagic() {
    // Show message
    message.classList.remove('hidden');
    
    // Play sound
    magicSound.currentTime = 0; // Reset to start
    magicSound.play().catch(err => console.log('Audio play failed:', err));
    
    // Create falling flowers
    createFlowers();
    
    // Hide message after 4 seconds
    setTimeout(() => {
        message.classList.add('hidden');
    }, 4000);
}

// Function to create falling flowers
function createFlowers() {
    // Create multiple flowers based on device
    for (let i = 0; i < flowerCount; i++) {
        setTimeout(() => {
            const flower = document.createElement('div');
            flower.className = 'flower';
            
            // Random flower emoji
            flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
            
            // Random horizontal position
            const randomLeft = Math.random() * window.innerWidth;
            flower.style.left = randomLeft + 'px';
            flower.style.top = '-50px';
            
            // Adjust animation duration based on device (faster on mobile for better UX)
            const baseDuration = window.innerWidth <= 768 ? 2.5 : 3.5;
            const duration = baseDuration + Math.random() * 1.5;
            flower.style.animationDuration = duration + 's';
            
            // Add slight horizontal sway
            flower.style.setProperty('--sway', (Math.random() * 20 - 10) + 'px');
            
            flowerContainer.appendChild(flower);
            
            // Remove flower element after animation completes
            setTimeout(() => {
                flower.remove();
            }, duration * 1000);
        }, i * 50); // Stagger the flower creation
    }
}

// Recalculate flower count on window resize
window.addEventListener('resize', () => {
    // Optional: Recalculate if needed
});
