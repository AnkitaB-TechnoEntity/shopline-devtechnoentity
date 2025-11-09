defineCustomElement(
  'testimonials-component',
  () =>
    class Testimonials extends HTMLElement {
      constructor() {
        super();

        this.splide = null;
        detectingScreen(({ isMobileScreen }) => {
          this.init({ isMobileScreen });
        }, true);
      }

      init({ isMobileScreen }) {
        if (!window.Splide) return;
        this.splide?.destroy();
        const direction = document.documentElement.getAttribute('dir');
        const isMobile = isMobileScreen;
        const splide = new window.Splide(this.querySelector('.splide'), {
          perPage: 3,
          perMove: 1,
          gap: 20,
          pagination: false,
          breakpoints: {
            959: {
              perPage: 1,
            },
          },
          direction,
        });

        const currentPageDom = isMobile
          ? this.querySelector('.testimonials-pagination-current-mb')
          : this.querySelector('.testimonials-pagination-current-desktop');
        currentPageDom.innerHTML = 1;
        splide.on('moved', (newIndex) => {
          const currentPage = Math.ceil(newIndex / 3) + 1;
          currentPageDom.innerHTML = isMobile ? newIndex + 1 : currentPage;
        });

        splide.mount();
        this.splide = splide;
      }

      splideTo(index) {
        this.splide?.go(index);
      }
    },
);
