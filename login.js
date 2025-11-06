document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const user = document.getElementById("user").value.trim();
  const password = document.getElementById("password").value.trim();

  // Solo un administrador puede acceder
  const ADMIN_USER = "admin";
  const ADMIN_PASS = "admin123";

  if (user === ADMIN_USER && password === ADMIN_PASS) {
    // Guardar sesión
    localStorage.setItem("kaffaAdmin", "true");
    alert("✅ Bienvenido al panel de administración, admin!");
    window.location.href = "dashboard.html";
  } else {
    alert("❌ Acceso denegado. Solo el administrador puede ingresar.");
  }
});
