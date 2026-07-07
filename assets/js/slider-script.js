document.addEventListener("DOMContentLoaded", function () {
    const MultipleSlider = () => {
        const MultipleSliders = document.querySelectorAll(".productSliderSwiper");
        MultipleSliders.forEach((slider) => {

            const secHeader = slider.closest(".prodCardSecRow").previousElementSibling;
            const prevArrow = secHeader.querySelector(".swiper-button-prev");
            const nextArrow = secHeader.querySelector(".swiper-button-next");
            const pagination = secHeader.querySelector(".swiper-pagination");

            const currentEl = document.createElement("span");
            currentEl.classList.add("swiper-current-num");
            currentEl.textContent = "01";

            const totalEl = document.createElement("span");
            totalEl.classList.add("swiper-total-num");

            pagination.before(currentEl);
            pagination.after(totalEl);

            const swiper = new Swiper(slider, {
                direction: "horizontal",
                speed: 1000,
                grabCursor: false,
                allowTouchMove: false,
                loop: true,
                navigation: {
                    nextEl: nextArrow,
                    prevEl: prevArrow,
                },
                pagination: {
                    el: pagination,
                    type: "progressbar",
                },
                breakpoints: {
                    150: { slidesPerView: 1.5, spaceBetween: 10 },
                    576: { slidesPerView: 2.5, spaceBetween: 15 },
                    769: { slidesPerView: 3, spaceBetween: 20 },
                    1025: { slidesPerView: 4, spaceBetween: 20 }
                },
                on: {
                    init: function () {
                        const total = this.slides.length;
                        totalEl.textContent = String(total).padStart(2, "0");
                        currentEl.textContent = "01";
                    },
                    slideChange: function () {
                        const current = String(this.realIndex + 1).padStart(2, "0");
                        currentEl.textContent = current;
                    }
                }
            });
        });
    };

    MultipleSlider();
});

document.addEventListener("DOMContentLoaded", function () {
    const MultipleSlider = () => {
        const MultipleSliders = document.querySelectorAll(".limitedTimeSaleSlider");
        MultipleSliders.forEach((slider, index) => {
            const prevArrow = slider.parentElement.querySelector(".swiper-button-prev");
            const nextArrow = slider.parentElement.querySelector(".swiper-button-next");
            new Swiper(slider, {
                direction: "horizontal",
                speed: 1000,
                grabCursor: false,
                allowTouchMove: false,
                navigation: {
                    nextEl: nextArrow,
                    prevEl: prevArrow,
                },
                breakpoints: {
                    150: {
                        slidesPerView: 1.5,
                        spaceBetween: 10,
                    },
                    576: {
                        slidesPerView: 2.5,
                        spaceBetween: 10,
                    },
                    769: {
                        slidesPerView: 3,
                        spaceBetween: 20,
                    },
                    1025: {
                        slidesPerView: 2.9,
                        spaceBetween: 20,
                    }
                },
            });
        });
    };
    MultipleSlider();
});

document.addEventListener("DOMContentLoaded", function () {
    const MultipleSlider = () => {
        const MultipleSliders = document.querySelectorAll(".testimonialSlider");
        MultipleSliders.forEach((slider, index) => {
            const prevArrow = slider.parentElement.querySelector(".swiper-button-prev");
            const nextArrow = slider.parentElement.querySelector(".swiper-button-next");
            new Swiper(slider, {
                direction: "horizontal",
                speed: 1000,
                grabCursor: false,
                allowTouchMove: false,
                navigation: {
                    nextEl: nextArrow,
                    prevEl: prevArrow,
                },
                breakpoints: {
                    150: {
                        slidesPerView: 1.5,
                        spaceBetween: 10,
                    },
                    576: {
                        slidesPerView: 2.5,
                        spaceBetween: 10,
                    },
                    769: {
                        slidesPerView: 3,
                        spaceBetween: 20,
                    },
                    1025: {
                        slidesPerView: 3,
                        spaceBetween: 20,
                    }
                },
            });
        });
    };
    MultipleSlider();
});

document.addEventListener("DOMContentLoaded", function () {
  const container = document.querySelector(".LoopMarque");
  if (!container) return;

  const originalBoxes = Array.from(container.querySelectorAll(".slider__item"));
  if (!originalBoxes.length) return;

  const wrapper = container.parentElement || container;
  const wrapperWidth = wrapper.offsetWidth || window.innerWidth;

  function setWidth(items) {
    return items.reduce((w, el) => w + el.offsetWidth, 0);
  }

  const originalWidth = setWidth(originalBoxes);

  let repeats = Math.ceil(wrapperWidth / originalWidth) + 1;
  if (repeats < 1) repeats = 1;

  const totalCopies = repeats * 2;

  for (let i = 0; i < totalCopies - 1; i++) {
    originalBoxes.forEach(box => container.appendChild(box.cloneNode(true)));
  }

  const scrollDistance = originalWidth * repeats; 
  const speed = 40; 
  const duration = scrollDistance / speed;

  const animation = gsap.to(container, {
    x: -scrollDistance,
    duration,
    ease: "linear",
    repeat: -1,
  });

  container.addEventListener("mouseenter", () => animation.pause());
  container.addEventListener("mouseleave", () => animation.resume());
});