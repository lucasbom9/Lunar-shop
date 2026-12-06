
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

let cart = [];
let favorites = new Set();
let activeFilter = "todos";
let showingFavorites = false;

// Ano automático
$("#year").textContent = new Date().getFullYear();

// Notificações
let toastTimer;

function toast(message) {
  const element = $("#toast");
  element.textContent = message;
  element.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    element.classList.remove("show");
  }, 2300);
}

// Menu mobile
function toggleMenu() {
  $("#sidebar").classList.toggle("open");
  $("#overlay").classList.toggle("open");
}

$("#menuToggle").addEventListener("click", toggleMenu);

// Menu superior
$("#menuToggle").addEventListener("click", () => {
  $("#mainNav").classList.remove("open");
});

$("#menuToggle").addEventListener("contextmenu", e => {
  e.preventDefault();
  $("#mainNav").classList.toggle("open");
});

// Navegação lateral
$$(".side-link[href]").forEach(link => {
  link.addEventListener("click", () => {
    $("#sidebar").classList.remove("open");
    $("#overlay").classList.remove("open");
  });
});

// Pesquisa
$("#searchToggle").addEventListener("click", () => {
  $("#searchBar").classList.toggle("open");

  if ($("#searchBar").classList.contains("open")) {
    $("#searchInput").focus();
  }
});

$("#searchClose").addEventListener("click", () => {
  $("#searchBar").classList.remove("open");
  $("#searchInput").value = "";
  updateProducts();
});

// Filtros e pesquisa
function updateProducts() {
  const search = $("#searchInput").value.toLowerCase().trim();
  let visible = 0;

  $$(".product-card").forEach(card => {
    const category = card.dataset.category;
    const name = card.dataset.name.toLowerCase();

    const categoryMatch =
      activeFilter === "todos" || category === activeFilter;

    const searchMatch = name.includes(search);

    const favoriteMatch =
      !showingFavorites || favorites.has(card.dataset.name);

    const show = categoryMatch && searchMatch && favoriteMatch;

    card.classList.toggle("hidden", !show);

    if (show) visible++;
  });

  $("#resultCount").textContent =
    `${visible} produto${visible !== 1 ? "s" : ""}`;

  $("#emptyResults").style.display =
    visible === 0 ? "block" : "none";
}

$$(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    showingFavorites = false;

    $$(".filter-btn").forEach(item =>
      item.classList.toggle("active", item === button)
    );

    updateProducts();
  });
});

// Categorias
$$(".category-card").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.category;
    showingFavorites = false;

    $$(".filter-btn").forEach(item => {
      item.classList.toggle(
        "active",
        item.dataset.filter === activeFilter
      );
    });

    updateProducts();
    $("#catalogo").scrollIntoView({ behavior: "smooth" });
  });
});

$("#searchInput").addEventListener("input", updateProducts);

// Favoritos
function toggleFavorite(card, button) {
  const name = card.dataset.name;

  if (favorites.has(name)) {
    favorites.delete(name);
    button.classList.remove("active");
    button.textContent = "♡";
    toast("Produto removido dos favoritos.");
  } else {
    favorites.add(name);
    button.classList.add("active");
    button.textContent = "♥";
    toast("Produto adicionado aos favoritos!");
  }

  if (showingFavorites) updateProducts();
}

$$(".favorite-btn").forEach(button => {
  button.addEventListener("click", () => {
    toggleFavorite(button.closest(".product-card"), button);
  });
});

function showFavorites() {
  showingFavorites = true;
  activeFilter = "todos";

  $$(".filter-btn").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.filter === "todos"
    );
  });

  updateProducts();
  $("#catalogo").scrollIntoView({ behavior: "smooth" });

  $("#sidebar").classList.remove("open");
  $("#overlay").classList.remove("open");

  toast("Exibindo seus favoritos.");
}

$("#favoritesToggle").addEventListener("click", showFavorites);
$("#sidebarFavorites").addEventListener("click", showFavorites);

// Carrinho
function renderCart() {
  $("#cartCount").textContent = cart.length;
  $("#drawerCount").textContent = cart.length;

  if (cart.length === 0) {
    $("#cartItems").innerHTML =
      '<p class="drawer-empty">☾<br>Seu carrinho está vazio.</p>';
    return;
  }

  $("#cartItems").innerHTML = cart.map((name, index) => `
    <div class="cart-item">
      <span>${name}</span>
      <button data-remove="${index}">Remover ✕</button>
    </div>
  `).join("");

  $$("[data-remove]").forEach(button => {
    button.addEventListener("click", () => {
      cart.splice(Number(button.dataset.remove), 1);
      renderCart();
      toast("Produto removido do carrinho.");
    });
  });
}

$$(".add-button").forEach(button => {
  button.addEventListener("click", () => {
    cart.push(button.dataset.name);
    renderCart();
    openCart();
    toast("Produto adicionado ao carrinho!");
  });
});

function openCart() {
  $("#cartDrawer").classList.add("open");
  $("#overlay").classList.add("open");
}

function closeCart() {
  $("#cartDrawer").classList.remove("open");
  $("#overlay").classList.remove("open");
}

$("#cartToggle").addEventListener("click", openCart);
$("#sidebarCart").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);

$("#overlay").addEventListener("click", () => {
  closeCart();
  $("#sidebar").classList.remove("open");
});

// Perfil demonstrativo
$("#profileButton").addEventListener("click", () => {
  toast("Sistema de perfil ainda não foi ativado.");
});

// Atalhos de teclado
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    $("#searchBar").classList.remove("open");
    $("#sidebar").classList.remove("open");
    $("#overlay").classList.remove("open");
    $("#mainNav").classList.remove("open");
  }
});

// Inicialização
renderCart();
updateProducts();
