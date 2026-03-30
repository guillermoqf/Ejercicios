//Crear una función que cuente cuántas veces aparece cada vocal en un texto y devuelva el
//resultado en un objeto.
//let obj = miFuncion(“euforia”)
//console.log(obj) // { a: 1, e: 1, i: 1, o: 1, u: 1 }
function miFuncion(texto) {
    let vocales = ['a', 'e', 'i', 'o', 'u'];
    let resultado = {};
    for (let i = 0; i < texto.length; i++) {
        let letra = texto[i].toLowerCase();
        if (vocales.includes(letra)) {
            if (resultado[letra]) {
                resultado[letra]++;
            } else {
                resultado[letra] = 1;
            }
        }
    }
    return resultado;
}
let obj = miFuncion("euforia");
console.log(obj);