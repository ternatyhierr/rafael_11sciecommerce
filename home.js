// Product list
const products = [
  { id: 1, name: "Orcalelo Orcala", price: 50 },
  { id: 2, name: "Tatata Sahur", price: 65 },
  { id: 3, name: "Tung Tung Tung Sahur", price: 35 },
  { id: 4, name: "Lirili Larila", price: 55 },
  { id: 5, name: "tpyrtSSSSSS", price: 3428442424 },
  { id: 6, name: "ryryry Y", price: -43535 },
  { id: 7, name: "twtb a", price: -247204 },
  { id: 8, name: "3075J", price: 30495803 },
];

// Retrieve cart from local storage (or create an empty one)
let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();

// Add event listeners to all "Add to Cart" buttons
document.querySelectorAll(".add-to-cart").forEach((button, index) => {
  button.addEventListener("click", () => {
    const product = products[index];

    // Check if product already exists in cart
    let existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    // Save updated cart to local storage
    localStorage.setItem("cart", JSON.stringify(cart));

    // Update header count
    updateCartCount();

    alert(`${product.name} added to cart!`);
  });
});

// Function to update the cart count display
function updateCartCount() {
  const countElement = document.getElementById("cart-count") || document.getElementById("card-count");
  if (!countElement) return;

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  countElement.textContent = totalItems;
}



// ====== INTERACTIVE BANNER LOGIC ======

// Only run banner logic if the banner exists on the page
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let slideIndex = 0;

if (slides.length > 0) {
  // Function to show the current slide
  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
      if (dots[i]) dots[i].classList.toggle("active", i === index);
    });
    slideIndex = index;
  }

  // Next/previous button controls
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      showSlide((slideIndex + 1) % slides.length);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      showSlide((slideIndex - 1 + slides.length) % slides.length);
    });
  }

  // Dot navigation
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => showSlide(i));
  });

  // Auto-slide every 5 seconds
  setInterval(() => {
    showSlide((slideIndex + 1) % slides.length);
  }, 5000);
}