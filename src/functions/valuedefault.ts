//                                   Este é o parâmetro com valor default
//                                               ↓
function registerUser(email: string, password: string, name = "Aluno", idade?: number): void {
  let data = { email, password, name, idade };
  console.log(data);
}

registerUser("test@test.com", "123321");

//Regra de Ouro da Posição - Parâmetros com valor default (ou opcionais) devem sempre vir por último na lista de parâmetros.