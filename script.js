
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

// Ano automático
$("#year").textContent = new Date().getFullYear();

// Menu mobile
$("#mobileMenu").addEventListener("click", () => {
  $("#nav").classList.toggle("open");
});

$$("#nav a").forEach(link => {
  link.addEventListener("click", () => {
    $("#nav").classList.remove("open");
  });
});

// Filtros e pesquisa
let activeFilter = "todos";

function filterProducts() {
  const search = $("#searchInput").value.toLowerCase().trim();

  $$(".product").forEach(product => {
    const category = product.dataset.category;
    const text = product.textContent.toLowerCase();

    const categoryMatch =
      activeFilter === "todos" ||
      category === activeFilter;

    const searchMatch = text.includes(search);

    product.classList.toggle(
      "hidden",
      !(categoryMatch && searchMatch)
    );
  });
}

$$(".filters button").forEach(button => {
  button.addEventListener("click", () => {
    $$(".filters button").forEach(item =>
      item.classList.remove("active")
    );

    button.classList.add("active");
    activeFilter = button.dataset.filter;

    filterProducts();
  });
});

$("#searchInput").addEventListener("input", filterProducts);

// Carrinho demonstrativo
let cart = [];

function renderCart() {
  $("#cartCount").textContent = cart.length;
  $("#drawerCount").textContent = cart.length;

  if (cart.length === 0) {
    $("#cartItems").innerHTML =
      '<p class="empty">☾<br>Seu carrinho está vazio.</p>';
    return;
  }

  $("#cartItems").innerHTML = cart.map((item, index) => `
    <div class="cart-row">
      <span>${item}</span>
      <button data-remove="${index}">Remover ✕</button>
    </div>
  `).join("");

  $$("[data-remove]").forEach(button => {
    button.addEventListener("click", () => {
      cart.splice(Number(button.dataset.remove), 1);
      renderCart();
    });
  });
}

// Adicionar produtos
$$(".add-cart").forEach(button => {
  button.addEventListener("click", () => {
    cart.push(button.dataset.name);
    renderCart();
    openCart();
  });
});

// Abrir e fechar carrinho
function openCart() {
  $("#cartDrawer").classList.add("open");
  $("#backdrop").classList.add("show");
}

function closeCart() {
  $("#cartDrawer").classList.remove("open");
  $("#backdrop").classList.remove("show");
}

$("#cartOpen").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", closeCart);
$("#backdrop").addEventListener("click", closeCart);

// Animações ao rolar a página
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

$$(".reveal").forEach(element => {
  observer.observe(element);
});

// Inicialização
renderCart();
