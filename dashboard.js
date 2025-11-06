// 🚫 Bloquear acceso si no es administrador
if (!localStorage.getItem("kaffaAdmin")) {
  alert("⚠️ Acceso restringido. Debes iniciar sesión como administrador.");
  window.location.href = "index.html";
}

// Referencias
const content = document.getElementById("main-content");
const sidebarLinks = document.querySelectorAll(".sidebar a");
const dashCards = document.querySelectorAll(".dash-card");
const logoutBtn = document.getElementById("logout");

// 🔒 Logout
logoutBtn.addEventListener("click", (e) => {
  e.preventDefault();
  localStorage.removeItem("kaffaAdmin");
  window.location.href = "index.html";
});

// 📄 Cargar secciones dinámicamente
function loadSection(section) {
  let html = "";

  switch (section) {
    case "inicio":
      html = `
        <h1>☕ Dashboard KAFFA</h1>
        <p>Bienvenido <strong>Administrador</strong></p>
        <div class="cards-dashboard">
          <div class="dash-card" data-section="ventas">💵 Ventas</div>
          <div class="dash-card" data-section="inventario">📦 Inventario</div>
          <div class="dash-card" data-section="clientes">👥 Clientes</div>
          <div class="dash-card" data-section="reportes">📊 Reportes</div>
        </div>
      `;
      break;

    case "ventas":
      html = `
        <h1>💰 Ventas</h1>
        <p>Total del día: <strong>$850.00</strong></p>
        <canvas id="salesChart"></canvas>
      `;
      break;

    case "inventario":
      html = `
        <h1>📦 Inventario</h1>
        <table style="width:100%; border-collapse: collapse; text-align:left;">
          <tr><th>Producto</th><th>Cantidad</th><th>Estado</th></tr>
          <tr><td>Café en grano</td><td>10 kg</td><td>✅ OK</td></tr>
          <tr><td>Leche</td><td>5 L</td><td>⚠️ Bajo</td></tr>
          <tr><td>Azúcar</td><td>3 kg</td><td>✅ OK</td></tr>
        </table>
      `;
      break;

    case "clientes":
      html = `
        <h1>👥 Clientes</h1>
        <ul>
          <li>Ana López — 25 compras</li>
          <li>Jorge Pérez — 18 compras</li>
          <li>María Ruiz — 14 compras</li>
        </ul>
      `;
      break;

    case "reportes":
      html = `
        <h1>📊 Reporte Mensual</h1>
        <canvas id="monthlyChart"></canvas>
      `;
      break;

    case "config":
      html = `
        <h1>⚙️ Configuración</h1>
        <p>Ajustes del sistema en desarrollo...</p>
      `;
      break;
  }

  content.innerHTML = html;
  updateSidebar(section);

  // Dibujar gráficos si aplica
  if (section === "ventas") drawSalesChart();
  if (section === "reportes") drawMonthlyChart();
}

// 🌐 Actualizar barra lateral
function updateSidebar(section) {
  sidebarLinks.forEach(link => link.parentElement.classList.remove("active"));
  document.querySelector(`[data-section="${section}"]`)?.parentElement.classList.add("active");
}

// 📈 Ventas
function drawSalesChart() {
  const ctx = document.getElementById("salesChart");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Latte", "Espresso", "Cappuccino", "Mocha", "Cold Brew"],
      datasets: [{
        label: "Ventas (unidades)",
        data: [25, 15, 10, 18, 22],
        backgroundColor: "#8f5637"
      }]
    },
    options: { scales: { y: { beginAtZero: true } } }
  });
}

// 📊 Reporte mensual
function drawMonthlyChart() {
  const ctx = document.getElementById("monthlyChart");
  new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Jun", "Jul", "Ago", "Sep", "Oct", "Nov"],
      datasets: [{
        label: "Ingresos ($)",
        data: [4500, 5200, 4800, 6100, 7000, 6600],
        borderColor: "#34620b",
        backgroundColor: "rgba(52,98,11,0.15)",
        fill: true,
        tension: 0.3
      }]
    }
  });
}

// 🧭 Navegación
sidebarLinks.forEach(link =>
  link.addEventListener("click", e => {
    e.preventDefault();
    loadSection(e.target.dataset.section);
  })
);

dashCards.forEach(card =>
  card.addEventListener("click", e => {
    loadSection(e.currentTarget.dataset.section);
  })
);
