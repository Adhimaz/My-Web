let currentFile = null;
let currentSlide = 0;

function showContent(id) {
  let contents = document.querySelectorAll('.content');
  let menus = document.querySelectorAll('.menu div');

  contents.forEach(c => c.classList.remove('active'));
  document.getElementById(id).classList.add('active');

  menus.forEach(m => m.style.fontWeight = "normal");
  event.target.style.fontWeight = "bold";
}

// POPUP FOTO
const modal = document.getElementById("imageModal");
const img = document.getElementById("profileImg");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.querySelector("#imageModal .close");

img.onclick = function(){
  modal.style.display = "flex";
  modalImg.src = this.src;
}

closeBtn.onclick = function() {
  modal.style.display = "none";
}

// klik luar untuk tutup
modal.onclick = function(e) {
  if (e.target === modal) {
    modal.style.display = "none";
  }
}

function openPortfolio(title, desc, images, file = null) {
    document.getElementById("portfolioModal").style.display = "flex";
    document.getElementById("portfolioTitle").innerText = title;
    document.getElementById("portfolioDesc").innerText = desc;

    currentFile = file;

    // tombol file
    const btn = document.getElementById("btnFile");
    if (file) {
        btn.style.display = file ? "inline-block" : "none";
    } else {
        btn.style.display = "none";
    }

    const container = document.getElementById("slidesContainer");
    const dotsContainer = document.getElementById("dotsContainer");

    container.innerHTML = "";
    dotsContainer.innerHTML = "";

    images.forEach((img, index) => {
        // gambar
        const image = document.createElement("img");
        image.src = img;
        image.classList.add("slide");
        container.appendChild(image);

        // dot
        const dot = document.createElement("span");
        dot.onclick = () => {
            currentSlide = index;
            showSlide(currentSlide);
        };
        dotsContainer.appendChild(dot);
    });

    currentSlide = 0;
    showSlide(currentSlide);

    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    nextBtn.onclick = () => {
        currentSlide = (currentSlide + 1) % images.length;
        showSlide(currentSlide);
    };

    prevBtn.onclick = () => {
        currentSlide = (currentSlide - 1 + images.length) % images.length;
        showSlide(currentSlide);
    };
}

function showSlide(index) {
    const container = document.getElementById("slidesContainer");
    const slides = document.querySelectorAll("#slidesContainer .slide");
    const dots = document.querySelectorAll("#dotsContainer span");

    container.style.transform = `translateX(-${index * 100}%)`;

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });
}

function closePortfolio() {
  document.getElementById("portfolioModal").style.display = "none";
}

function openCV() {
  document.getElementById("cvModal").style.display = "flex";
}

function closeCV() {
  document.getElementById("cvModal").style.display = "none";
}

function openFile() {
  if (!currentFile) return;

  document.getElementById("fileModal").style.display = "flex";
  document.getElementById("fileTitle").innerText = "Preview File";

  const viewer = document.getElementById("fileViewer");

  // PDF langsung
  if (currentFile.endsWith(".pdf")) {
    viewer.src = currentFile;
  } 
  // DOCX via Google Viewer
  else {
    viewer.src = "https://docs.google.com/gview?url=" + window.location.origin + "/" + currentFile + "&embedded=true";
  }
}

function closeFile() {
  document.getElementById("fileModal").style.display = "none";
}

const fileModal = document.getElementById("fileModal");

window.onclick = function(e) {
  const cvModal = document.getElementById("cvModal");
  const portfolioModal = document.getElementById("portfolioModal");

  if (e.target === cvModal) cvModal.style.display = "none";
  if (e.target === portfolioModal) portfolioModal.style.display = "none";
  if (e.target === fileModal) fileModal.style.display = "none";
}