// ============================================================
//  NewsFlash — Mockup UI · app.js
//  Grupo HPMB01-G11 · Politécnico Grancolombiano
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. NAVEGACIÓN ENTRE PANTALLAS (botones superiores + menú del teléfono) ──

  const navBtns     = document.querySelectorAll('.nav-btn');
  const menuBtns    = document.querySelectorAll('.menu-btn');
  const sections    = document.querySelectorAll('.content-section');
  const screenLabel = document.getElementById('activeScreenLabel');

  const screenNames = {
    inicio:  'Inicio',
    perfil:  'Perfil',
    fotos:   'Fotos',
    video:   'Video',
    web:     'Web',
    botones: 'Botones',
  };

  function activateScreen(name) {
    // Secciones de contenido
    sections.forEach(s => s.classList.remove('active'));
    const target = document.getElementById('section-' + name);
    if (target) target.classList.add('active');

    // Nav superior
    navBtns.forEach(b => {
      b.classList.toggle('active', b.dataset.screen === name);
    });

    // Menú del teléfono (izquierdo)
    menuBtns.forEach(b => {
      b.classList.toggle('active', b.dataset.target === name);
    });

    // Etiqueta en panel de info
    if (screenLabel) {
      screenLabel.textContent = screenNames[name] || name;
    }

    // Acciones específicas por pantalla
    if (name === 'video') initVideo();
  }

  // Botones superiores
  navBtns.forEach(btn => {
    btn.addEventListener('click', () => activateScreen(btn.dataset.screen));
  });

  // Botones del menú izquierdo del teléfono
  menuBtns.forEach(btn => {
    btn.addEventListener('click', () => activateScreen(btn.dataset.target));
  });

  // Pantalla inicial
  activateScreen('inicio');


  // ── 2. FOTOS — mostrar descripción al tocar ───────────────────────────────

  const photoItems   = document.querySelectorAll('#photoList .photo-item');
  const photoDescBox = document.getElementById('photoDescBox');
  const photoDescTxt = document.getElementById('photoDescText');
  const descClose    = document.getElementById('descClose');

  photoItems.forEach(item => {
    item.addEventListener('click', () => {
      const desc = item.dataset.desc;
      if (desc && photoDescBox && photoDescTxt) {
        photoDescTxt.textContent = desc;
        photoDescBox.style.display = 'block';
      }
    });
  });

  if (descClose) {
    descClose.addEventListener('click', () => {
      photoDescBox.style.display = 'none';
    });
  }


  // ── 3. VIDEO — reproductor simulado ──────────────────────────────────────

  let videoPlaying  = false;
  let videoProgress = 0;           // porcentaje 0-100
  let videoInterval = null;
  const TOTAL_SECS  = 204;         // 3:24

  function formatTime(secs) {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  function updateVideoUI() {
    const fill      = document.getElementById('progressFill');
    const timeLabel = document.getElementById('timeLabel');
    const playBtn   = document.getElementById('playBtn');
    const ppBtn     = document.getElementById('playPauseBtn');

    const current = Math.round((videoProgress / 100) * TOTAL_SECS);

    if (fill)      fill.style.width = videoProgress + '%';
    if (timeLabel) timeLabel.textContent = formatTime(current) + ' / ' + formatTime(TOTAL_SECS);
    if (playBtn)   playBtn.textContent = videoPlaying ? '⏸' : '▶';
    if (ppBtn)     ppBtn.textContent   = videoPlaying ? '⏸' : '▶';
  }

  function initVideo() {
    videoPlaying  = false;
    videoProgress = 0;
    clearInterval(videoInterval);
    updateVideoUI();
  }

  function togglePlay() {
    videoPlaying = !videoPlaying;
    if (videoPlaying) {
      videoInterval = setInterval(() => {
        videoProgress = Math.min(videoProgress + 0.5, 100);
        updateVideoUI();
        if (videoProgress >= 100) {
          clearInterval(videoInterval);
          videoPlaying = false;
          videoProgress = 0;
          updateVideoUI();
        }
      }, 170);
    } else {
      clearInterval(videoInterval);
    }
    updateVideoUI();
  }

  document.getElementById('playBtn')?.addEventListener('click', togglePlay);
  document.getElementById('playPauseBtn')?.addEventListener('click', togglePlay);

  document.getElementById('rewindBtn')?.addEventListener('click', () => {
    videoProgress = Math.max(videoProgress - 10, 0);
    updateVideoUI();
  });

  document.getElementById('forwardBtn')?.addEventListener('click', () => {
    videoProgress = Math.min(videoProgress + 10, 100);
    updateVideoUI();
  });

  // Clic en barra de progreso
  document.querySelector('.progress-bar')?.addEventListener('click', (e) => {
    const bar  = e.currentTarget;
    const rect = bar.getBoundingClientRect();
    videoProgress = ((e.clientX - rect.left) / rect.width) * 100;
    updateVideoUI();
  });


  // ── 4. WEB — simular carga de URL ────────────────────────────────────────

  const urlInput      = document.getElementById('urlInput');
  const goBtn         = document.getElementById('goBtn');
  const wbUrlDisplay  = document.getElementById('wbUrlDisplay');
  const webviewContent = document.getElementById('webviewContent');

  function loadURL() {
    let url = urlInput ? urlInput.value.trim() : '';
    if (!url) return;

    // Mostrar dominio en la barra
    let displayUrl = url.replace(/^https?:\/\/(www\.)?/, '').split('/')[0];
    if (wbUrlDisplay) wbUrlDisplay.textContent = displayUrl;

    // Simular página cargada
    if (webviewContent) {
      webviewContent.innerHTML = `
        <div class="web-loaded-title">📰 ${displayUrl}</div>
        <div class="web-line" style="width:92%"></div>
        <div class="web-line" style="width:78%"></div>
        <div class="web-line" style="width:85%"></div>
        <div class="web-line" style="width:60%"></div>
        <div class="web-line" style="width:90%; margin-top:8px"></div>
        <div class="web-line" style="width:70%"></div>
        <div class="web-line" style="width:82%"></div>
        <div class="web-line" style="width:55%; margin-top:8px"></div>
        <div class="web-line" style="width:88%"></div>
        <div class="web-line" style="width:74%"></div>
      `;
    }
  }

  goBtn?.addEventListener('click', loadURL);

  urlInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') loadURL();
  });


  // ── 5. BOTONES — toast al tocar titular ──────────────────────────────────

  const newsBtns = document.querySelectorAll('.news-btn');
  const toast    = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  newsBtns.forEach(btn => {
    btn.addEventListener('click', () => showToast(btn.dataset.msg || 'Abriendo nota...'));
  });

});
