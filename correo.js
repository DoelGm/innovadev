
async function enviarFormulario(event) {

    event.preventDefault();

    const formulario = document.getElementById('formContacto');

    const datos = {
        nombre: document.getElementById('nombre').value,
        correo: document.getElementById('correo').value,
        asunto: document.getElementById('asunto').value,
        mensaje: document.getElementById('mensaje').value
    };

    try {

        const respuesta = await fetch(
            'https://backend-correos-innovadev.vercel.app/api/contacto',
            {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify(datos)
            }
        );

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.mensaje);
        }

        alert('¡Mensaje enviado correctamente!');

        // Limpiar todos los campos
        formulario.reset();

    } catch (error) {

        alert('Error al enviar el mensaje: ' + error.message);

    }

}
