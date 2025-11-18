window.addEventListener("scroll", function () {
        const stickyHeader = document.getElementById("stickyHeader");
        const heroHeight = document.querySelector(".hero").offsetHeight;

        if (window.scrollY > heroHeight - 50) {
          stickyHeader.style.opacity = "1";
          stickyHeader.style.pointerEvents = "auto";
        } else {
          stickyHeader.style.opacity = "0";
          stickyHeader.style.pointerEvents = "none";
        }
      });