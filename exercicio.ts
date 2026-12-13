// 1. Função de multiplicação: recebe dois números e retorna a multiplicação deles
function multiplicar(a: number, b: number): number {
  return a * b;
}

// 2. Função de saudação: recebe um nome e retorna a concatenação "Olá " + nome
function saudacao(nome: string): string {
  return "Olá " + nome;
}

// Exemplos de teste no console
const resultadoMultiplicacao = multiplicar(6, 7);
const mensagemSaudacao = saudacao("Rachel");

console.log(resultadoMultiplicacao); // 42
console.log(mensagemSaudacao);       // "Olá Rachel"