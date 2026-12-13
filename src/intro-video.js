const intro = document.querySelector('.intro');
const videoSource = '/video/Girl_playing_the_piano_d084ef64.mp4';

if (intro) {
  const replacement = document.createElement('div');
  replacement.className = 'intro intro-video-gate';
  replacement.setAttribute('role', 'dialog');
  replacement.setAttribute('aria-label', 'Odelia Piano House introduction');
  replacement.innerHTML = `<video id="intro-video" autoplay muted playsinline preload="auto"><source src="${videoSource}" type="video/mp4">Your browser does not support video playback.</video><button id="skip-intro" type="button">Skip introduction</button>`;
  intro.replaceWith(replacement);

  const video = replacement.querySelector('#intro-video');
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    replacement.classList.add('is-leaving');
    window.setTimeout(() => replacement.remove(), 700);
  };

  video?.addEventListener('ended', finish, { once: true });
  replacement.querySelector('#skip-intro')?.addEventListener('click', finish, { once: true });
  window.setTimeout(finish, 12000);
  video?.play().catch(finish);
}
