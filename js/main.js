// Validación del formulario
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registroForm');
    const errorDiv = document.getElementById('errorMensaje');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const nombre = document.getElementById('nombre').value.trim();
        const correo = document.getElementById('correo').value.trim();

        errorDiv.style.display = 'none';

        if (nombre === '') {
            errorDiv.textContent = '⚠️ Ingresa tu nombre completo.';
            errorDiv.style.display = 'block';
            return;
        }

        if (correo === '' || !correo.includes('@') || !correo.includes('.')) {
            errorDiv.textContent = '📧 Ingresa un correo válido.';
            errorDiv.style.display = 'block';
            return;
        }

        alert('✅ Registro exitoso. ¡Bienvenido a ShopNow Express!');
        form.reset();
    });
});