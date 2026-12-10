(() => {
  const initProductPage = (root) => {
    if (!root || root.dataset.productPageInitialized === 'true') return;
    root.dataset.productPageInitialized = 'true';

    const variantSelect = root.querySelector('[data-variant-select]');
    const variantIdInput = root.querySelector('[data-variant-id]');
    const price = root.querySelector('[data-current-price]');
    const comparePrice = root.querySelector('[data-compare-price]');
    const availability = root.querySelector('[data-availability]');
    const addButton = root.querySelector('[data-add-to-cart]');
    const mediaItems = [...root.querySelectorAll('[data-product-media]')];
    const thumbnails = [...root.querySelectorAll('[data-media-thumbnail]')];

    const setActiveMedia = (mediaId) => {
      if (!mediaId) return;

      let matched = false;
      mediaItems.forEach((media) => {
        const active = media.dataset.mediaId === String(mediaId);
        media.hidden = !active;
        media.classList.toggle('is-active', active);
        if (active) matched = true;
      });

      thumbnails.forEach((thumbnail) => {
        const active = thumbnail.dataset.mediaTarget === String(mediaId);
        thumbnail.classList.toggle('is-active', active);
        thumbnail.setAttribute('aria-pressed', String(active));
      });

      return matched;
    };

    thumbnails.forEach((thumbnail) => {
      thumbnail.addEventListener('click', () => {
        setActiveMedia(thumbnail.dataset.mediaTarget);
      });
    });

    if (!variantSelect) return;

    variantSelect.addEventListener('change', () => {
      const option = variantSelect.selectedOptions[0];
      if (!option) return;

      const available = option.dataset.available === 'true';
      const variantId = option.value;

      if (variantIdInput) variantIdInput.value = variantId;

      if (price) price.textContent = option.dataset.price || '';

      if (comparePrice) {
        const compareAt = option.dataset.comparePrice || '';
        comparePrice.textContent = compareAt;
        comparePrice.hidden = !compareAt;
      }

      if (availability) {
        availability.textContent = available ? 'In stock' : 'Sold out';
        availability.classList.toggle('is-sold-out', !available);
      }

      if (addButton) {
        addButton.disabled = !available;
        addButton.textContent = available ? 'Add to cart' : 'Sold out';
      }

      if (option.dataset.mediaId) setActiveMedia(option.dataset.mediaId);

      try {
        const url = new URL(window.location.href);
        url.searchParams.set('variant', variantId);
        window.history.replaceState({}, '', url.toString());
      } catch (error) {
        // Variant selection and cart submission still work if URL updates are unavailable.
      }
    });
  };

  const initAll = () => {
    document.querySelectorAll('[data-product-section]').forEach(initProductPage);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll, { once: true });
  } else {
    initAll();
  }

  document.addEventListener('shopify:section:load', (event) => {
    const root = event.target.querySelector('[data-product-section]');
    if (root) initProductPage(root);
  });
})();
