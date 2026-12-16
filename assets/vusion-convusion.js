(function () {
  if (window.vusionConvusion) return;
  window.vusionConvusion = true;

  // Aftermovies: play the Shopify video in data-video-src; empty shows "Video coming soon".
  document.addEventListener('click', function (event) {
    var btn = event.target.closest('[data-convusion-play]');
    if (!btn) return;
    var frame = btn.closest('.vusion-convusion-film__frame');
    var video = frame && frame.querySelector('.vusion-convusion-film__video');
    if (!video) return;

    var src = (video.getAttribute('data-video-src') || '').trim();
    if (!src) {
      frame.classList.add('is-notice');
      setTimeout(function () {
        frame.classList.remove('is-notice');
      }, 2200);
      return;
    }

    if (!video.getAttribute('src')) video.setAttribute('src', src);
    frame.classList.add('is-playing');
    document.querySelectorAll('.vusion-convusion-film__video').forEach(function (other) {
      if (other !== video) other.pause();
    });
    var playing = video.play();
    if (playing && playing.catch) playing.catch(function () {});
  });

  // Ticket-updates signup modal.
  var lastFocus = null;

  function getModal() {
    return document.getElementById('ConvusionSignup');
  }

  function openSignup() {
    var modal = getModal();
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    var input = modal.querySelector('input[type="email"]');
    if (input) {
      setTimeout(function () {
        input.focus();
      }, 50);
    }
  }

  function closeSignup() {
    var modal = getModal();
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener('click', function (event) {
    if (event.target.closest('[data-open-signup]')) {
      event.preventDefault();
      openSignup();
      return;
    }
    if (event.target.closest('[data-close-signup]') || event.target === getModal()) {
      closeSignup();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeSignup();
  });

  // Shopify returns with ?customer_posted=true (success) or renders form errors: reopen the modal.
  function reopenAfterPost() {
    var modal = getModal();
    if (!modal) return;
    if (/customer_posted=true/.test(window.location.search) || modal.hasAttribute('data-has-result')) {
      openSignup();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', reopenAfterPost);
  } else {
    reopenAfterPost();
  }
})();
