//Realizar un código para ejecutar una función callback después 2 segundos.
function miFuncion(callback) {
    setTimeout(() => {
        callback();
    }, 2000);
}
function callback() {
    console.log("Pasaron 2 segundos");
}
miFuncion(callback);