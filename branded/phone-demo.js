const params = new URLSearchParams(location.search);
if (matchMedia('(max-width: 600px) and (pointer: coarse)').matches && params.get('frame') !== '1') {
  location.replace('app.html?device=phone' + location.hash);
} else {
  const phone = document.querySelector('#phone');
  const space = document.querySelector('#phone-space');
  const frame = document.querySelector('#care-app');
  const content = document.querySelector('#content-app');
  const pane = document.querySelector('.device-pane');
  let size = 100;
  function resize() {
    const style = getComputedStyle(pane);
    const heading = pane.querySelector('.pane-title');
    const gap = heading.offsetHeight ? parseFloat(style.rowGap) || 0 : 0;
    const availableHeight = Math.max(1, pane.clientHeight - heading.offsetHeight - gap - 8);
    const availableWidth = Math.max(1, pane.clientWidth - 12);
    const scale = Math.min(availableWidth / 464, availableHeight / 980) * size / 100;
    phone.style.transform = `scale(${scale})`;
    space.style.width = `${464 * scale}px`;
    space.style.height = `${980 * scale}px`;
    space.style.visibility = 'visible';
    const contentFrame = document.querySelector('.content-frame');
    if (contentFrame.clientWidth && contentFrame.clientHeight) {
      const readingScale = Math.min(1.3, contentFrame.clientWidth / 440);
      content.style.width = '440px';
      content.style.marginLeft = `${Math.max(0, (contentFrame.clientWidth - 440 * readingScale) / 2)}px`;
      content.style.height = `${contentFrame.clientHeight / readingScale}px`;
      content.style.transformOrigin = 'top left';
      content.style.transform = `scale(${readingScale})`;
    }
    document.querySelector('#size-label').textContent = size === 100 ? 'В окно' : `${size}%`;
    document.querySelector('#smaller').disabled = size <= 70;
    document.querySelector('#larger').disabled = size >= 100;
  }
  document.querySelector('#smaller').addEventListener('click', () => { size = Math.max(70, size - 10); resize(); });
  document.querySelector('#larger').addEventListener('click', () => { size = Math.min(100, size + 10); resize(); });
  document.querySelector('#fit').addEventListener('click', () => { size = 100; resize(); });
  addEventListener('resize', resize);
  window.visualViewport?.addEventListener('resize', resize);
  new ResizeObserver(resize).observe(pane);
  new ResizeObserver(resize).observe(document.querySelector('.content-frame'));
  if (location.hash) {
    frame.src = 'app.html?device=phone' + location.hash;
    content.src = 'app.html?view=presentation' + location.hash;
  }
  addEventListener('message', event => {
    if (event.origin !== location.origin) return;
    const target = event.source === frame.contentWindow ? content : event.source === content.contentWindow ? frame : null;
    if (!target) return;
    if (event.data?.type === 'care-video-playing') {
      target.contentWindow.postMessage({type:'care-video-pause'}, location.origin);
      return;
    }
    if (event.data?.type === 'care-scroll-update') {
      target.contentWindow.postMessage({...event.data, type:'care-scroll-apply'}, location.origin);
      return;
    }
    if (event.data?.type !== 'care-view-update') return;
    history.replaceState(null, '', location.pathname + location.search + event.data.route);
    target.contentWindow.postMessage({...event.data, type:'care-view-apply'}, location.origin);
  });
  resize();
}
