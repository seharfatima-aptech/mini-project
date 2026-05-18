let mobiles = [
  {
    id: 1,
    name: "iPhone 15",
    price: "350,000",
    img: "https://istorm.com.cy/cdn/shop/files/IMG-10892326.jpg?v=1721606491"
  },
  {
    id: 2,
    name: "Samsung S23",
    price: "280,000",
    img: "https://static.vecteezy.com/system/resources/previews/022/722/945/non_2x/samsung-galaxy-s23-ultra-transparent-image-free-png.png"
  },
  {
    id: 3,
    name: "Infinix Zero",
    price: "90,000",
    img: "https://inovi.pk/wp-content/uploads/2023/11/zero304g.jpg"
  }
];

let container = document.getElementById("products");

// ✅ DISPLAY PRODUCTS
function displayProducts(list) {
  let html = list.map(m => `
    <div class="card">
      <img src="${m.img}" alt="${m.name}">
      <h3>${m.name}</h3>
      <p>Rs. ${m.price}</p>

      <a href="product.html?id=${m.id}">
        <button>View Details</button>
      </a>
    </div>
  `).join("");

  container.innerHTML = html;
}

displayProducts(mobiles);



// ✅ SEARCH FUNCTION
let searchInput = document.getElementById("search");

if (searchInput) {
  searchInput.addEventListener("input", function () {
    let value = this.value.toLowerCase();

    let filtered = mobiles.filter(m =>
      m.name.toLowerCase().includes(value)
    );

    displayProducts(filtered);
  });
}



// ✅ SMOOTH SCROLL
function scrollToProducts() {
  document.getElementById("productSection").scrollIntoView({
    behavior: "smooth"
  });
}



// ✅ PRODUCT PAGE DATA SAVE (optional advanced feature)
function saveProduct(id) {
  let product = mobiles.find(m => m.id == id);
  localStorage.setItem("selectedProduct", JSON.stringify(product));
}