function mostrarFormulario() {
  document.getElementById("overlay").style.display = "block";
  document.querySelector(".registro-container").style.display = "block";
}

function cerrarFormulario() {
  document.getElementById("overlay").style.display = "none";
  document.querySelector(".registro-container").style.display = "none";
}

document.getElementById("form-registro").addEventListener("submit", function (event) {
  event.preventDefault();
  const nombre = this.querySelector('input[type="text"]').value;
  const correo = this.querySelector('input[type="email"]').value;

  if (nombre && correo) {
    localStorage.setItem("usuarioRegistrado", "true");
    localStorage.setItem("nombreUsuario", nombre);
    cerrarFormulario();
    mostrarAlerta("¡Genial! Ya estás registrado.");
    actualizarBotonesLogin();
  }
});
function cerrarSesion() {
  localStorage.removeItem("usuarioRegistrado");
  localStorage.removeItem("nombreUsuario");
  mostrarAlerta("Sesión cerrada.");
  actualizarBotonesLogin();
}

function verificarEstadoLogin() {
  actualizarBotonesLogin();
}

function actualizarBotonesLogin() {
  const registrado = localStorage.getItem("usuarioRegistrado");
  document.getElementById("btn-login").style.display = registrado === "true" ? "none" : "inline-block";
  document.getElementById("btn-logout").style.display = registrado === "true" ? "inline-block" : "none";
}