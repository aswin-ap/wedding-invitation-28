/**
 * Aswin & Athira — The Wedding Celebration at Kodanat Mana
 * Production Interactive Controller (Vanilla JS)
 */

(function () {
  'use strict';

  // =========================================================================
  // 0. INITIALIZATION & HELPERS
  // =========================================================================
  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  // Luxury Toast Notification
  let toastTimeout = null;
  function showToast(message, iconName = 'sparkles') {
    const toast = document.getElementById('luxury-toast');
    const toastText = document.getElementById('luxury-toast-text');
    const toastIcon = document.getElementById('luxury-toast-icon');
    if (!toast || !toastText) return;

    toastText.textContent = message;
    if (toastIcon) {
      toastIcon.setAttribute('data-lucide', iconName);
      refreshIcons();
    }

    toast.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
    toast.classList.add('translate-y-0', 'opacity-100');

    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
      toast.classList.remove('translate-y-0', 'opacity-100');
    }, 3600);
  }

  window.showToast = showToast;

  // =========================================================================
  // 1. STICKY NAVBAR, SCROLL PROGRESS & SCROLL SPY
  // =========================================================================
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scroll-progress');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function handleScroll() {
    const scrollY = window.scrollY;

    if (navbar) {
      if (scrollY > 50) {
        navbar.classList.add(
          'lg:bg-emerald-950/95',
          'lg:backdrop-blur-xl',
          'shadow-[0_10px_30px_rgba(0,0,0,0.45)]',
          'py-2.5',
          'lg:py-3.5',
          'lg:border-champagne-500/20'
        );
        navbar.classList.remove(
          'py-3',
          'lg:py-5',
          'lg:bg-transparent',
          'lg:backdrop-blur-none',
          'lg:border-transparent'
        );
      } else {
        navbar.classList.remove(
          'lg:bg-emerald-950/95',
          'lg:backdrop-blur-xl',
          'shadow-[0_10px_30px_rgba(0,0,0,0.45)]',
          'py-2.5',
          'lg:py-3.5',
          'lg:border-champagne-500/20'
        );
        navbar.classList.add(
          'py-3',
          'lg:py-5',
          'lg:bg-transparent',
          'lg:backdrop-blur-none',
          'lg:border-transparent'
        );
      }
    }

    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      scrollProgress.style.width = `${pct}%`;
    }

    let currentSectionId = 'hero';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      if (scrollY >= top) {
        currentSectionId = sec.getAttribute('id');
      }
    });

    if (
      sections.length > 0 &&
      window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24
    ) {
      currentSectionId = sections[sections.length - 1].getAttribute('id');
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (href === `#${currentSectionId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // =========================================================================
  // 2. INTERSECTION OBSERVER FOR SCROLL REVEALS
  // =========================================================================
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      threshold: 0.1,
      rootMargin: '0px 0px -35px 0px',
    }
  );

  document.querySelectorAll('.reveal-elem').forEach((el) => revealObserver.observe(el));

  // =========================================================================
  // 3. FALLING FLOWER PETALS ENGINE & CELEBRATORY BURST
  // =========================================================================
  const petalsContainer = document.getElementById('petals-container');
  const togglePetalsBtn = document.getElementById('toggle-petals-btn');
  const petalColors = ['#DFC27C', '#F6EEDB', '#E0A899', '#FFEAA7', '#FFD54F', '#EBD49D'];
  let petalsEnabled = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function createPetal(isBurst = false) {
    if (!petalsContainer || (!petalsEnabled && !isBurst)) return;
    const maxPetals = isBurst ? 45 : 24;
    if (petalsContainer.children.length > maxPetals) return;

    const petal = document.createElement('div');
    petal.className = 'petal';
    const size = Math.random() * 8 + 6;
    const left = isBurst ? 20 + Math.random() * 60 : Math.random() * 100;
    const duration = isBurst ? Math.random() * 5 + 4.5 : Math.random() * 9 + 8.5;
    const sway = (Math.random() - 0.5) * 90;
    const color = petalColors[Math.floor(Math.random() * petalColors.length)];

    petal.style.width = `${size}px`;
    petal.style.height = `${size * 1.38}px`;
    petal.style.borderRadius = '50% 0 50% 50%';
    petal.style.backgroundColor = color;
    petal.style.left = `${left}vw`;
    petal.style.top = '-24px';
    petal.style.setProperty('--petal-sway', `${sway}px`);
    petal.style.animationDuration = `${duration}s`;
    petal.style.filter = 'blur(0.4px)';

    petalsContainer.appendChild(petal);
    setTimeout(() => {
      petal.remove();
    }, duration * 1000);
  }

  function burstPetals(count = 16) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => createPetal(true), i * 80);
    }
  }
  window.burstPetals = burstPetals;

  for (let i = 0; i < 6; i++) {
    setTimeout(() => createPetal(false), i * 300);
  }
  setInterval(() => createPetal(false), 750);

  if (togglePetalsBtn) {
    togglePetalsBtn.addEventListener('click', () => {
      petalsEnabled = !petalsEnabled;
      togglePetalsBtn.classList.toggle('opacity-50', !petalsEnabled);
      if (!petalsEnabled && petalsContainer) {
        petalsContainer.innerHTML = '';
        showToast('Falling marigold & jasmine petals paused', 'pause');
      } else {
        burstPetals(10);
        showToast('Falling marigold & jasmine petals resumed', 'sparkles');
      }
    });
  }

  // =========================================================================
  // 4. YOUTUBE BACKGROUND MUSIC (https://youtu.be/0_OvwPWMWYU)
  // =========================================================================
  const YT_VIDEO_ID = '0_OvwPWMWYU';
  const ytIframeEl = document.getElementById('yt-bgm-player');
  let ytPlayer = null;
  let ytPlayerReady = false;
  let unmutedConfirmed = false;
  const unlockEvents = [
    'pointerdown',
    'pointerup',
    'touchstart',
    'touchend',
    'touchmove',
    'click',
    'keydown',
    'scroll',
  ];

  // Direct low-latency postMessage helper (fires even before YT.Player API script finishes)
  function sendYtCommand(func, args = []) {
    if (ytIframeEl && ytIframeEl.contentWindow) {
      try {
        ytIframeEl.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func, args }),
          '*'
        );
      } catch (_) {
        // Ignore cross-origin transient state
      }
    }
  }

  function tryStartUnmutedBgm() {
    if (unmutedConfirmed) return;
    sendYtCommand('unMute');
    sendYtCommand('setVolume', [80]);
    sendYtCommand('playVideo');

    if (ytPlayer && ytPlayerReady) {
      try {
        ytPlayer.unMute();
        ytPlayer.setVolume(80);
        ytPlayer.playVideo();
      } catch (_) {
        // Ignore transient player readiness errors
      }
    }
  }

  function removeGestureUnlockListeners() {
    unlockEvents.forEach((evt) => {
      window.removeEventListener(evt, tryStartUnmutedBgm, true);
      document.removeEventListener(evt, tryStartUnmutedBgm, true);
    });
  }

  unlockEvents.forEach((evt) => {
    window.addEventListener(evt, tryStartUnmutedBgm, { capture: true, passive: true });
    document.addEventListener(evt, tryStartUnmutedBgm, { capture: true, passive: true });
  });

  // Trigger immediate launch playback as soon as pre-embedded iframe finishes loading
  if (ytIframeEl) {
    ytIframeEl.addEventListener('load', () => {
      tryStartUnmutedBgm();
      setTimeout(tryStartUnmutedBgm, 250);
      setTimeout(tryStartUnmutedBgm, 800);
    });
  }

  window.onYouTubeIframeAPIReady = function () {
    ytPlayer = new window.YT.Player('yt-bgm-player', {
      events: {
        onReady: function (event) {
          ytPlayerReady = true;

          // Attempt immediate unmuted playback right on launch
          event.target.setVolume(80);
          event.target.unMute();
          event.target.playVideo();

          // Check shortly after: if strict mobile OS policy blocked unmuted start,
          // pre-buffer & stream muted so audio unmutes at 0ms on first scroll/touch
          setTimeout(() => {
            if (!ytPlayer || typeof ytPlayer.getPlayerState !== 'function') return;
            const state = ytPlayer.getPlayerState();
            if (state === window.YT.PlayerState.PLAYING && !ytPlayer.isMuted()) {
              unmutedConfirmed = true;
              removeGestureUnlockListeners();
            } else if (state !== window.YT.PlayerState.PLAYING) {
              ytPlayer.mute();
              ytPlayer.playVideo();
            }
          }, 600);
        },
        onStateChange: function (event) {
          if (event.data === window.YT.PlayerState.ENDED) {
            event.target.seekTo(0);
            event.target.playVideo();
          } else if (
            event.data === window.YT.PlayerState.PLAYING &&
            ytPlayer &&
            typeof ytPlayer.isMuted === 'function' &&
            !ytPlayer.isMuted()
          ) {
            unmutedConfirmed = true;
            removeGestureUnlockListeners();
          }
        },
      },
    });
  };

  // Load YouTube IFrame Player API asynchronously
  (function loadYouTubeApi() {
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.async = true;
    const firstScript = document.getElementsByTagName('script')[0];
    if (firstScript && firstScript.parentNode) {
      firstScript.parentNode.insertBefore(tag, firstScript);
    } else {
      document.head.appendChild(tag);
    }
  })();

  // =========================================================================
  // 5. REAL-TIME COUNTDOWN TIMER
  //    Target: Dec 28, 2026 10:00:00 IST (UTC+5:30) — Wedding Muhurtham
  // =========================================================================
  let targetWeddingDate = new Date('2026-12-28T10:00:00+05:30').getTime();

  if (targetWeddingDate <= Date.now()) {
    const nextYear = new Date().getFullYear() + 1;
    targetWeddingDate = new Date(`${nextYear}-12-28T10:00:00+05:30`).getTime();
  }

  const daysEl = document.getElementById('timer-days');
  const hoursEl = document.getElementById('timer-hours');
  const minutesEl = document.getElementById('timer-minutes');
  const secondsEl = document.getElementById('timer-seconds');

  function updateCountdown() {
    const now = Date.now();
    const distance = Math.max(0, targetWeddingDate - now);

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
    if (secondsEl) {
      secondsEl.textContent = String(seconds).padStart(2, '0');
      secondsEl.classList.add('timer-tick');
      setTimeout(() => secondsEl.classList.remove('timer-tick'), 220);
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // =========================================================================
  // 6. SAVE THE DATE CALENDAR (.ICS) EXPORT & VENUE ADDRESS COPY
  // =========================================================================
  const calendarEvents = {
    all: {
      title: 'Aswin & Athira — The Wedding Ceremony',
      start: '20261228T043000Z',
      end: '20261228T083000Z',
      location:
        'Kodanat Mana (160+ Year Old Heritage Mana), Vellarakkad, Thrissur, Kerala 680584, India',
      description:
        'The Wedding Ceremony at Kodanat Mana (160+ Year Old Traditional Kerala Mana):\\n- Monday, Dec 28, 2026 (Muhurtham starts from 10:00 AM): The Wedding Ceremony (Inside Kodanat Mana • Dress Code: Traditional Wear)\\nNearest Railway Station: Guruvayur Railway Station\\nGoogle Maps: https://www.google.com/maps/place/Kodanat+Mana/data=!4m2!3m1!1s0x0:0x7e9172ab833b3dd6?sa=X&ved=1t:2428&ictx=111',
      filename: 'Aswin-Athira-Wedding-Kodanat-Mana.ics',
    },
  };

  function downloadCalendarEvent(eventKey) {
    const ev = calendarEvents[eventKey] || calendarEvents.all;
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Aswin & Athira Wedding//Kodanat Mana//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${eventKey}-${Date.now()}@aswinathirawedding.com`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
      `DTSTART:${ev.start}`,
      `DTEND:${ev.end}`,
      `SUMMARY:${ev.title}`,
      `LOCATION:${ev.location}`,
      `DESCRIPTION:${ev.description}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = ev.filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    burstPetals(10);
    showToast(`Saved "${ev.title}" to your calendar`, 'calendar-check');
  }

  window.downloadCalendarEvent = downloadCalendarEvent;

  const copyAddressBtn = document.getElementById('copy-address-btn');
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', () => {
      const addr =
        'Kodanat Mana (160+ Year Old Heritage Mana), Vellarakkad, Thrissur, Kerala 680584, India';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(addr).then(() => {
          showToast('Venue address copied to clipboard!', 'check-circle');
        });
      } else {
        showToast(addr, 'map-pin');
      }
    });
  }

  refreshIcons();
})();
