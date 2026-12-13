const intro = document.querySelector('.intro');
const header = document.querySelector('header');
const videoSource = '/video/Girl_playing_the_piano_035fb52f.mp4';

if (intro && header) {
  const gate = document.createElement('div');
  gate.className = 'intro-video-gate';
  gate.setAttribute('role', 'region');
  gate.setAttribute('aria-label', 'Odelia Piano House introduction video');
  gate.innerHTML = `<video id="intro-video" autoplay playsinline preload="auto"><source src="${videoSource}" type="video/mp4">Your browser does not support video playback.</video><button id="intro-sound" class="intro-sound" type="button" hidden>Tap for sound</button><button id="play-intro" class="intro-play" type="button" hidden>Play introduction</button><button id="skip-intro" type="button" aria-label="Close introduction video">Close ×</button>`;
  intro.remove();
  header.append(gate);

  const video = gate.querySelector('#intro-video');
  const soundButton = gate.querySelector('#intro-sound');
  const playButton = gate.querySelector('#play-intro');
  const unlockEvents = ['pointerdown', 'keydown', 'touchstart'];
  let finished = false;

  const showSoundPrompt = () => { soundButton.hidden = !video.muted; };
  const enableSound = () => {
    video.muted = false;
    video.volume = 1;
    video.play().then(() => {
      playButton.hidden = true;
      showSoundPrompt();
      unlockEvents.forEach(type => document.removeEventListener(type, enableSound, true));
    }).catch(() => {
      playButton.hidden = false;
    });
  };
  const finish = () => {
    if (finished) return;
    finished = true;
    unlockEvents.forEach(type => document.removeEventListener(type, enableSound, true));
    gate.classList.add('is-leaving');
    window.setTimeout(() => gate.remove(), 700);
  };

  video.volume = 1;
  video.muted = false;
  video.play().then(showSoundPrompt).catch(() => {
    video.muted = true;
    video.play().then(showSoundPrompt).catch(() => { playButton.hidden = false; });
  });

  unlockEvents.forEach(type => document.addEventListener(type, enableSound, { capture: true }));
  video.addEventListener('volumechange', showSoundPrompt);
  video.addEventListener('playing', () => { playButton.hidden = true; });
  video.addEventListener('ended', finish, { once: true });
  gate.querySelector('#skip-intro').addEventListener('click', e => { e.stopPropagation(); finish(); });
  window.setTimeout(() => { if (video.paused && !finished) playButton.hidden = false; }, 1500);
}
