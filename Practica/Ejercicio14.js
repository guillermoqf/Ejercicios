//Proporcione un ejemplo para convertir una promesa en un callback
function miFuncionConPromesa() {
    return new Promise((resolve) => {
        setTimeout(() => {
            const resultado = "¡Hola desde la promesa!";
            resolve(resultado);
        }, 2000);
    });
}

function miFuncionConCallback(callback) {
    miFuncionConPromesa()
        .then(resultado => {
            callback(null, resultado);
        })
        .catch(error => {
            callback(error, null);
        });
}

miFuncionConCallback((error, resultado) => {
    if (error) {
        console.error("Error:", error);
    } else {
        console.log("Resultado:", resultado);
    }
});