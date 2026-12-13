// 1. Array de objetos com nome e nota dos alunos
const alunos = [
  { nome: 'Ana', nota: 8.5 },
  { nome: 'Bruno', nota: 5.5 },
  { nome: 'Carla', nota: 6 },
  { nome: 'Diego', nota: 4.2 },
  { nome: 'Elena', nota: 9.0 }
];

// 2. Função que retorna apenas os alunos com nota maior ou igual a 6
const filtrarAprovados = (listaDeAlunos) => {
  return listaDeAlunos.filter((aluno) => aluno.nota >= 6);
};

const alunosAprovados = filtrarAprovados(alunos);

console.log('Alunos com nota >= 6:');
console.log(alunosAprovados);