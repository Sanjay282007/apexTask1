const button = document.getElementById('alertButton');
const modal = document.getElementById('myModal');
const closeBtn = document.querySelector('.close-btn'); 

function showStyledPopup() {
    modal.style.display = 'block';
}

function hideStyledPopup() {
    modal.style.display = 'none';
}

button.addEventListener('click', showStyledPopup);

closeBtn.addEventListener('click', hideStyledPopup);

window.addEventListener('click', function(event) {
    if (event.target === modal) {
        hideStyledPopup();
    }
});