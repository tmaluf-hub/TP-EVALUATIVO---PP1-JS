const API_URL = "http://127.0.0.1:8000/videojuegos";

// LocalStorage 
function getFavoritos() {
    return JSON.parse(localStorage.getItem("favoritos")) || [];
}

function setFavoritos(favoritos) {
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
}

function esFavorito(id) {
    return getFavoritos().some(vj => vj.id === id);
}

// GET ALL
async function cargarVideojuegos() {
    try {
        const respuesta = await fetch(API_URL);
        const datos = await respuesta.json();
        const lista = document.getElementById("lista-juegos");
        lista.innerHTML = "";
        datos.forEach(vj => {
            lista.innerHTML += crearCardHTML(vj);
        });
    } catch (error) {
        console.error("Error al cargar videojuegos:", error);
    }
}

function crearCardHTML(vj) {
    const fav = esFavorito(vj.id);
    return `
        <div class="card-juego">
            <h3>${vj.nombre}</h3>
            <span class="badge">${vj.genero}</span>
            <p>Puntuación: ${vj.puntuacion}</p>
            <div class="actions">
                <button onclick="verDetalle(${vj.id})">🔍 Ver</button>
                <button onclick="verEditar(${vj.id})">✏️ Editar</button>
                <button onclick="eliminarVideojuego(${vj.id})" style="color: var(--DANGER);">🗑️ Borrar</button>
            </div>
            <button class="btn-fav-toggle ${fav ? 'btn-danger' : 'btn-primary'}" onclick="toggleFavorito(${vj.id})">
                ${fav ? '💔 Quitar de favoritos' : '⭐ Agregar a favoritos'}
            </button>
        </div>
    `;
}

// GET BY ID
async function verDetalle(id) {
    try {
        const res = await fetch(`${API_URL}/${id}`);
        const vj = await res.json();
        document.getElementById("detalle-contenido").innerHTML = `
            <h3>${vj.nombre}</h3>
            <span class="badge">${vj.genero}</span>
            <p><strong>Puntuación:</strong> ${vj.puntuacion}</p>
        `;
        document.getElementById("detalle-juego").style.display = "block";
    } catch (error) {
        console.error("Error al ver detalle:", error);
    }
}

function cerrarDetalle() {
    document.getElementById("detalle-juego").style.display = "none";
}

// POST
async function crearVideojuego(datos) {
    try {
        await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datos)
        });
        cargarVideojuegos();
    } catch (error) {
        console.error("Error al crear videojuego:", error);
    }
}

// PUT
async function editarVideojuego(id, datos) {
    try {
        await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datos)
        });
        cargarVideojuegos();
    } catch (error) {
        console.error("Error al editar videojuego:", error);
    }
}

// DELETE
async function eliminarVideojuego(id) {
    try {
        await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        cargarVideojuegos();
    } catch (error) {
        console.error("Error al eliminar videojuego:", error);
    }
}

// Form submit: crea o edita según si hay id cargado
document.getElementById("juego-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("juego-id").value;
    const datos = {
        nombre: document.getElementById("juego-nombre").value,
        genero: document.getElementById("juego-genero").value,
        puntuacion: parseInt(document.getElementById("juego-precio").value)
    };
    if (id) {
        editarVideojuego(parseInt(id), datos);
    } else {
        crearVideojuego(datos);
    }
    restablecerFormulario();
});

// Carga datos en el form para editar
async function verEditar(id) {
    try {
        const res = await fetch(`${API_URL}/${id}`);
        const vj = await res.json();
        cargarEditar(vj);
    } catch (error) {
        console.error("Error al cargar editar:", error);
    }
}

function cargarEditar(vj) {
    document.getElementById("juego-id").value = vj.id;
    document.getElementById("juego-nombre").value = vj.nombre;
    document.getElementById("juego-genero").value = vj.genero;
    document.getElementById("juego-precio").value = vj.puntuacion;
    document.getElementById("form-title").textContent = "EDITAR VIDEOJUEGO";
    document.getElementById("btn-submit").textContent = "GUARDAR CAMBIOS";
    document.getElementById("btn-cancelar").style.display = "block";
}

function restablecerFormulario() {
    document.getElementById("juego-id").value = "";
    document.getElementById("juego-nombre").value = "";
    document.getElementById("juego-genero").value = "";
    document.getElementById("juego-precio").value = "";
    document.getElementById("form-title").textContent = "AÑADIR VIDEOJUEGO";
    document.getElementById("btn-submit").textContent = "GUARDAR JUEGO";
    document.getElementById("btn-cancelar").style.display = "none";
}

// Favoritos - toggle agrega o quita según estado actual
async function toggleFavorito(id) {
    let favoritos = getFavoritos();
    if (esFavorito(id)) {
        favoritos = favoritos.filter(vj => vj.id !== id);
        setFavoritos(favoritos);
    } else {
        try {
            const res = await fetch(`${API_URL}/${id}`);
            const vj = await res.json();
            favoritos.push(vj);
            setFavoritos(favoritos);
        } catch (error) {
            console.error("Error al agregar favorito:", error);
            return;
        }
    }
    mostrarFavoritos();
    cargarVideojuegos();
}

function mostrarFavoritos() {
    const favoritos = getFavoritos();
    const cont = document.getElementById("lista-favoritos");
    cont.innerHTML = "";
    if (favoritos.length === 0) {
        cont.innerHTML = `<p style="color: var(--TEXT-MUTED); font-size: 0.85rem; text-align:center;">No hay favoritos aún.</p>`;
        return;
    }
    favoritos.forEach(vj => {
        cont.innerHTML += `
            <div class="fav-item">
                <span>⭐ ${vj.nombre}</span>
                <button class="btn-danger" onclick="toggleFavorito(${vj.id})">Quitar</button>
            </div>
        `;
    });
}

window.onload = () => {
    cargarVideojuegos();
    mostrarFavoritos();
};
