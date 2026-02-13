// Hämta referenser till elementen
const button = document.getElementById('label1');
const messageArea = document.getElementById('messageArea');

// Lägg till en click-händelselyssnare på knappen
button.addEventListener('click', function() {
    messageArea.textContent = 'Hello World!';
});
