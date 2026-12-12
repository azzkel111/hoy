const activeScreen = document.body.dataset.screen;

// Botón menú hamburguesa
const menuBurgerBtn = document.getElementById("menuBurgerBtn");
if (menuBurgerBtn) {
  menuBurgerBtn.addEventListener("click", () => {
    window.location.href = "./index.html";
  });
}

// Pestañas "Mi perfil" en cualquier pantalla
document.querySelectorAll('[id^="profileTab"]').forEach((btn) => {
  btn.addEventListener("click", () => {
    window.location.href = "./pedidos.html";
  });
});

// Pantalla 1: Inicio
if (activeScreen === "home") {
  const feedbackEl = document.getElementById("homeFeedback");
  const searchInput = document.getElementById("stationSearchInput");
  const loginBtn = document.getElementById("loginBtn");

  document.querySelectorAll(".action-tile[data-info]").forEach((tile) => {
    tile.addEventListener("click", () => {
      if (feedbackEl) {
        feedbackEl.textContent = tile.dataset.info;
      }
    });
  });

  if (searchInput) {
    searchInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && searchInput.value.trim() !== "") {
        window.location.href = `./rutas.html?destino=${encodeURIComponent(searchInput.value.trim())}`;
      }
    });
  }

  if (loginBtn && feedbackEl) {
    loginBtn.addEventListener("click", () => {
      feedbackEl.textContent = "Acceso de usuario listo desde PETROPERÚ Conecta.";
    });
  }
}

// Pantalla 2: Planifica tu ruta
if (activeScreen === "routes") {
  const originInput = document.getElementById("originInput");
  const destinationInput = document.getElementById("destinationInput");
  const searchRouteBtn = document.getElementById("searchRouteBtn");
  const routeReadyTitle = document.getElementById("routeReadyTitle");

  const params = new URLSearchParams(window.location.search);
  const presetDest = params.get("destino");
  if (presetDest && destinationInput) {
    destinationInput.value = presetDest;
    if (routeReadyTitle) {
      routeReadyTitle.textContent = `Ruta a ${presetDest}`;
    }
  }

  if (searchRouteBtn) {
    searchRouteBtn.addEventListener("click", () => {
      const origin = originInput && originInput.value.trim() ? originInput.value.trim() : "Mi ubicación";
      const dest = destinationInput && destinationInput.value.trim() ? destinationInput.value.trim() : "Estación más cercana";
      if (routeReadyTitle) {
        routeReadyTitle.textContent = `${origin} → ${dest}`;
      }
    });
  }
}

// Pantalla 3: Mis pedidos
if (activeScreen === "orders") {
  const viewDetailsBtn = document.getElementById("viewOrderDetailsBtn");
  const extraInfoBox = document.getElementById("orderExtraInfo");

  if (viewDetailsBtn && extraInfoBox) {
    viewDetailsBtn.addEventListener("click", () => {
      const isHidden = extraInfoBox.hasAttribute("hidden");
      if (isHidden) {
        extraInfoBox.removeAttribute("hidden");
        viewDetailsBtn.textContent = "Ocultar detalles";
      } else {
        extraInfoBox.setAttribute("hidden", "");
        viewDetailsBtn.textContent = "Ver detalles";
      }
    });
  }
}