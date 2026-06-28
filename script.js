document.addEventListener("DOMContentLoaded", function () {

    // 1. CONTADOR AUTOMÁTICO DE AÑOS (Foco 4)
    const totalAnios = new Date().getFullYear() - 1976;
    document.getElementById("contador-anios").textContent = `Van ${totalAnios} años de Memoria, Verdad y Justicia`;

    // 2. BUSCADOR EN TIEMPO REAL (Foco 1)
    const buscador = document.getElementById("buscador");
    const tarjetas = document.querySelectorAll(".tarjeta-testimonio");

    buscador.addEventListener("input", function () {
        const query = buscador.value.toLowerCase().trim();
        tarjetas.forEach(t => {
            t.style.display = t.textContent.toLowerCase().includes(query) ? "block" : "none";
        });
    });

    // 3. GENERADOR DINÁMICO DE TARJETA CON CLASES PROPIAS (Foco 3)
    const btnGenerar = document.getElementById("btn-generar");
    btnGenerar.addEventListener("click", function () {
        const autor = document.getElementById("input-nombre-tarjeta").value.trim();
        const mensaje = document.getElementById("input-mensaje-tarjeta").value.trim();

        if (autor === "" || mensaje === "") {
            alert("Por favor, completa ambos campos.");
            return;
        }

        document.getElementById("output-mensaje").textContent = `"${mensaje}"`;
        document.getElementById("output-autor").textContent = `- ${autor}`;
        document.getElementById("output-fecha").textContent = `CONMEMORACIÓN — ${new Date().getFullYear()}`;
    });

    // 4. VALIDACIÓN DE FORMULARIO CON ESTADOS .error Y .exito (Foco 2)
    const formulario = document.getElementById("form-adhesion");
    const alerta = document.getElementById("alerta-formulario");

    formulario.addEventListener("submit", function (e) {
        e.preventDefault();
        alerta.className = ""; // Limpia clases anteriores

        const nombre = document.getElementById("nombre-completo").value.trim();
        const correo = document.getElementById("correo-adhesion").value.trim();

        if (nombre === "" || correo === "") {
            alerta.textContent = "❌ Error: Todos los campos son obligatorios.";
            alerta.className = "error"; // Consume tu clase .error del CSS
            return;
        }

        alerta.textContent = `¡Adhesión Registrada! Gracias ${nombre} por sumar tu firma.`;
        alerta.className = "exito"; // Consume tu clase .exito del CSS
        formulario.reset();
    });
});