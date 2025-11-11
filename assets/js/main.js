$(function () {
  gsap.registerPlugin(ScrollTrigger);

  ScrollTrigger.matchMedia({
    // ----------------- Desktop -----------------
    "(min-width: 992px)": function () {
      gsap.fromTo(
        ".loadLef",
        { y: 50, x: -100, opacity: 0 },
        {
          y: 0,
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: ".loadLef",
            start: "0% 80%",
            end: "30% 80%",
          },
        }
      );

      gsap.fromTo(
        ".loadRight",
        { y: 50, x: 100, opacity: 0 },
        {
          y: 0,
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: ".loadRight",
            start: "0% 80%",
            end: "30% 80%",
          },
        }
      );

      gsap.fromTo(
        ".onleft",
        { x: -200, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: ".onleft",
            start: "0% 70%",
            end: "50% 50%",
          },
        }
      );

      gsap.fromTo(
        ".onTop",
        { y: 200, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: ".onTop",
            start: "0% 80%",
            end: "20% 60%",
          },
        }
      );

      gsap.fromTo(
        ".char",
        { clipPath: "inset(0 50% 0 50%)" },
        {
          clipPath: "inset(0 0% 0 0%)",
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: ".char",
            start: "80% 80%",
            end: "100% 60%",
          },
        }
      );

      $(".fadeRight").each((index, sec) => {
        gsap.fromTo(
          sec,
          { x: 50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: { trigger: sec, start: "40% 80%", end: "60% 60%" },
          }
        );
      });

      $(".fadeLeft").each((index, sec) => {
        gsap.fromTo(
          sec,
          { x: -50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: { trigger: sec, start: "40% 80%", end: "60% 60%" },
          }
        );
      });

      gsap.fromTo(
        ".leadLeft",
        { y: 50, x: -100, opacity: 0 },
        {
          y: 0,
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: ".leadLeft",
            start: "0% 80%",
            end: "30% 80%",
          },
        }
      );

      gsap.fromTo(
        ".leadRight",
        { y: -50, x: 100, opacity: 0 },
        {
          y: 0,
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: ".leadRight",
            start: "0% 80%",
            end: "30% 80%",
          },
        }
      );

      gsap.fromTo(
        ".leadBottom",
        { y: -150, x: 50, opacity: 0 },
        {
          y: 0,
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: ".leadBottom",
            start: "0% 80%",
            end: "30% 80%",
          },
        }
      );

      // Rotate mobile (-360)
      gsap.fromTo(
        ".rotate",
        { rotate: -360, x: -200, opacity: 0 },
        {
          rotate: 0,
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: ".rotate",
            start: "0% 90%",
            end: "30% 80%",
          },
        }
      );
      gsap.to(".svg-elem-1", {
        strokeDashoffset: 0, // vẽ từ đầu tới cuối
        duration: 1, // thời gian 4s
        ease: "power2.inOut", // easing
        scrollTrigger: {
          trigger: ".steps", // khi cuộn tới phần steps
          start: "0 60%", // bắt đầu khi top .steps chạm 80% màn hình
          end: "50% 80%", // bắt đầu khi top .steps chạm 80% màn hình
          toggleActions: "play none none reset",

          scrub: true,
          // play khi vào, reset khi rời (hoặc đổi thành "play none none none" nếu chỉ chạy 1 lần)
        },
      });
    },

    // ----------------- Mobile -----------------
    "(max-width: 991px)": function () {
      gsap.fromTo(
        ".loadLef",
        { y: 50, x: -100, opacity: 0 },
        {
          y: 0,
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: ".loadLef",
            start: "0% 80%",
            end: "30% 80%",
          },
        }
      );

      gsap.fromTo(
        ".loadRight",
        { y: 50, x: 100, opacity: 0 },
        {
          y: 0,
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: ".loadRight",
            start: "0% 80%",
            end: "30% 80%",
          },
        }
      );

      gsap.fromTo(
        ".onleft",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: ".onleft",
            start: "0% 70%",
            end: "50% 50%",
          },
        }
      );

      gsap.fromTo(
        ".onTop",
        { x: 200, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: { trigger: ".onTop", start: "0% 80%", end: "20% 60%" },
        }
      );

      gsap.fromTo(
        ".char",
        { clipPath: "inset(0 50% 0 50%)" },
        {
          clipPath: "inset(0 0% 0 0%)",
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: ".char",
            start: "30% 80%",
            end: "80% 60%",
          },
        }
      );

      $(".fadeRight").each((index, sec) => {
        gsap.fromTo(
          sec,
          { x: 50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: { trigger: sec, start: "40% 80%", end: "60% 60%" },
          }
        );
      });

      $(".fadeLeft").each((index, sec) => {
        gsap.fromTo(
          sec,
          { x: -50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: { trigger: sec, start: "40% 80%", end: "60% 60%" },
          }
        );
      });

      gsap.fromTo(
        ".leadLeft",
        { y: 50, x: -100, opacity: 0 },
        {
          y: 0,
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: ".leadLeft",
            start: "0% 80%",
            end: "30% 80%",
          },
        }
      );

      gsap.fromTo(
        ".leadRight",
        { y: -50, x: 100, opacity: 0 },
        {
          y: 0,
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: ".leadRight",
            start: "0% 80%",
            end: "30% 80%",
          },
        }
      );

      gsap.fromTo(
        ".leadBottom",
        { y: -150, x: 50, opacity: 0 },
        {
          y: 0,
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: ".leadBottom",
            start: "0% 80%",
            end: "30% 80%",
          },
        }
      );

      // Rotate mobile (-360)
      gsap.fromTo(
        ".rotate",
        { rotate: -360, x: -200, opacity: 0 },
        {
          rotate: 0,
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: ".rotate",
            start: "0% 90%",
            end: "30% 80%",
          },
        }
      );

      $(".rotate_year").each((index, sec) => {
        gsap.fromTo(
          sec,
          { rotate: 45, opacity: 0 },
          {
            rotate: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: { trigger: sec, start: "40% 80%", end: "60% 60%" },
          }
        );
      });
    },
  });

  // Click events
  $(".click-search").click(function () {
    $(".shadow_search").toggleClass("active");
    $(this).toggleClass("active");
  });

  $(".shadow_search").click(function () {
    $(this).toggleClass("active");
    $(".click-search").toggleClass("active");
  });
  $("#form-search").on("click", function (e) {
    e.stopPropagation(); // Ngăn sự kiện nổi bọt
  });
  $(".hamburger-menu").click(function () {
    $("header").toggleClass("active");
  });

  $(window).scroll(function () {
    let scrollTop = $(this).scrollTop(); // Vị trí cuộn tính theo px

    if (scrollTop > 10) {
      jQuery(".head").addClass("active");
    } else {
      jQuery(".head").removeClass("active");
    }
  });

  jQuery(".menu-item-has-children").click(function () {
    jQuery(".menu-item-has-children").find(".sub-menu").slideUp();
    jQuery(".menu-item-has-children").removeClass("active");
    if (jQuery(this).find(".sub-menu").is(":visible")) {
      // Nếu đang mở thì đóng lại
      jQuery(this).find(".sub-menu").slideUp();
    } else {
      // Nếu đang đóng thì đóng các menu khác rồi mở nó
      jQuery(".child_menu").slideUp();
      jQuery(this).find(".sub-menu").slideDown();
      jQuery(this).addClass("active");
    }
  });
});
