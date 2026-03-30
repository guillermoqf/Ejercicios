//¿Cuando es conveniente utilizar un callback, y cuando es necesario utilizar una promesa?

//Un callback es conveniente cuando se necesita ejecutar una función después de que otra función haya terminado su tarea, especialmente en situaciones donde la tarea es rápida y no requiere manejo de errores complejo. Por ejemplo, en eventos de usuario o en operaciones simples de lectura/escritura de archivos.
function miFuncion(callback) {
    setTimeout(() => {
        callback();
    }, 2000);
}
function callback() {
    console.log("Pasaron 2 segundos");
}
miFuncion(callback);
//Por otro lado, una promesa es necesaria cuando se trabaja con operaciones asíncronas más complejas que pueden tener múltiples pasos o que requieren un manejo de errores más robusto. Las promesas permiten encadenar operaciones asíncronas y manejar errores de manera más clara y estructurada, lo que facilita la lectura y el mantenimiento del código. Por ejemplo, en solicitudes HTTP, operaciones de base de datos o cualquier tarea que pueda fallar y necesite un manejo de errores adecuado.
function miFuncion1() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Exito")
        }, 3000);
    });
}
miFuncion1().then((mensaje) => {
    console.log(mensaje);
});