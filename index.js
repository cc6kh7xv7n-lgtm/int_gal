const buttons = document.querySelectorAll(".filters button");
const images = document.querySelectorAll(".image");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".close");

// Filtering
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    images.forEach(image => {
      if (filter === "all" || image.dataset.category === filter) {
        image.style.display = "block";
      } else {
        image.style.display = "none";
      }
    });
  });
});

// Lightbox
images.forEach(image => {
  image.addEventListener("click", () => {
    const img = image.querySelector("img");
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});

