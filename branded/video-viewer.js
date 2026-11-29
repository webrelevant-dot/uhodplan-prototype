/* Shared viewer: one top-level player for the presentation and for the phone. */
(() => {
  let viewer;
  let opener;
  function createViewer() {
    viewer = document.createElement('dialog');
    viewer.className = 'care-video-viewer';
    viewer.setAttribute('aria-labelledby', 'care-video-title');
    viewer.innerHTML = `<div class="care-video-shell">
      <header class="care-video-header"><div><span>ВИДЕОУРОК · 30 СЕК</span><h2 id="care-video-title">Как помогать при передвижении</h2></div>
        <button type="button" class="care-video-close" aria-label="Закрыть видео">×</button></header>
      <div class="care-video-stage"><video controls playsinline preload="metadata" poster="../assets/video/walking-poster.jpg" aria-label="Помощь во время прогулки"><source src="../assets/video/walking-lesson.mp4" type="video/mp4">Ваш браузер не поддерживает видео. <a href="../assets/video/walking-lesson.mp4">Скачать видео</a></video></div>
      <div class="care-video-footer"><p class="care-rotate-hint"><span aria-hidden="true">↻</span> Поверните телефон горизонтально, чтобы видео было крупнее</p><button type="button" class="care-video-fullscreen">⛶ &nbsp;На весь экран</button></div>
    </div>`;
    document.body.append(viewer);
    const video = viewer.querySelector('video');
    viewer.querySelector('.care-video-close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('close', () => { video.pause(); video.currentTime = 0; opener?.focus(); });
    viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
    const fullscreen = viewer.querySelector('.care-video-fullscreen');
    if (!video.requestFullscreen && !video.webkitEnterFullscreen) fullscreen.hidden = true;
    fullscreen.addEventListener('click', () => {
      try {
        if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
        else video.requestFullscreen?.().catch(() => {});
      } catch (_) { /* The large viewer remains available if fullscreen is unavailable. */ }
    });
    document.addEventListener('visibilitychange', () => { if (document.hidden) video.pause(); });
    return video;
  }
  window.openCareVideo = () => {
    const video = viewer ? viewer.querySelector('video') : createViewer();
    if (viewer.open) return;
    opener = document.activeElement;
    viewer.showModal();
    // Calling play directly from the user's tap preserves browser autoplay permission.
    video.play().catch(() => { /* Native controls allow the viewer to start manually. */ });
  };
})();
