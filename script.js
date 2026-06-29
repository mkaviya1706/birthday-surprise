const pages = Array.from(document.querySelectorAll('.page'));
const nextButtons = document.querySelectorAll('[data-next]');
const choiceButtons = document.querySelectorAll('[data-choice]');
const choiceResult = document.getElementById('choice-result');
const letterText = document.getElementById('letter-text');
const galleryImage = document.getElementById('gallery-image');
const galleryCaption = document.getElementById('gallery-caption');
const loadingFill = document.getElementById('loading-fill');
const loadingProgressLabel = document.getElementById('loading-progress-label');
const loadingText = document.getElementById('loading-text');
const music = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');
const heartLayer = document.getElementById('heart-layer');
const sparkleLayer = document.getElementById('sparkle-layer');
const confettiLayer = document.getElementById('confetti-layer');

let currentPage = 0;
let galleryIndex = 0;
let isMusicPlaying = false;

const galleryImages = [
  { src: 'photos/photo1.jpg', caption: '💜 Beautiful Memories' },
  { src: 'photos/photo2.jpg', caption: '😂 Forever Friends' },
  { src: 'photos/photo3.jpg', caption: '🌸 My Favourite Smile' },
  { src: 'photos/photo4.jpg', caption: '❤️ Unforgettable Moments' }
];

const letter = `Dear KK,

Happy Birthday to the most amazing person! 🎂💜

There are so many things I want to tell you, but I don't know where to start.

I like you so much—not just because you're a good friend, but because you're such a genuinely good person.

You're always positive no matter what happens.

Whenever I talk to you, my whole day becomes brighter.

I've learned so many things from you.

🤭 I have a little confession...

Sometimes, when you're talking to someone else, I secretly wish I could steal you back for a conversation.

That's just how special you are to me.

No words can explain how much you mean to me.

I don't even know how we became such close friends, but I'm really grateful that we did.

I hope this friendship lasts forever.

After college, this will always be my number.

Whenever you feel like talking...

Whether you're happy, sad, excited or bored...

I'm only one call away.

Thank you for being such an important part of my life.

Happy Birthday once again KK.

May all your dreams come true.

❤️ With Lots of Love ❤️

Kaviya`;

function showPage(index) {
  if (index < 0 || index >= pages.length) return;
  currentPage = index;
  pages.forEach((page, i) => page.classList.toggle('active', i === index));

  if (index === 1) {
    startTypewriter();
  }

  if (index === 2) {
    choiceResult.classList.remove('active');
    choiceResult.innerHTML = '';
  }

  if (index === 3) {
    galleryIndex = 0;
    slideshowActive = true;
    updateGallery();
    clearTimeout(galleryTimer);
    galleryTimer = setTimeout(() => showNextImage(), 6000);
  } else {
    clearTimeout(galleryTimer);
    slideshowActive = false;
  }

  if (index === 6) {
    createHearts(14);
    createSparkles(16);
    startFinalSequence();
  }
}

function handleNextPage(step) {
  if (step === 1) {
    showPage(1);
  } else if (step === 2) {
    showPage(2);
  } else if (step === 3) {
    showPage(3);
  } else if (step === 4) {
    showPage(4);
  } else if (step === 5) {
    showPage(5);
  } else if (step === 6) {
    showPage(6);
  }
}

nextButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const step = Number(button.getAttribute('data-next'));
    handleNextPage(step);
  });
});

choiceButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const choice = button.getAttribute('data-choice');
    if (choice === 'yes') {
      choiceResult.innerHTML = `
        <h3>🥹</h3>
        <p>I knew you'd say YES.</p>
        <p>Still...</p>
        <p>I wanted to hear it from you.</p>
        <p>Thank you for choosing me as your best friend.</p>
        <p>Promise me...</p>
        <p>No matter where life takes us...</p>
        <p>Let's always stay together.</p>
        <button class="primary-btn" id="promise-btn">💜 I Promise</button>
      `;
      choiceResult.classList.add('active');
      document.getElementById('promise-btn').addEventListener('click', () => showPage(3));
      createConfetti(80);
    } else {
      choiceResult.innerHTML = `
        <h3>😂 Nice try KK!</h3>
        <p>I know you'll choose YES.</p>
        <p>I'm giving you another chance.</p>
        <button class="primary-btn" id="retry-btn">Choose Again</button>
      `;
      choiceResult.classList.add('active');
      document.getElementById('retry-btn').addEventListener('click', () => {
        choiceResult.classList.remove('active');
        choiceResult.innerHTML = '';
      });
      createConfetti(40);
    }
  });
});

function startTypewriter() {
  letterText.innerHTML = '';
  let index = 0;
  const speed = 20;
  const interval = setInterval(() => {
    letterText.innerHTML += letter[index] === '\n' ? '<br />' : letter[index];
    index += 1;
    if (index >= letter.length) {
      clearInterval(interval);
    }
  }, speed);
}

let galleryTimer = null;
let slideshowActive = false;

function updateGallery() {
  galleryImage.classList.remove('visible');
  setTimeout(() => {
    galleryImage.src = galleryImages[galleryIndex].src;
    galleryImage.alt = galleryImages[galleryIndex].caption;
    galleryCaption.textContent = galleryImages[galleryIndex].caption;
    galleryImage.classList.add('visible');
  }, 220);
}

function showNextImage() {
  if (!slideshowActive) return;

  if (galleryIndex >= galleryImages.length - 1) {
    clearTimeout(galleryTimer);
    slideshowActive = false;
    galleryImage.classList.remove('visible');
    setTimeout(() => {
      showPage(4);
    }, 1000);
    return;
  }

  galleryIndex += 1;
  updateGallery();
  galleryTimer = setTimeout(() => showNextImage(), 6000);
}

function createHearts(count) {
  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '💜';
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.top = `${Math.random() * 100}vh`;
    heart.style.animationDuration = `${4 + Math.random() * 4}s`;
    heart.style.animationDelay = `${Math.random() * 2}s`;
    heartLayer.appendChild(heart);
    setTimeout(() => heart.remove(), 9000);
  }
}

function createSparkles(count) {
  for (let i = 0; i < count; i += 1) {
    const sparkle = document.createElement('span');
    sparkle.className = 'sparkle';
    sparkle.style.left = `${Math.random() * 100}vw`;
    sparkle.style.top = `${Math.random() * 100}vh`;
    sparkle.style.animationDelay = `${Math.random() * 2}s`;
    sparkleLayer.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 5000);
  }
}

function createConfetti(count) {
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.top = `${Math.random() * -10}vh`;
    piece.style.background = ['#ff71b6', '#8f6fff', '#ffe27a', '#a3ffaf'][Math.floor(Math.random() * 4)];
    piece.style.animationDuration = `${2 + Math.random() * 2}s`;
    confettiLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 5000);
  }
}

function createBalloons(count) {
  for (let i = 0; i < count; i += 1) {
    const balloon = document.createElement('div');
    balloon.className = 'balloon';
    balloon.style.left = `${Math.random() * 100}vw`;
    balloon.style.bottom = `${-5 + Math.random() * 10}vh`;
    balloon.style.animationDelay = `${Math.random() * 2}s`;
    balloon.style.animationDuration = `${5 + Math.random() * 4}s`;
    document.body.appendChild(balloon);
    setTimeout(() => balloon.remove(), 10000);
  }
}

function startFinalSequence() {
  const finalPage = document.getElementById('page-7');
  const loadingCard = finalPage.querySelector('.loading-card');
  loadingCard.classList.remove('fade-out', 'ending-card');
  loadingCard.querySelector('h1').textContent = 'Loading Memories...';
  loadingFill.style.width = '0%';
  loadingProgressLabel.textContent = '0%';
  loadingText.classList.remove('visible');
  loadingText.innerHTML = 'Starting the magic...';
  loadingText.classList.add('visible');
  createConfetti(140);
  createBalloons(10);

  let progress = 0;
  const progressInterval = setInterval(() => {
    progress += 1;
    loadingFill.style.width = `${progress}%`;
    loadingProgressLabel.textContent = `${progress}%`;

    if (progress === 100) {
      clearInterval(progressInterval);
      const lines = ['Dear KK...', 'Thank You...', 'For Every Laugh...', 'Every Memory...', 'Every Smile...'];
      let lineIndex = 0;

      const revealLine = () => {
        if (lineIndex >= lines.length) {
          loadingText.innerHTML = `
            <div class="final-message">🎊 HAPPY BIRTHDAY KK 🎊</div>
            <div class="final-message">With Love,</div>
            <div class="final-message">Kaviya 💜</div>
          `;
          loadingText.classList.add('visible');
          createConfetti(220);
          createHearts(40);
          createSparkles(40);

          setTimeout(() => {
            beginEmotionalEnding();
          }, 2200);
          return;
        }

        loadingText.innerHTML = lines[lineIndex];
        loadingText.classList.add('visible');
        lineIndex += 1;
        setTimeout(revealLine, 900);
      };

      setTimeout(revealLine, 700);
    }
  }, 40);
}

function beginEmotionalEnding() {
  const finalPage = document.getElementById('page-7');
  const loadingCard = finalPage.querySelector('.loading-card');
  const endingLines = [
    '💜',
    'No matter how many friends we make...',
    'No matter where life takes us...',
    'Promise me one thing...',
    'If someone asks,',
    '"Who\'s your best friend?"',
    'Don\'t think too much...',
    'Just proudly say...',
    '"Kaviya." 😂❤️',
    '😂',
    'Just kidding...',
    '(But seriously...',
    'Don\'t forget me. 🥺💜)',
    '🌸',
    'See you in college tomorrow... 💜',
    'Don\'t act like you didn\'t smile. 😌✨',
    'With lots of love,',
    '❤️ Kaviya ❤️',
    '━━━━━━━━━━━━━━━━━━━━━━',
    '💜 Friendship Status 💜',
    '████████████████ 100%',
    '✨ Best Friends Forever ✨',
    '♾️ Lifetime Validity',
    '━━━━━━━━━━━━━━━━━━━━━━'
  ];

  loadingCard.classList.add('fade-out');
  document.querySelectorAll('.confetti-piece, .balloon').forEach((piece) => {
    piece.style.opacity = '0';
  });

  setTimeout(() => {
    loadingCard.classList.remove('fade-out');
    loadingCard.classList.add('ending-card');
    loadingText.innerHTML = '';
    loadingText.classList.remove('visible');

    let lineIndex = 0;
    const showNextLine = () => {
      if (lineIndex >= endingLines.length) {
        const footer = document.createElement('div');
        footer.className = 'ending-footer';
        footer.textContent = 'Made with ❤️ only for KK.';
        loadingText.appendChild(footer);
        return;
      }

      const line = document.createElement('div');
      line.className = 'ending-line';
      if (lineIndex === 0 || lineIndex === 9 || lineIndex === 13 || lineIndex === 17 || lineIndex === 18 || lineIndex === 19 || lineIndex === 20 || lineIndex === 21 || lineIndex === 22 || lineIndex === 23) {
        line.classList.add('small');
      }
      line.innerHTML = endingLines[lineIndex];
      loadingText.appendChild(line);

      requestAnimationFrame(() => {
        line.classList.add('show');
      });

      lineIndex += 1;
      setTimeout(showNextLine, 2000);
    };

    showNextLine();
    clearInterval(window.endingHeartInterval);
    window.endingHeartInterval = setInterval(() => createHearts(2), 1500);
    setTimeout(() => {
      clearInterval(window.endingHeartInterval);
    }, 30000);
  }, 1600);
}

async function toggleMusic() {
  try {
    if (music.paused) {
      music.volume = 0.25;
      await music.play();
      isMusicPlaying = true;
      musicToggle.textContent = '♫ Music On';
      musicToggle.classList.add('playing');
    } else {
      music.pause();
      isMusicPlaying = false;
      musicToggle.textContent = '▶ Play Music';
      musicToggle.classList.remove('playing');
    }
  } catch (error) {
    isMusicPlaying = false;
    musicToggle.textContent = '▶ Play Music';
    musicToggle.classList.remove('playing');
  }
}

musicToggle.addEventListener('click', toggleMusic);

document.addEventListener('pointerdown', () => {
  if (!isMusicPlaying) {
    toggleMusic();
  }
}, { once: true });

showPage(0);
createSparkles(30);
createHearts(20);
