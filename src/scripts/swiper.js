import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay, A11y } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export function initSliders() {
  // 1. Generic Top Slider
  if (document.querySelector('.swiper:not(.testimonial-swiper):not(.partners-swiper):not(.clients-swiper):not(.perks-swiper):not(.career-swiper)')) {
    new Swiper('.swiper:not(.testimonial-swiper):not(.partners-swiper):not(.clients-swiper):not(.perks-swiper):not(.career-swiper)', {
      modules: [Navigation, Pagination, Autoplay, A11y],
      loop: true,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
    });
  }

  // 2. Testimonial Slider
  if (document.querySelector('.testimonial-swiper')) {
    new Swiper('.testimonial-swiper', {
      modules: [Navigation, Pagination, Autoplay, A11y],
      loop: true,
      slidesPerView: 1,
      spaceBetween: 30,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
          spaceBetween: 40,
        },
      },
      navigation: {
        nextEl: '.testimonial-next',
        prevEl: '.testimonial-prev',
      },
      pagination: {
        el: '.testimonial-pagination',
        clickable: true,
      },
    });
  }

  // 3. Partners Logo Ticker Slider
  if (document.querySelector('.partners-swiper')) {
    new Swiper('.partners-swiper', {
      modules: [Pagination, Autoplay, A11y],
      loop: true,
      slidesPerView: 2,
      slidesPerGroup: 1,
      spaceBetween: 10,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      breakpoints: {
        640: {
          slidesPerView: 3,
          slidesPerGroup: 1,
          spaceBetween: 20,
        },
        992: {
          slidesPerView: 5,
          slidesPerGroup: 1,
          spaceBetween: 30,
        },
      },
      watchOverflow: true,
    });
  }

  // 4. Our Clients Slider
  const clientsContainer = document.querySelector('.clients-swiper');
  if (clientsContainer) {
    const titleEl = document.getElementById('active-client-title');
    const descEl = document.getElementById('active-client-desc');

    function setActiveClient(swiper, activeSlide) {
      if (!activeSlide) return;
      swiper.slides.forEach((s) => s.classList.remove('active-client'));

      activeSlide.classList.add('active-client');

      const title = activeSlide.getAttribute('data-title') || '';
      const slideDesc = activeSlide.querySelector('.client-active-desc1');

      if (titleEl) titleEl.textContent = title ? `${title}:` : '';
      if (descEl) descEl.innerHTML = slideDesc ? slideDesc.innerHTML : '';
    }

    // How many logos the arrows / dots move at once (5 on desktop, 3 on tablet, 1 on mobile).
    // Swiper itself moves 1 at a time (slidesPerGroup: 1) so a clicked logo can be moved
    // to the first position; paging by 5 is handled here.
    const getStep = (swiper) => {
      const perView = swiper.params.slidesPerView;
      return perView === 'auto' ? 1 : Math.max(1, Math.floor(perView));
    };

    const paginationEl = document.querySelector('.clients-pagination');

    function renderClientPagination(swiper) {
      if (!paginationEl) return;
      const step = getStep(swiper);
      const total = swiper.slides.length;
      const pages = Math.ceil(total / step);
      const current = Math.floor(swiper.realIndex / step);

      if (paginationEl.children.length !== pages) {
        paginationEl.innerHTML = '';
        for (let i = 0; i < pages; i++) {
          const bullet = document.createElement('button');
          bullet.type = 'button';
          bullet.className = 'swiper-pagination-bullet';
          bullet.setAttribute('aria-label', `Go to slide ${i + 1}`);
          bullet.addEventListener('click', () => {
            swiper.slideToLoop(Math.min(i * getStep(swiper), total - 1));
          });
          paginationEl.appendChild(bullet);
        }
      }

      Array.from(paginationEl.children).forEach((b, i) => {
        b.classList.toggle('swiper-pagination-bullet-active', i === current);
      });
    }

    const clientSwiper = new Swiper('.clients-swiper', {
      modules: [A11y],
      loop: true,
      centeredSlides: true,
      slidesPerView: 'auto',
      slidesPerGroup: 1,
      spaceBetween: 0,
      breakpoints: {
        768: {
          slidesPerView: 3,
          centeredSlides: false,
        },
        992: {
          slidesPerView: 5,
          centeredSlides: false,
        },
      },
      on: {
        init: function () {
          setActiveClient(this, this.slides[this.activeIndex]);
          renderClientPagination(this);
        },
        // The logo in the first position is always the selected one
        slideChange: function () {
          setActiveClient(this, this.slides[this.activeIndex]);
          renderClientPagination(this);
        },
        breakpoint: function () {
          renderClientPagination(this);
        },
      },
    });

    const total = clientSwiper.slides.length;
    document.querySelector('.client-next')?.addEventListener('click', () => {
      clientSwiper.slideToLoop((clientSwiper.realIndex + getStep(clientSwiper)) % total);
    });
    document.querySelector('.client-prev')?.addEventListener('click', () => {
      clientSwiper.slideToLoop((clientSwiper.realIndex - getStep(clientSwiper) + total) % total);
    });

    // Clicking a logo moves it to the first position and shows its details
    clientsContainer.addEventListener('click', (e) => {
      const slide = e.target.closest('.client-slide');
      if (!slide || e.target.closest('a')) return;
      const realIndex = parseInt(slide.getAttribute('data-swiper-slide-index'), 10);
      if (!Number.isNaN(realIndex)) clientSwiper.slideToLoop(realIndex);
    });
  }

  // 5. "We Care - Here's How" Perks Slider
  if (document.querySelector('.perks-swiper')) {
    new Swiper('.perks-swiper', {
      modules: [Pagination, Autoplay, A11y],
      loop: true,
      slidesPerView: 1,
      spaceBetween: 20,
      autoplay: {
        delay: 3500,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.perks-pagination',
        clickable: true,
      },
      breakpoints: {
        640: {
          slidesPerView: 2,
          spaceBetween: 30,
        },
        992: {
          slidesPerView: 3,
          spaceBetween: 32,
        },
      },
      a11y: {
        prevSlideMessage: 'Previous perk',
        nextSlideMessage: 'Next perk',
      },
    });
  }

  // 6. Career Page "We Care" Slider (no autoplay, no loop)
  const careerSwiperEl = document.querySelector('.career-swiper');
  if (careerSwiperEl && !careerSwiperEl.swiper) {
    const block = careerSwiperEl.closest('.cfg-career-culture-block') || document;
    new Swiper(careerSwiperEl, {
      modules: [Navigation, Pagination, A11y],
      loop: true,
      slidesPerView: 1,
      slidesPerGroup: 1,
      spaceBetween: 20,
      watchOverflow: true,
      navigation: {
        nextEl: block.querySelector('.career-next'),
        prevEl: block.querySelector('.career-prev'),
        disabledClass: 'career-nav-disabled',
      },
      pagination: {
        el: block.querySelector('.career-pagination'),
        clickable: true,
      },
      breakpoints: {
        640: {
          slidesPerView: 2,
          slidesPerGroup: 2,
          spaceBetween: 30,
           
        },
        768: {
          slidesPerView: 3,
          slidesPerGroup: 3,
          spaceBetween: 32,
          loop: false,
        },
      },
      a11y: {
        prevSlideMessage: 'Previous perk',
        nextSlideMessage: 'Next perk',
      },
    });
  }
}

// Lifecycle Handlers
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSliders);
} else {
  initSliders();
}

document.addEventListener('astro:after-swap', initSliders);