(() => {
  class WeddingEdits extends HTMLElement {
    constructor() {
      super();
      this.handleClick = this.handleClick.bind(this);
    }

    connectedCallback() {
      if (this.dataset.initialized === 'true') return;
      this.dataset.initialized = 'true';
      this.addEventListener('click', this.handleClick);
      this.applyCampaignEdit();
    }

    disconnectedCallback() {
      this.removeEventListener('click', this.handleClick);
    }

    handleClick(event) {
      const trigger = event.target.closest('[data-edit-trigger]');
      if (!trigger || !this.contains(trigger)) return;

      const panel = trigger.closest('[data-edit-panel]');
      const content = panel?.querySelector('[data-edit-content]');
      const shouldOpen = trigger.getAttribute('aria-expanded') !== 'true';

      this.querySelectorAll('[data-edit-panel]').forEach((item) => {
        const itemTrigger = item.querySelector('[data-edit-trigger]');
        const itemContent = item.querySelector('[data-edit-content]');
        const isOpen = item === panel && shouldOpen;
        item.classList.toggle('is-open', isOpen);
        itemTrigger?.setAttribute('aria-expanded', String(isOpen));
        if (itemContent) itemContent.hidden = !isOpen;
      });
    }

    applyCampaignEdit() {
      const campaignKey = new URLSearchParams(window.location.search).get('edit');
      if (!campaignKey) return;

      const list = this.querySelector('[data-edit-list]');
      const match = Array.from(this.querySelectorAll('[data-edit-panel]'))
        .find((panel) => panel.dataset.editKey === campaignKey);
      if (!list || !match) return;

      list.prepend(match);
      this.querySelectorAll('[data-edit-panel]').forEach((panel, index) => {
        const number = panel.querySelector('.wedding-edit__number');
        if (number) number.textContent = String(index + 1).padStart(2, '0');
      });
      this.querySelectorAll('[data-edit-panel]').forEach((panel) => {
        const trigger = panel.querySelector('[data-edit-trigger]');
        const content = panel.querySelector('[data-edit-content]');
        const isOpen = panel === match;
        panel.classList.toggle('is-open', isOpen);
        trigger?.setAttribute('aria-expanded', String(isOpen));
        if (content) content.hidden = !isOpen;
      });
    }
  }

  if (!customElements.get('wedding-edits')) {
    customElements.define('wedding-edits', WeddingEdits);
  }
  document.querySelectorAll('[data-wedding-edits]').forEach((section) => {
    if (!(section instanceof WeddingEdits)) {
      const upgraded = customElements.upgrade(section);
      void upgraded;
    }
  });
})();
