//Proporcione un ejemplo para convertir un callback en una promesa
function miFuncionConCallback(callback) {
    setTimeout(() => {
        const resultado = "¡Hola desde el callback!";
        callback(resultado);
    }, 2000);
}

function miFuncionConPromesa() {
    return new Promise((resolve) => {
        miFuncionConCallback((resultado) => {
            resolve(resultado);
        });
    });
}

miFuncionConPromesa()
    .then((resultado) => {
        console.log(resultado);
    }).catch((error) => {
        console.error("Error:", error);
    });