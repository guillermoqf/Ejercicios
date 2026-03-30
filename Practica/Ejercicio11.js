//Proporcione un ejemplo concreto de encadenamiento de promesas
function miFuncion(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("¡Hola!");
        }, 2000);
    });
}
miFuncion().then((mensaje) => {
    console.log(mensaje);
    return "¿Cómo estás?";
}).then((respuesta) => {
    console.log(respuesta);
    return "¡Adiós!";
}).then((despedida) => {
    console.log(despedida);
}).catch((error) => {
    console.error("Ocurrió un error:", error);
});