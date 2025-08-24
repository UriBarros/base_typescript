"use strict";
function totalVendas(...vendas) {
    let resultadoV = vendas.length;
    console.log(`Voce fez ${resultadoV} vendas hoje, parabens!`);
    return resultadoV;
}
totalVendas(12, 45, 20, 90);
console.log("-".repeat(30));
function mostraNomes(...nomes) {
    console.log(nomes.length);
    nomes.map(nome => {
        console.log(nome);
    });
}
mostraNomes("Yuri", "Sara", "Benicio", "Mariana", "Marx");
