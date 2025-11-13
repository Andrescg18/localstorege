const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const edad = document.getElementById("edad");
const contenedorDatos = document.getElementById("contenedorDatos");


function validarFormulario() {
    let valido = true;

    document.querySelectorAll(".error").forEach(e => e.textContent = "");
    document.querySelectorAll("input").forEach(i => i.classList.remove("error-border"));

    if (nombre.value.trim() === "") {
        document.getElementById("errorNombre").textContent = "El nombre es obligatorio";
        nombre.classList.add("error-border");
        valido = false;
    }

    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (email.value.trim() === "") {
        document.getElementById("errorEmail").textContent = "El correo es obligatorio";
        email.classList.add("error-border");
        valido = false;
    } else if (!emailPattern.test(email.value.trim())) {
        document.getElementById("errorEmail").textContent = "El formato del correo no es válido";
        email.classList.add("error-border");
        valido = false;
    }

    if (edad.value.trim() === "") {
        document.getElementById("errorEdad").textContent = "La edad es obligatoria";
        edad.classList.add("error-border");
        valido = false;
    } else if (isNaN(edad.value) || edad.value < 18) {
        document.getElementById("errorEdad").textContent = "Debe tener al menos 18 años";
        edad.classList.add("error-border");
        valido = false;
    }

    return valido;
}


document.getElementById("guardar").addEventListener("click", () => {
    if (validarFormulario()) {
        const usuario = {
            nombre: nombre.value.trim(),
            email: email.value.trim(),
            edad: edad.value.trim()
        };

        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        usuarios.push(usuario);
        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        alert("✅ Usuario guardado correctamente");

        document.getElementById("userForm").reset();
        contenedorDatos.innerHTML = "";
    }
});


document.getElementById("verDatos").addEventListener("click", () => {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    if (usuarios.length === 0) {
        contenedorDatos.style.display = "none";
        return alert("⚠️ No hay datos guardados.");
    }

    contenedorDatos.innerHTML = "";
    usuarios.forEach((user, index) => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta-datos");
        tarjeta.innerHTML = `
            <h3>👤 Datos Guardados</h3>
            <p><strong>Nombre:</strong> ${user.nombre}</p>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Edad:</strong> ${user.edad} años</p>

        `;
        contenedorDatos.appendChild(tarjeta);
    });

    contenedorDatos.style.display = "block";
});


function eliminarUsuario(index) {
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    usuarios.splice(index, 1);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    document.getElementById("verDatos").click();
}


document.getElementById("borrar").addEventListener("click", () => {
    localStorage.removeItem("usuarios");
    contenedorDatos.innerHTML = "";
    alert("🚮 Todos los datos han sido borrados");
});