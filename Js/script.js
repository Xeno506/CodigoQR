const form = document.getElementById("formulario");
const qrContainer = document.getElementById("qr");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let telefono = document.getElementById("telefono").value;
    let email = document.getElementById("email").value;
    let direccion = document.getElementById("direccion").value;

    // FORMATO VCARD (CLAVE DEL PROYECTO)
    let vcard = `
    BEGIN:VCARD
    VERSION:3.0
    FN:${nombre}
    TEL:${telefono}
    EMAIL:${email}
    ADR:${direccion}
    END:VCARD
    `;

    // Limpiar QR anterior
    qrContainer.innerHTML = "";

    // Generar QR
    new QRCode(qrContainer, {
    text: vcard,
    width: 200,
    height: 200
    });
});