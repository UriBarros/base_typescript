
// type unknown

let idPedido: any = 123;
let totalPedido: unknown = 20;

let entregador: number = idPedido;
// valor do type unknown só podem ser atribuitos ao type unknown ou any
let totalEntrega: number = totalPedido as number

console.log(entregador)
console.log(totalEntrega)