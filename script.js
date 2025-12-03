const API_URL = "https://contactos-backend-fp8p.onrender.com/contactos";

const form = document.getElementById("contactForm");
const inputId = document.getElementById("contactId");
const inputNombre = document.getElementById("nombre");
const inputEmail = document.getElementById("email");
const inputTelefono = document.getElementById("telefono");
const listaContactos = document.getElementById("listaContactos");
const btnLimpiar = document.getElementById("btnLimpiar");

window.addEventListener("DOMContentLoaded", cargarContactos);

// Guardar contacto (crear o actualizar)
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = inputId.value;
  const nombre = inputNombre.value.trim();
  const email = inputEmail.value.trim();
  const telefono = inputTelefono.value.trim();

  if (!nombre || !email) {
    alert("Nombre y email son obligatorios.");
    return;
  }

  const contacto = { nombre, email, telefono };

  try {
    if (id) {
      await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contacto)
      });
    } else {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contacto)
      });
    }

    limpiarFormulario();
    cargarContactos();
  } catch (error) {
    console.error(error);
    alert("Error al guardar.");
  }
});

// Mostrar contactos
async function cargarContactos() {
  listaContactos.innerHTML = "Cargando...";

  try {
    const resp = await fetch(API_URL);
    const datos = await resp.json();

    if (!datos.length) {
      listaContactos.innerHTML = "<p>No hay contactos registrados.</p>";
      return;
    }

    listaContactos.innerHTML = "";

    datos.forEach((c) => {
      const fila = document.createElement("div");
      fila.className = "list-item";

      fila.innerHTML = `
        <div>${c.nombre} | ${c.email} | ${c.telefono || ""}</div>
        <button onclick='editar(${c.id}, "${c.nombre}", "${c.email}", "${c.telefono || ""}")'>Editar</button>
        <button onclick='eliminar(${c.id})'>Eliminar</button>
      `;

      listaContactos.appendChild(fila);
    });
  } catch (error) {
    console.error(error);
    listaContactos.innerHTML = "Error al cargar contactos.";
  }
}

function editar(id, nombre, email, telefono) {
  inputId.value = id;
  inputNombre.value = nombre;
  inputEmail.value = email;
  inputTelefono.value = telefono;
}

async function eliminar(id) {
  if (!confirm("¿Eliminar contacto?")) return;

  try {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    cargarContactos();
  } catch (error) {
    console.error(error);
    alert("Error al eliminar.");
  }
}

function limpiarFormulario() {
  inputId.value = "";
  inputNombre.value = "";
  inputEmail.value = "";
  inputTelefono.value = "";
}
btnLimpiar.addEventListener("click", limpiarFormulario);
