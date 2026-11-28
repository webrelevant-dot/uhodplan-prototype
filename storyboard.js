const dialog = document.querySelector('#viewer');
const image = document.querySelector('#viewer-image');
const title = document.querySelector('#viewer-title');
const caption = document.querySelector('#viewer-caption');
let opener = null;
document.querySelectorAll('[data-frame]').forEach(frame => {
  frame.addEventListener('click', () => {
    opener = frame;
    const copy = frame.cloneNode(true);
    copy.removeAttribute('data-frame');
    copy.removeAttribute('data-title');
    copy.removeAttribute('data-caption');
    copy.setAttribute('tabindex', '-1');
    copy.setAttribute('aria-hidden', 'true');
    image.replaceChildren(copy);
    title.textContent = frame.dataset.title;
    caption.textContent = frame.dataset.caption;
    dialog.showModal();
  });
});
document.querySelector('#viewer-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { image.replaceChildren(); if (opener) opener.focus(); });
