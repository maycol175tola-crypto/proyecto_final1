/* ==========================================================
   AVANTIA - JavaScript del portal
   1. Modo claro / oscuro
   2. Modal de servicios
   3. Validación y envío del formulario de contacto
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ---------- 1. MODO CLARO / OSCURO ---------- */
    var html = document.documentElement;
    var boton = document.querySelector("#btnTema");

    function actualizarBoton() {
        if (!boton) return;
        var oscuro = html.getAttribute("data-bs-theme") === "dark";
        boton.textContent = oscuro ? "☀️ Modo claro" : "🌙 Modo oscuro";
    }

    if (boton) {
        boton.addEventListener("click", function () {
            var nuevo = html.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
            html.setAttribute("data-bs-theme", nuevo);
            try { localStorage.setItem("avantia-tema", nuevo); } catch (e) { /* sin almacenamiento */ }
            actualizarBoton();
        });
    }
    actualizarBoton();

    /* ---------- 2. MODAL DE SERVICIOS ---------- */
    var modal = document.querySelector("#modalServicio");
    if (modal) {
        modal.addEventListener("show.bs.modal", function (evento) {
            var origen = evento.relatedTarget;           // botón "Ver más" pulsado
            document.querySelector("#modalServicioTitulo").textContent = origen.dataset.titulo;
            document.querySelector("#modalServicioTexto").textContent = origen.dataset.detalle;
        });
    }

    /* ---------- 3. FORMULARIO DE CONTACTO ---------- */
    var formulario = document.querySelector("#formularioContacto");
    if (formulario) {
        formulario.addEventListener("submit", function (evento) {
            evento.preventDefault();

            var resultado = document.querySelector("#resultadoForm");

            // Validación HTML5 (required, minlength, type=email, pattern)
            if (!formulario.checkValidity()) {
                formulario.classList.add("was-validated");
                resultado.innerHTML = '<div class="alert alert-danger">Revisa los campos marcados en rojo.</div>';
                return;
            }

            var nombre   = formulario.nombre.value.trim();
            var correo   = formulario.correo.value.trim();
            var telefono = formulario.telefono.value.trim();
            var mensaje  = formulario.mensaje.value.trim();

            // El mensaje se envía por WhatsApp al número del centro (no requiere servidor)
            var texto = "Hola AVANTIA, soy " + nombre + ".\n" + mensaje +
                        "\nTeléfono: " + telefono + "\nCorreo: " + correo;
            var enlace = "https://wa.me/59164769615?text=" + encodeURIComponent(texto);

            resultado.innerHTML = '<div class="alert alert-success">¡Gracias, ' + nombre.replace(/[<>&]/g, "") +
                '! Si WhatsApp no se abrió, <a href="' + enlace + '" target="_blank" rel="noopener">pulsa aquí para enviar tu mensaje</a>.</div>';

            window.open(enlace, "_blank", "noopener");
            formulario.reset();
            formulario.classList.remove("was-validated");
        });
    }
});
