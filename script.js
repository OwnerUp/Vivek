
const joinBtn = document.querySelector('.join-btn');

// Hover glow effect
joinBtn.addEventListener('mouseenter',()=>{
    joinBtn.style.boxShadow='0 0 35px #fff700';
});

joinBtn.addEventListener('mouseleave',()=>{
    joinBtn.style.boxShadow='0 0 20px #ffe600';
});

// Click sound effect
const clickSound = new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3');

joinBtn.addEventListener('click', () => {
    clickSound.play();
});

// Small popup animation
joinBtn.addEventListener('mousedown', () => {
    joinBtn.style.transform = 'scale(0.95)';
});

joinBtn.addEventListener('mouseup', () => {
    joinBtn.style.transform = 'scale(1.05)';
});

setInterval(() => {
    joinBtn.classList.toggle('pulse');
}, 1200);
