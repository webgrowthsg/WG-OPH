const intro = document.querySelector('.intro');
const videoSource = '/video/Girl_playing_the_piano_035fb52f.mp4';
const introStorageKey = 'odelia-intro-video-v3';

if (intro) {
  const replacement = document.createElement('div');
  replacement.className = 'intro intro-video-gate';
  replacement.setAttribute('role', 'dialog');
  replacement.setAttribute('aria-label', 'Odelia Piano House introduction');
  replacement.innerHTML = `<video id="intro-video" autoplay muted playsinline preload="auto"><source src="${videoSource}" type="video/mp4">Your browser does not support video playback.</video><button id="play-intro" class="intro-play" type="button" hidden>Play introduction</button><button id="skip-intro" type="button">Skip introduction</button>`;
  intro.replaceWith(replacement);

  const video = replacement.querySelector('#intro-video');
  const playButton = replacement.querySelector('#play-intro');
  let finished = false;
  const markSeen = () => {
    try {
      sessionStorage.setItem(introStorageKey, '1');
    } catch {}
  };
  const finish = () => {
    if (finished) return;
    finished = true;
    markSeen();
    replacement.classList.add('is-leaving');
    window.setTimeout(() => replacement.remove(), 700);
  };
  const revealPlayButton = () => {
    if (!playButton) return;
    video.controls = true;
    playButton.hidden = false;
  };
  const startPlayback = () => {
    video.play().then(() => {
      if (playButton) playButton.hidden = true;
      video.controls = false;
    }).catch(revealPlayButton);
  };

  video.muted = true;
  video.addEventListener('playing', () => {
    if (playButton) playButton.hidden = true;
  });
  video.addEventListener('ended', finish, { once: true });
  replacement.querySelector('#skip-intro')?.addEventListener('click', finish, { once: true });
  playButton?.addEventListener('click', startPlayback);
  video.load();
  startPlayback();
  window.setTimeout(() => {
    if (video.paused) revealPlayButton();
  }, 1500);
  window.setTimeout(finish, 30000);
}
