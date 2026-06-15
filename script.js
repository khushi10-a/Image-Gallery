/* =========================
   SELECT DOM ELEMENTS
========================= */

const galleryItems =
  document.querySelectorAll(".gallery-item");

const filterButtons =
  document.querySelectorAll(".filter-btn");

const lightbox =
  document.getElementById("lightbox");

const lightboxImage =
  document.querySelector(".lightbox-image");

const closeBtn =
  document.querySelector(".close-btn");

const nextBtn =
  document.querySelector(".next-btn");

const prevBtn =
  document.querySelector(".prev-btn");

/* =========================
   IMAGE ARRAY
========================= */

const images =
  Array.from(galleryItems);

let currentIndex = 0;

/* =========================
   OPEN LIGHTBOX
========================= */

galleryItems.forEach((item, index) => {

  item.addEventListener("click", () => {

    const img =
      item.querySelector("img");

    lightbox.classList.add("active");

    lightboxImage.src = img.src;

    currentIndex = index;

    document.body.style.overflow = "hidden";

  });

});

/* =========================
   CLOSE LIGHTBOX
========================= */

function closeLightbox() {

  lightbox.classList.remove("active");

  document.body.style.overflow = "auto";

}

closeBtn.addEventListener(
  "click",
  closeLightbox
);

/* =========================
   SHOW IMAGE FUNCTION
========================= */

function showImage(index) {

  const img =
    images[index].querySelector("img");

  lightboxImage.src = img.src;

}

/* =========================
   NEXT IMAGE
========================= */

nextBtn.addEventListener("click", () => {

  currentIndex++;

  /* Loop Back */

  if (currentIndex >= images.length) {

    currentIndex = 0;

  }

  showImage(currentIndex);

});

/* =========================
   PREVIOUS IMAGE
========================= */

prevBtn.addEventListener("click", () => {

  currentIndex--;

  /* Loop Back */

  if (currentIndex < 0) {

    currentIndex = images.length - 1;

  }

  showImage(currentIndex);

});

/* =========================
   KEYBOARD SUPPORT
========================= */

document.addEventListener(
  "keydown",
  (event) => {

    if (
      !lightbox.classList.contains("active")
    ) return;

    /* ESC KEY */

    if (event.key === "Escape") {

      closeLightbox();

    }

    /* RIGHT ARROW */

    if (event.key === "ArrowRight") {

      nextBtn.click();

    }

    /* LEFT ARROW */

    if (event.key === "ArrowLeft") {

      prevBtn.click();

    }

  }
);

/* =========================
   FILTER FUNCTIONALITY
========================= */

filterButtons.forEach((button) => {

  button.addEventListener("click", () => {

    /* Active Button */

    document
      .querySelector(".filter-btn.active")
      .classList.remove("active");

    button.classList.add("active");

    const filter =
      button.dataset.filter;

    galleryItems.forEach((item) => {

      /* Show All */

      if (
        filter === "all" ||
        item.classList.contains(filter)
      ) {

        item.classList.remove("hide");

      }

      else {

        item.classList.add("hide");

      }

    });

  });

});