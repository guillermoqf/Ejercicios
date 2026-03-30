//Proporcione un ejemplo para migrar una función con promesas a async/await.
function miFuncionConPromesa() {
    return new Promise((resolve) => {
        setTimeout(() => {
            const resultado = "¡Hola desde la promesa!";
            resolve(resultado);
        }, 2000);
    });
}

async function miFuncionConAsyncAwait() {
    const resultado = await miFuncionConPromesa();
    console.log(resultado);
}
miFuncionConAsyncAwait().catch((error) => {
    console.error("Error:", error);
});