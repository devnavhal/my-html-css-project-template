document.addEventListener("DOMContentLoaded", function () {

    const counters = document.querySelectorAll(".dataCount");

    counters.forEach(counter => {

        let start = parseInt(counter.getAttribute("data-count-start"));
        let end = parseInt(counter.getAttribute("data-count-end"));

        let current = start;

        let timer = setInterval(function () {

            current++;

            counter.innerText = current;

            if (current >= end) {
                clearInterval(timer);
            }

        }, 5);

    });

});

var swiper = new Swiper(".mySwiper", {
    loop: true,

    autoplay: {
        delay: 2000,
        disableOnInteraction: false,
    },

    spaceBetween: 20,

    breakpoints: {
        0: {
            slidesPerView: 2,
        },

        576: {
            slidesPerView: 3,
        },

        768: {
            slidesPerView: 4,
        },

        992: {
            slidesPerView: 5,
        }
    }
});

// Testimonial Slider
var testimonialSwiper = new Swiper(".testimonialSwiper", {
    loop: true,
    spaceBetween: 20,

      autoplay: {
        delay: 2500,
         disableOnInteraction: false,
     },
    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        },
        992: {
            slidesPerView: 3,
        }
    }
});

