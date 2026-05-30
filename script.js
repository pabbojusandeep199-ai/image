const images = [
  {
    src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    title: "Mountain Escape",
    category: "nature"
  },
  {
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    title: "Forest Path",
    category: "nature"
  },
  {
    src: "https://images.unsplash.com/photo-1519501025264-65ba15a82390",
    title: "Night City",
    category: "city"
  },
  {
    src: "https://images.unsplash.com/photo-1494526585095-c41746248156",
    title: "Urban Life",
    category: "city"
  },
  {
    src: "https://images.unsplash.com/photo-1546519638-68e109498ffc",
    title: "Basketball Energy",
    category: "sports"
  },
  {
    src: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55",
    title: "Football Passion",
    category: "sports"
  },
  {
    src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    title: "Lake View",
    category: "nature"
  },
  {
    src: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000",
    title: "City Road",
    category: "city"
  }
];

const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const caption = document.getElementById("caption");
const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const searchBox = document.getElementById("searchBox");
const filters = document.querySelectorAll(".filter");

let currentImages = [...images];
let currentIndex = 0;

function displayImages(list) {
  gallery.innerHTML = "";

  list.forEach((image, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.setAttribute("data-title", image.title);

    card.innerHTML = `
      <img src="${image.src}?auto=format&fit=crop&w=800&q=80" alt="${image.title}">
    `;

    card.addEventListener("click", () => openLightbox(index));
    gallery.appendChild(card);
  });

  currentImages = list;
}

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  lightbox.classList.add("show");
}

function updateLightbox() {
  lightboxImg.src = currentImages[currentIndex].src + "?auto=format&fit=crop&w=1200&q=90";
  caption.textContent = currentImages[currentIndex].title;
}

function nextImage() {
  currentIndex = (currentIndex + 1) % currentImages.length;
  updateLightbox();
}

function prevImage() {
  currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
  updateLightbox();
}

closeBtn.addEventListener("click", () => {
  lightbox.classList.remove("show");
});

nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", prevImage);

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("show")) return;

  if (e.key === "ArrowRight") nextImage();
  if (e.key === "ArrowLeft") prevImage();
  if (e.key === "Escape") lightbox.classList.remove("show");
});

filters.forEach(button => {
  button.addEventListener("click", () => {
    filters.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const category = button.dataset.category;

    const filtered = category === "all"
      ? images
      : images.filter(img => img.category === category);

    displayImages(filtered);
  });
});

searchBox.addEventListener("input", () => {
  const value = searchBox.value.toLowerCase();

  const searched = images.filter(img =>
    img.title.toLowerCase().includes(value) ||
    img.category.toLowerCase().includes(value)
  );

  displayImages(searched);
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("show");
  }
});

displayImages(images);
