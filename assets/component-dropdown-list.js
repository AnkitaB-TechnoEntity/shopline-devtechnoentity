defineCustomElement('dropdown-list', () => {
  return class ModalOpener extends HTMLElement {
    constructor() {
      super();

      this.open = false;

      this.textLineWrapper = this.querySelector('.rich-text__text-line-wrapper');
      this.textWrapper = this.querySelector('.rich-text__text-wrapper');
      this.openBtn = this.querySelector('.open-trigger');
      this.closeBtn = this.querySelector('.close-trigger');

      this.initEvent();
    }

    initEvent() {
      this.openBtn?.addEventListener('click', () => {
        this.textLineWrapper.style.height = `${this.textWrapper?.offsetHeight || 0}px`;
        this.openBtn?.classList?.add('hidden');
        this.closeBtn?.classList?.remove('hidden');
      });

      this.closeBtn?.addEventListener('click', () => {
        this.textLineWrapper.style.height = null;
        this.closeBtn?.classList?.add('hidden');
        this.openBtn?.classList?.remove('hidden');
      });
    }
  };
});
