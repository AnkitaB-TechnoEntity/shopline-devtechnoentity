defineCustomElement(
  'featured-collection-slider',
  () =>
    class FeaturedSlideshowSection extends HTMLElement {
      constructor() {
        super();
        this.columnsDesktop = this.dataset.columnsDesktop;
        this.columnsMobile = this.dataset.columnsMobile;
        this.desktopSlider = this.dataset.desktopSlider === 'true';
        this.mobileSlider = this.dataset.mobileSlider === 'true';
        this.show_mobile_slider_view_all = this.dataset.showMobileSliderViewAll === 'true';

        this.columnsMobile = this.dataset.columnsMobile;
        this.perPagePC = Number(this.columnsDesktop) + 0.5;
        this.perPageMobile = Number(this.columnsMobile) + 0.1;
        const hasSplide = this.classList.contains('splide');

        this.splideList = this.querySelector('.splide__list');
        this.splideSlides = this.querySelectorAll('.splide__slide, [data-show-slide-in-mobile="true"]');

        hasSplide && this.init();
      }

      init() {
        detectingScreen(({ isMobileScreen }) => {
          this.splide?.destroy();
          if (isMobileScreen && this.mobileSlider) {
            this.reCoverClass(isMobileScreen);
            this.initSplide();
          } else if (!isMobileScreen && this.desktopSlider) {
            this.reCoverClass(isMobileScreen);
            this.initSplide();
            this.initArrowsTop();
            this.initPrevNextClick();
            this.movedEvent();
          } else {
            this.fixClass();
          }
        }, true);
      }

      initSplide() {
        const fixedWidthPC = `${100 / this.perPagePC}%`;
        const fixedWidthMobile = `${100 / this.perPageMobile}%`;
        if (!window.Splide) return;
        // 获取计算后的样式
        const direction = document.documentElement.getAttribute('dir');
        const pagePadding = getComputedStyle(document.documentElement).getPropertyValue('--page-padding');
        // https://github.com/Splidejs/splide/issues/255 splide "perPage" don't support decimals
        this.splide = new window.Splide(this, {
          fixedWidth: fixedWidthPC,
          perMove: 1,
          pagination: false,
          arrows: false,
          padding: pagePadding,
          breakpoints: {
            959: {
              fixedWidth: fixedWidthMobile,
            },
          },
          direction,
        });
        this.splide.mount();
      }

      initPrevNextClick() {
        const prevBtn = this.querySelector('.featured-control__arrow-button[name=previous]');
        const nextBtn = this.querySelector('.featured-control__arrow-button[name=next]');
        prevBtn?.addEventListener('click', () => {
          // prevent consecutive clicks
          !this.splide.state.is(window.Splide.STATES.MOVING) && this.splide?.go('<');
        });
        nextBtn?.addEventListener('click', () => {
          !this.splide.state.is(window.Splide.STATES.MOVING) && this.splide?.go('>');
        });
      }

      initArrowsTop() {
        const { Slides } = this.splide.Components;
        let maxSlideHeight = 0;
        Slides.forEach((iteratee) => {
          const imgDom = iteratee.slide.querySelector('.card__inner');
          const offsetHeight = imgDom?.offsetHeight;
          maxSlideHeight = offsetHeight > maxSlideHeight ? offsetHeight : maxSlideHeight;
        });
        this.querySelectorAll('.featured-control__arrow-button').forEach((dom) => {
          dom.style.top = `${(maxSlideHeight - 40) / 2}px`;
        });
      }

      movedEvent() {
        const { Controller } = this.splide.Components;
        const maxIndex = Controller.getEnd() - Math.floor(this.perPagePC) + 1;
        const prevBut = this.querySelector('.control__arrow-button--prev');
        const nextBut = this.querySelector('.control__arrow-button--next');
        this.splide.on('moved', (newIndex) => {
          nextBut.disabled = newIndex >= maxIndex;
          prevBut.disabled = newIndex <= 0;
        });
      }

      fixClass() {
        // remove splide class impact css(!important) us margin and padding
        this.splideList?.classList.remove('splide__list');
        this.splideSlides.forEach((dom) => dom?.classList?.remove('splide__slide'));
      }

      reCoverClass(isMobileScreen) {
        // window resize recover splide Class
        this.splideList?.classList.add('splide__list');
        this.splideSlides.forEach((dom) => {
          if (dom?.dataset?.showSlideInMobile === 'true') {
            dom?.classList?.toggle('splide__slide', isMobileScreen);
          } else {
            dom?.classList?.add('splide__slide');
          }
        });
      }
    },
);
