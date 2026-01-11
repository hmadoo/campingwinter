/* Menu icon */

let menu = document.querySelector(".menu-icon");
let navbar = document.querySelector(".navbar");

menu.addEventListener("click", () => {
    menu.classList.toggle("move");
    navbar.classList.toggle("open-menu")
})


/* Category swiper */

var swiper = new Swiper(".categorySwiper", {
        
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      //Responsive for all devices
      breakpoints: {
        280: {
            slidesPerView: 1,
            spaceBetween: 10,
        },
        510: {
            slidesPerView: 2,
            spaceBetween: 10,
        },
        750: {
            slidesPerView: 3,
            spaceBetween: 15,
        },
        900: {
            slidesPerView: 4,
            spaceBetween: 20,
        }

      }
    });


    /* Selling swiper */

    var swiper = new Swiper(".selling-slider", {
        
      autoplay: {
        delay: 4500,
        disableOnInteraction: false,
      },
      
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      //Responsive for all devices
      breakpoints: {
        280: {
            slidesPerView: 1,
            spaceBetween: 10,
        },
        510: {
            slidesPerView: 2,
            spaceBetween: 10,
        },
        750: {
            slidesPerView: 3,
            spaceBetween: 15,
        },
        920: {
            slidesPerView: 4,
            spaceBetween: 20,
        }

      }
    });

    /* Scroll reveal */

    const animate = ScrollReveal({
        origin: "top",
        distance: "60px",
        duration:"2500",
        delay:"400"
    })

    animate.reveal(".nav,.heading");
    animate.reveal(".backpack-content", {origin:"left"})
    animate.reveal(".hero-img img,.btn,.btn img,.backpack img,.single-post", {origin:"bottom"})
    animate.reveal(".category-box,.product-box,.brand-box,.blog-box,.link-box,.footer-box h3,.footer-box a,.footer-box p", {interval:100})