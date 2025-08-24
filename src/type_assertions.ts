

// type assertions

let statusAtual: unknown = 1;
let mudaStatus: number = 0;

mudaStatus = statusAtual as number;

console.log(mudaStatus);

let query: unknown = "programador";
let searchTerm: string = query as string;

console.log("Search TERM:", searchTerm)