let editarLibroId = null;

function mostrarLibros() {
    const contenedor = document.getElementById("listaLibros");
    if (!contenedor) return;

    const libros = JSON.parse(localStorage.getItem("misLibros")) || [];
    
    const textBuscar = document.getElementById("Buscar").value.toLowerCase();
    const generoFiltro = document.getElementById("filtroGenero").value;

    contenedor.innerHTML = "";

    const librosFiltrados = libros.filter(libro => {
        const coincideTitulo = libro.titulo.toLowerCase().includes(textBuscar);
        const coincideGenero = (generoFiltro === "Todos los géneros" || libro.genero === generoFiltro);
        return coincideTitulo && coincideGenero;
    });

    librosFiltrados.forEach((libro) => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("libro-card");
        tarjeta.innerHTML = `
            <h3>${libro.titulo}</h3>
            <p><strong>Autor:</strong> ${libro.autor}</p>
            <p><strong>Año:</strong> ${libro.anio}</p>
            <p><strong>Género:</strong> ${libro.genero}</p>
            <button onclick="editarLibro('${libro.id}')" class="btn-editar">Editar</button>
            <button onclick="eliminarLibro('${libro.id}')" class="btn-borrar">Eliminar</button>
        `;
        contenedor.appendChild(tarjeta);
    });
}
function eliminarLibro(id) {
    const confirmacion = confirm("¿De verdad quieres borrar este libro?");
    if (confirmacion) {
        let libros = JSON.parse(localStorage.getItem("misLibros")) || [];
        libros = libros.filter(l => l.id !== id);
        localStorage.setItem("misLibros", JSON.stringify(libros));
        mostrarLibros();
    }
}

function editarLibro(id) {
    const libros = JSON.parse(localStorage.getItem("misLibros")) || [];
    const libro = libros.find(l => l.id === id);
    
    if (libro) {
        document.getElementById("titulo").value = libro.titulo;
        document.getElementById("autor").value = libro.autor;
        document.getElementById("anio").value = libro.anio;
        document.getElementById("genero").value = libro.genero;

        editarLibroId = id;
        document.getElementById("botonAgregar").textContent = "Guardar Cambios";
        window.scrollTo(0, 0);
    }
}

document.addEventListener("DOMContentLoaded", function() {
    mostrarLibros();

    const form = document.getElementById("formulario");
    
    document.getElementById("Buscar").addEventListener("input", mostrarLibros);
    document.getElementById("filtroGenero").addEventListener("change", mostrarLibros);

    if (form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault(); 

            document.getElementById("errorTitulo").textContent = "";
            document.getElementById("errorAutor").textContent = "";
            document.getElementById("errorAnio").textContent = "";
            document.getElementById("errorGenero").textContent = "";

            let valido = true;

            const titulo = document.getElementById("titulo").value;
            if (titulo.trim() === ""){
                document.getElementById("errorTitulo").textContent = "El título es obligatorio.";
                valido = false;
            }

            const autor = document.getElementById("autor").value;
            if (autor.trim() === ""){
                document.getElementById("errorAutor").textContent = "El autor es obligatorio.";
                valido = false;
            }

            const anio = document.getElementById("anio").value;
            if (anio.trim() === ""){
                document.getElementById("errorAnio").textContent = "El año es obligatorio.";
                valido = false;
            } else {
                const anioNum = parseInt(anio);
                if (anioNum < 1000 || anioNum > 2026) {
                    document.getElementById("errorAnio").textContent = "El año debe estar entre 1000 y 2026.";
                    valido = false;
                }
            }

            const genero = document.getElementById("genero").value;
            if (genero === "" || genero === "Selecciona un género") {
                document.getElementById("errorGenero").textContent = "El género es obligatorio.";
                valido = false;
            }

            if (valido) {
                let librosGuardados = JSON.parse(localStorage.getItem("misLibros")) || [];

                if (editarLibroId) {
                    librosGuardados = librosGuardados.map(l => {
                        if (l.id === editarLibroId) {
                            return { 
                                id: l.id, 
                                titulo: titulo, 
                                autor: autor, 
                                anio: anio, 
                                genero: genero 
                            };
                        }
                        return l;
                    });
                    editarLibroId = null;
                } else {
                    const nuevoLibro = {
                        id: Date.now().toString(),
                        titulo: titulo,
                        autor: autor,
                        anio: anio,
                        genero: genero
                    };
                    librosGuardados.push(nuevoLibro);
                }

                localStorage.setItem("misLibros", JSON.stringify(librosGuardados));
                mostrarLibros();

                

                setTimeout(() => {
                    alert("Se han guardado sus cambios");
                    form.reset();
                    btn.disabled = false;
                    btn.textContent = "Agregar nuevo Libro";
                }, 1000);
            }
        });
    }
});