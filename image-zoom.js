(() => {
  const images = [...document.querySelectorAll('.case-page .case-cover img, .case-page .case-gallery .case-visual img')];
  if (!images.length) return;

  let activeFrame = null;
  let activeImage = null;
  let zoom = 1;

  function handleBackdropClick(event) {
    if (event.target === activeFrame) closeZoom();
  }

  function setZoom(nextZoom) {
    zoom = Math.min(3, Math.max(.75, nextZoom));
    activeFrame.style.setProperty('--image-zoom', zoom.toFixed(2));
    const resetButton = activeFrame.querySelector('.image-zoom-reset');
    resetButton.textContent = `${Math.round(zoom * 100)}%`;
    resetButton.setAttribute('aria-label', `Reset image zoom (currently ${Math.round(zoom * 100)}%)`);
  }

  function closeZoom() {
    if (!activeFrame) return;
    activeFrame.classList.remove('is-enlarged');
    activeFrame.removeAttribute('role');
    activeFrame.removeAttribute('aria-modal');
    activeFrame.removeAttribute('aria-label');
    activeFrame.style.removeProperty('--image-zoom');
    activeFrame.querySelector('.image-zoom-controls')?.remove();
    activeFrame.querySelector('.image-enlarger-close')?.remove();
    activeFrame.removeEventListener('click', handleBackdropClick);
    activeImage.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('image-zoom-open');
    const returnTarget = activeImage;
    activeFrame = null;
    activeImage = null;
    returnTarget.focus();
  }

  function openZoom(image) {
    if (activeImage === image) {
      setZoom(zoom + .25);
      return;
    }
    if (activeFrame) closeZoom();
    activeImage = image;
    activeFrame = image.closest('.case-visual, .case-cover');
    zoom = 1;
    activeFrame.classList.add('is-enlarged');
    activeFrame.setAttribute('role', 'dialog');
    activeFrame.setAttribute('aria-modal', 'true');
    activeFrame.setAttribute('aria-label', `Image preview: ${image.alt || 'case study image'}`);
    activeImage.setAttribute('aria-expanded', 'true');
    document.body.classList.add('image-zoom-open');

    const controls = document.createElement('div');
    controls.className = 'image-zoom-controls';
    controls.addEventListener('click', event => event.stopPropagation());

    const zoomOut = document.createElement('button');
    zoomOut.type = 'button';
    zoomOut.textContent = '−';
    zoomOut.setAttribute('aria-label', 'Zoom out');
    zoomOut.addEventListener('click', () => setZoom(zoom - .25));

    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'image-zoom-reset';
    reset.textContent = '100%';
    reset.setAttribute('aria-label', 'Reset image zoom');
    reset.addEventListener('click', () => setZoom(1));

    const zoomIn = document.createElement('button');
    zoomIn.type = 'button';
    zoomIn.textContent = '+';
    zoomIn.setAttribute('aria-label', 'Zoom in');
    zoomIn.addEventListener('click', () => setZoom(zoom + .25));

    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'image-enlarger-close';
    close.textContent = '×';
    close.setAttribute('aria-label', 'Close image preview');
    close.addEventListener('click', closeZoom);

    controls.append(zoomOut, reset, zoomIn);
    activeFrame.append(controls, close);
    activeFrame.addEventListener('click', handleBackdropClick);
    setZoom(1);
    close.focus();
  }

  images.forEach(image => {
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-expanded', 'false');
    image.setAttribute('aria-label', `Open image zoom: ${image.alt || 'case study image'}`);
    image.addEventListener('click', () => openZoom(image));
    image.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openZoom(image);
      }
    });
  });

  document.addEventListener('keydown', event => {
    if (!activeFrame) return;
    if (event.key === 'Escape') closeZoom();
    if (event.key === '+' || event.key === '=') setZoom(zoom + .25);
    if (event.key === '-') setZoom(zoom - .25);
  });
})();
