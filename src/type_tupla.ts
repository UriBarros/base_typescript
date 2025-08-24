

let aluno: [string, number]; // precisa seguir a mesma ordem passada.

aluno = ["yuri araujo", 2025]
console.log(aluno)

aluno.push("jão", 1234, "jo") // o TypeScript permite que você adicione novos elementos, desde que o tipo do elemento seja um dos tipos que compõem a tupla.

// aluno.push(123) - da certo

console.log(aluno)

// Tupla Padrão: Define o tamanho e o tipo por posição. Permite alterar valores existentes, mas não a estrutura.

// Método push(): É uma exceção. Permite adicionar novos elementos se o tipo deles corresponder a um dos tipos da tupla. Isso é perigoso e quebra a "promessa" da tupla.

// Tupla readonly: É a forma mais segura. Garante que a tupla seja completamente imutável. Não é possível alterar valores existentes nem usar push() ou outros métodos que modifiquem o array.