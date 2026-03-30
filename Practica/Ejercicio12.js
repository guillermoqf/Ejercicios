//Proporcione un ejemplo concreto donde el anidamiento de callbacks se puede
//reescribir mejor con async/await haciendo el código más limpio y mantenible.
function miFuncionC(callback) {
    setTimeout(() => {
        console.log("Función C");
        callback();
    }, 3000);
}
function miFuncionB(callback) {
    setTimeout(() => {
        console.log("Función B");
        callback();
    }, 2000);
}
function miFuncionA(callback) {
    setTimeout(() => {
        console.log("Función A");
        callback();
    }, 3000);
}

miFuncionA(() => {
    miFuncionB(() => {
        miFuncionC(() => {
            console.log("Todas las funciones han terminado");
        });
    });
});



function miFuncionCAsync() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Función C");
            resolve();
        }, 3000);
    });
}
function miFuncionBAsync() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Función B");
            resolve();
        }, 2000);
    });
}
function miFuncionAAsync() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Función A");
            resolve();
        }, 3000);
    });
}
async function ejecutarFunciones() {
    await miFuncionAAsync();
    await miFuncionBAsync();
    await miFuncionCAsync();
    console.log("Todas las funciones han terminado");
}
ejecutarFunciones();