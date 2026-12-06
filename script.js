// Step 3: Simple JavaScript functions

// Function to show a message when car cards are clicked
function showMessage(carName) {
    // Get reference to the HTML element with id 'message'
    const messageDiv = document.getElementById('message');
    
    // Set the inner HTML content using template literal (backticks allow ${} interpolation)
    messageDiv.innerHTML = `You clicked on ${carName}! 🏎️<br>This shows JavaScript responding to clicks.`;
    
    // Make the message more visible by applying CSS styles directly via JavaScript
    messageDiv.style.backgroundColor = '#fff3cd';  // Light yellow background
    messageDiv.style.padding = '15px';             // Add space inside the element
    messageDiv.style.borderRadius = '10px';        // Rounded corners
    messageDiv.style.border = '2px solid #ffc107'; // Yellow border, 2px thick
}

// Function to change the page theme
let isDarkTheme = false; // Global variable to track current theme state (starts with light theme)

function changeTheme() {
    // Get reference to the document body element
    const body = document.body;
    
    // Check current theme state and toggle accordingly
    if (isDarkTheme) {
        // Currently dark, switch to light
        body.classList.remove('dark-theme');      // Remove CSS class 'dark-theme' from body
        document.getElementById('message').innerHTML = 'Theme changed to Light! ☀️';
        isDarkTheme = false;                      // Update state variable
    } else {
        // Currently light, switch to dark
        body.classList.add('dark-theme');         // Add CSS class 'dark-theme' to body
        document.getElementById('message').innerHTML = 'Theme changed to Dark! 🌙';
        isDarkTheme = true;                       // Update state variable
    }
}

    // Function to calculate total price
function showTotalPrice() {
    // Define prices as constants (immutable values)
    const ferrarif80 = 3900000;  // Price in pounds
    const lamborghiniaventador = 750000;   // Price in pounds
    const bugattitourbillion = 4400000;       // Price in pounds
    
    // Calculate total by adding all prices
    const total = ferrarif80 + lamborghiniaventador + bugattitourbillion;
    
    // Display the calculated total in the message div
    document.getElementById('message').innerHTML =
        `Total collection value: £${total}<br>💰 These are some expensive cars!`;
}

// Show a welcome message when the page loads
window.onload = function() {
    // setTimeout delays execution of the function by specified milliseconds
    setTimeout(function() {
        // This runs 1 second (1000ms) after the page finishes loading
        document.getElementById('message').innerHTML =
            'Welcome! Try clicking the car cards or buttons above! 👆';
    }, 1000); // 1000 milliseconds = 1 second delay
} 