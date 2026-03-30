//Proporcione un ejemplo concreto donde el anidamiento de promesas se puede
//reescribir mejor con async/await haciendo el código más limpio y mantenible
function miFuncion() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Primera promesa resuelta");
        }, 1000);
    });
}
function miFuncion2() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Segunda promesa resuelta");
        }, 1000);
    });
}

function miFuncion3() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Tercera promesa resuelta");
        }, 1000);
    });
}

function conPromesasAnidadas() {
    miFuncion().then(resultado1 => {
        console.log(resultado1);
        return miFuncion2();
    }).then(resultado2 => {
        console.log(resultado2);
        return miFuncion3();
    }).then(resultado3 => {
        console.log(resultado3);
    }).catch(error => console.error(error));
}

async function conAsyncAwait() {
    try {
        const resultado1 = await miFuncion();
        console.log(resultado1);
        
        const resultado2 = await miFuncion2();
        console.log(resultado2);
        
        const resultado3 = await miFuncion3();
        console.log(resultado3);
    } catch (error) {
        console.error(error);
    }
}

conAsyncAwait();  