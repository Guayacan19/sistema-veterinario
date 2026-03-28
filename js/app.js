// =========================
// VARIABLES GLOBALES
// =========================
let contenido;

let mascotas = JSON.parse(localStorage.getItem("mascotas")) || [];
let propietarios = JSON.parse(localStorage.getItem("propietarios")) || [];
let veterinarios = JSON.parse(localStorage.getItem("veterinarios")) || [];

// =========================
// CARGA DE VISTAS
// =========================
function cargarVista(vista) {

    contenido = document.getElementById("contenido");

    if (vista === "mascotas") {
        contenido.innerHTML = `
            <h2>Mascotas</h2>

            <form id="formMascota">
                <input type="text" id="nombre" placeholder="Nombre" required>
                <input type="number" id="edad" placeholder="Edad" required>
                <input type="text" id="tipo" placeholder="Tipo" required>
                <input type="text" id="propietario" placeholder="Propietario" required>
                <button type="submit">Agregar</button>
            </form>

            <table border="1">
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Edad</th>
                        <th>Tipo</th>
                        <th>Propietario</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody id="tablaMascotas"></tbody>
            </table>

            <template id="fila-mascota">
                <tr>
                    <td class="col-nombre"></td>
                    <td class="col-edad"></td>
                    <td class="col-tipo"></td>
                    <td class="col-propietario"></td>
                    <td>
                        <button class="editar">Editar</button>
                        <button class="eliminar">Eliminar</button>
                    </td>
                </tr>
            </template>
        `;

        iniciarMascotas();
    }

    if (vista === "propietarios") {
        contenido.innerHTML = `
            <h2>Propietarios</h2>

            <form id="formPropietario">
                <input type="text" id="nombreProp" placeholder="Nombre" required>
                <input type="text" id="telefono" placeholder="Teléfono" required>
                <input type="text" id="direccion" placeholder="Dirección" required>
                <button type="submit">Agregar</button>
            </form>

            <table border="1">
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Teléfono</th>
                        <th>Dirección</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody id="tablaPropietarios"></tbody>
            </table>

            <template id="fila-propietario">
                <tr>
                    <td class="col-nombre"></td>
                    <td class="col-telefono"></td>
                    <td class="col-direccion"></td>
                    <td>
                        <button class="editar">Editar</button>
                        <button class="eliminar">Eliminar</button>
                    </td>
                </tr>
            </template>
        `;

        iniciarPropietarios();
    }

    if (vista === "veterinarios") {
        contenido.innerHTML = `
            <h2>Veterinarios</h2>

            <form id="formVeterinario">
                <input type="text" id="nombreVet" placeholder="Nombre" required>
                <input type="text" id="especialidad" placeholder="Especialidad" required>
                <input type="text" id="contacto" placeholder="Contacto" required>
                <button type="submit">Agregar</button>
            </form>

            <table border="1">
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Especialidad</th>
                        <th>Contacto</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody id="tablaVeterinarios"></tbody>
            </table>

            <template id="fila-veterinario">
                <tr>
                    <td class="col-nombre"></td>
                    <td class="col-especialidad"></td>
                    <td class="col-contacto"></td>
                    <td>
                        <button class="editar">Editar</button>
                        <button class="eliminar">Eliminar</button>
                    </td>
                </tr>
            </template>
        `;

        iniciarVeterinarios();
    }
}

// =========================
// MASCOTAS
// =========================
function iniciarMascotas() {

    const form = document.getElementById("formMascota");
    const tabla = document.getElementById("tablaMascotas");
    const template = document.getElementById("fila-mascota");

    render(); //  cargar datos guardados

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        if (!nombre.value || !edad.value || !tipo.value || !propietario.value) {
            alert("Todos los campos son obligatorios");
            return;
        }

        if (edad.value <= 0) {
            alert("La edad debe ser mayor a 0");
            return;
        }

        mascotas.push({
            nombre: nombre.value,
            edad: edad.value,
            tipo: tipo.value,
            propietario: propietario.value
        });

        localStorage.setItem("mascotas", JSON.stringify(mascotas));

        render();
        form.reset();
    });

    function render() {
        tabla.innerHTML = "";

        mascotas.forEach((m, i) => {
            const clone = template.content.cloneNode(true);

            clone.querySelector(".col-nombre").textContent = m.nombre;
            clone.querySelector(".col-edad").textContent = m.edad;
            clone.querySelector(".col-tipo").textContent = m.tipo;
            clone.querySelector(".col-propietario").textContent = m.propietario;

            clone.querySelector(".eliminar").onclick = () => {
                mascotas.splice(i, 1);
                localStorage.setItem("mascotas", JSON.stringify(mascotas));
                render();
            };

            clone.querySelector(".editar").onclick = () => {
                nombre.value = m.nombre;
                edad.value = m.edad;
                tipo.value = m.tipo;
                propietario.value = m.propietario;

                mascotas.splice(i, 1);
                localStorage.setItem("mascotas", JSON.stringify(mascotas));
                render();
            };

            tabla.appendChild(clone);
        });
    }
}

// =========================
// PROPIETARIOS
// =========================
function iniciarPropietarios() {

    const form = document.getElementById("formPropietario");
    const tabla = document.getElementById("tablaPropietarios");
    const template = document.getElementById("fila-propietario");

    render();

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        if (!nombreProp.value || !telefono.value || !direccion.value) {
            alert("Todos los campos son obligatorios");
            return;
        }

        propietarios.push({
            nombre: nombreProp.value,
            telefono: telefono.value,
            direccion: direccion.value
        });

        localStorage.setItem("propietarios", JSON.stringify(propietarios));

        render();
        form.reset();
    });

    function render() {
        tabla.innerHTML = "";

        propietarios.forEach((p, i) => {
            const clone = template.content.cloneNode(true);

            clone.querySelector(".col-nombre").textContent = p.nombre;
            clone.querySelector(".col-telefono").textContent = p.telefono;
            clone.querySelector(".col-direccion").textContent = p.direccion;

            clone.querySelector(".eliminar").onclick = () => {
                propietarios.splice(i, 1);
                localStorage.setItem("propietarios", JSON.stringify(propietarios));
                render();
            };

            clone.querySelector(".editar").onclick = () => {
                nombreProp.value = p.nombre;
                telefono.value = p.telefono;
                direccion.value = p.direccion;

                propietarios.splice(i, 1);
                localStorage.setItem("propietarios", JSON.stringify(propietarios));
                render();
            };

            tabla.appendChild(clone);
        });
    }
}

// =========================
// VETERINARIOS
// =========================
function iniciarVeterinarios() {

    const form = document.getElementById("formVeterinario");
    const tabla = document.getElementById("tablaVeterinarios");
    const template = document.getElementById("fila-veterinario");

    render();

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        if (!nombreVet.value || !especialidad.value || !contacto.value) {
            alert("Todos los campos son obligatorios");
            return;
        }

        veterinarios.push({
            nombre: nombreVet.value,
            especialidad: especialidad.value,
            contacto: contacto.value
        });

        localStorage.setItem("veterinarios", JSON.stringify(veterinarios));

        render();
        form.reset();
    });

    function render() {
        tabla.innerHTML = "";

        veterinarios.forEach((v, i) => {
            const clone = template.content.cloneNode(true);

            clone.querySelector(".col-nombre").textContent = v.nombre;
            clone.querySelector(".col-especialidad").textContent = v.especialidad;
            clone.querySelector(".col-contacto").textContent = v.contacto;

            clone.querySelector(".eliminar").onclick = () => {
                veterinarios.splice(i, 1);
                localStorage.setItem("veterinarios", JSON.stringify(veterinarios));
                render();
            };

            clone.querySelector(".editar").onclick = () => {
                nombreVet.value = v.nombre;
                especialidad.value = v.especialidad;
                contacto.value = v.contacto;

                veterinarios.splice(i, 1);
                localStorage.setItem("veterinarios", JSON.stringify(veterinarios));
                render();
            };

            tabla.appendChild(clone);
        });
    }
}

function cerrarSesion() {
    window.location.href = "index.html";
}