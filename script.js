//Eliminacion de codigos - informacion sensible

// Variables globales (accesibles desde toda la aplicación)
var registros = [];
var contador = 0;
//Eliminacion de codigos - informacion sensible

// elimiancion de Configuración del sistema

//Elimiancion de logs - informacion sensible

// Función principal de inicialización
function inicializar() {
    //Elinacion de logs - informacion sensible
    
    // Event listener para el formulario
    document.getElementById('registroForm').addEventListener('submit', function(e) {
        e.preventDefault();
        guardarRegistro();
    });
    
    //Elinacion de logs - informacion sensible
}

// Función para guardar un registro
function guardarRegistro() {    
    // Obtener valores del formulario
    var nombre = document.getElementById('nombre').value.trim();
    var apellido1 = document.getElementById('apellido1').value.trim();
    var apellido2 = document.getElementById('apellido2').value.trim();
    var telefono = document.getElementById('telefono').value.trim();
    var curp = document.getElementById('curp').value.trim().toUpperCase();
    var email = document.getElementById('email').value.trim();
    
    //Elimacion de logs
    
    if (nombre == "") {
        //Elimacion de alert - Mensaje de error muesta informacion sensible
        alert("Falla en el campo nombre")
        return;
    }
    
    
    /*
     Eliminacion de codigo antiguo
    */
    
    // Crear objeto de registro
    var nuevoRegistro = {
        id: contador++,
        nombre: nombre,
        apellido1: apellido1,
        apellido2: apellido2,
        nombreCompleto: nombre + " " + apellido1 + " " + apellido2,
        telefono: telefono,
        curp: curp,
        email: email,
        fechaRegistro: new Date().toISOString(),
        //Elimacion de apiKey
        //Elimacion de tokenSession
    };
    
    //Elimacion de logs
    
    // Agregar al arreglo global
    registros.push(nuevoRegistro);
    
    //Elimanacion de logs
    
    // Mostrar en tabla
    agregarFilaTabla(nuevoRegistro);
    
    // Limpiar formulario
    document.getElementById('registroForm').reset();
    
    //Elimacion de logs 
    
    //Elimianacion de Simulación de envío a servidor (hardcoded URL)
    enviarAServidor(nuevoRegistro);
}

// Función para agregar fila a la tabla
function agregarFilaTabla(registro) {
    var tabla = document.getElementById('tablaRegistros');
    
    // Construcción de HTML
    var nuevaFila = "<tr>" +
        "<td>" + registro.nombreCompleto + "</td>" +
        "<td>" + registro.telefono + "</td>" +
        "<td>" + registro.curp + "</td>" +
        "<td>" + registro.email + "</td>" +
        "</tr>";
    
    //Elimacion de logs
    
    // Insertar directamente en la tabla
    tabla.innerHTML += nuevaFila;
    
    //Elimacion de log
}

// Función que simula envío a servidor
function enviarAServidor(datos) {
    //Elimacion de logs

    //Elimacion de variables con urls y autenticacion sensible

    // Elimanacion de logs
    
   
    //Elimacion de logs 
}

/*
Eliminacion de codigo antiguo
*/

// Elinacion de Función de diagnóstico

/*
Eliminacion de codigo antiguo
*/

// Variable global adicional
var ultimoRegistro = null;

// Inicializar cuando cargue el DOM
window.addEventListener('DOMContentLoaded', function() {
    //Elinacion de logs
    inicializar();
    
    // Exponer variables globales en consola para "debugging"
    window.registros = registros;
    
    //Elinacion de variables globales - datos sensibles

    //Elimacion de logs - datos sensibles
});

/*
Eliminacion de codigo antiguo
*/

// Elinacion de logs
