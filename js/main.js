document.getElementById('registroForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value;
    const correo = document.getElementById('correo').value;
    
    if(nombre === "" || correo === "") {
        alert("Por favor completa los campos");
    } else {
        alert("¡Registro exitoso!");
    }
});