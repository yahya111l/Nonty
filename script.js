function openEnvelope(event) {
    event.stopPropagation();
    const envelope = document.getElementById('envelope');
    envelope.classList.add('open');

    for (let i = 0; i < 40; i++) {
        setTimeout(createHeart, i * 100);
    }
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-particle');
    heart.innerHTML = ['💖', '❤️', '🌸', '✨'][Math.floor(Math.random() * 4)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 2 + 2) + 's'; 
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}