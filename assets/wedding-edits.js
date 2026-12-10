(() => {
  const initializeWeddingEdits = (scope = document) => {
    const sections = scope.matches?.('[data-wedding-edits]')
      ? [scope]
      : Array.from(scope.querySelectorAll?.('[data-wedding-edits]') || []);

    sections.forEach((section) => {
      if (section.dataset.initialized === 'true') return;
      section.dataset.initialized = 'true';

      section.addEventListener('click', (event) => {
        const trigger = event.target.closest('[data-edit-trigger]');
        if (!trigger || !section.contains(trigger)) return;

        const selectedPanel = trigger.closest('[data-edit-panel]');
        const shouldOpen = trigger.getAttribute('aria-expanded') !== 'true';

        section.querySelectorAll('[data-edit-panel]').forEach((panel) => {
          const panelTrigger = panel.querySelector('[data-edit-trigger]');
          const panelContent = panel.querySelector('[data-edit-content]');
          const isOpen = panel === selectedPanel && shouldOpen;

          panel.classList.toggle('is-open', isOpen);
          panelTrigger?.setAttribute('aria-expanded', String(isOpen));
          if (panelContent) panelContent.hidden = !isOpen;
        });
      });

      const campaignKey = new URLSearchParams(window.location.search).get('edit');
      if (!campaignKey) return;

      const list = section.querySelector('[data-edit-list]');
      const campaignPanel = Array.from(section.querySelectorAll('[data-edit-panel]'))
        .find((panel) => panel.dataset.editKey === campaignKey);

      if (!list || !campaignPanel) return;

      list.prepend(campaignPanel);

      section.querySelectorAll('[data-edit-panel]').forEach((panel, index) => {
        const number = panel.querySelector('.wedding-edit__number');
        const trigger = panel.querySelector('[data-edit-trigger]');
        const content = panel.querySelector('[data-edit-content]');
        const isOpen = panel === campaignPanel;

        if (number) number.textContent = String(index + 1).padStart(2, '0');
        panel.classList.toggle('is-open', isOpen);
        trigger?.setAttribute('aria-expanded', String(isOpen));
        if (content) content.hidden = !isOpen;
      });
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initializeWeddingEdits(), { once: true });
  } else {
    initializeWeddingEdits();
  }

  document.addEventListener('shopify:section:load', (event) => {
    initializeWeddingEdits(event.target);
  });
})();
