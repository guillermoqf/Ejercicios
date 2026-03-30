//Crear una función que invierta el orden de las palabras en una frase.
//let cad = miFuncion(“abcd”)
//console.log(obj) // dcba
function miFuncion(cad) {
    let resultado = "";
    for (let i = cad.length - 1; i >= 0; i--) {
        resultado += cad[i];
    }
    return resultado;
}
let obj = miFuncion("abcd");
console.log(obj);