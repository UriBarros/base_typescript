
// let numeros: number[]; Array<number>

let numeros: (string | number)[]; // Array<number | string>

numeros = [1, 2, 3, 7, 9, 11];

console.log(">>> O SCRIPT FOI EXECUTADO COM SUCESSO! <<<");
console.log("O conteúdo do array é:", numeros);

numeros.push(35)
numeros.shift()

console.log(numeros)