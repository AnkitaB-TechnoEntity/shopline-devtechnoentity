defineCustomElement(
  'slideshow-component',
  () =>
    class Slideshow extends HTMLElement {
      constructor() {
        super();
        this.CONFIGMAPS = {
          bars: 'control__bar',
          dots: 'control__dot',
          arrows: ['arrows'],
          pagination: ['bars', 'dots'],
          simple: 1000,
          slide: 1,
          scale: 1,
        };
        this.autoplay = this.dataset.autoplay === 'true';
        this.speed = this.dataset.speed;
        this.pageStyle = this.dataset.pageStyle;
        this.transitionType = this.dataset.transitionType;
        this.paginationDoms = this.querySelectorAll('.slider-counter__link');
        this.init();
      }

      init() {
        this.initSplide();
      }

      initSplide() {
        if (!window.Splide) return;
        const direction = document.documentElement.getAttribute('dir');
        this.splide = new window.Splide(this, {
          pagination: this.CONFIGMAPS.pagination.includes(this.pageStyle),
          arrows: this.CONFIGMAPS.arrows.includes(this.pageStyle),
          autoplay: this.autoplay,
          type: 'loop',
          interval: this.speed * 1000,
          speed: this.CONFIGMAPS[this.transitionType] || 1000,
          pauseOnHover: false,
          pauseOnFocus: false,
          direction,
          // updateOnMove: true,
          classes: {
            page: this.CONFIGMAPS[this.pageStyle],
          },
        });
        this.splide.mount();
        this.splide.on('active', () => {
          this.splide.root.setAttribute('data-index', this.splide.index + 1);
        });
      }

      splideTo(index) {
        if (this.autoplay) {
          this.splide?.Components.Autoplay.pause();
        }

        this.splide.go(index);
      }

      play() {
        if (this.autoplay) this.splide?.Components.Autoplay.play();
      }
    },
);
