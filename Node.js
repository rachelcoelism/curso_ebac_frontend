// 1. Classe de abstração
class ObraDeArte {
  constructor(titulo, artista, ano) {
    if (new.target === ObraDeArte) {
      throw new Error("ObraDeArte é uma abstração e não deve ser instanciada diretamente.");
    }
    this.titulo = titulo;
    this.artista = artista;
    this.ano = ano;
  }

  exibirFicha() {
    return `"${this.titulo}" (${this.ano}) — ${this.artista}`;
  }
}

// 2. Classes herdeiras
class Pintura extends ObraDeArte {
  constructor(titulo, artista, ano, tecnica, dimensoes) {
    super(titulo, artista, ano);
    this.tecnica = tecnica;
    this.dimensoes = dimensoes;
  }

  exibirFicha() {
    return `${super.exibirFicha()} | Pintura em ${this.tecnica} (${this.dimensoes})`;
  }
}

class Fotografia extends ObraDeArte {
  constructor(titulo, artista, ano, camera, tiragem) {
    super(titulo, artista, ano);
    this.camera = camera;
    this.tiragem = tiragem;
  }

  exibirFicha() {
    return `${super.exibirFicha()} | Fotografia — Câmera ${this.camera} (Tiragem: ${this.tiragem})`;
  }
}

// 3. Instâncias de objetos (3 instâncias)
const obra1 = new Pintura(
  "Orquídeas e Beija-flor",
  "Martin Johnson Heade",
  1875,
  "Óleo sobre tela",
  "50 x 70 cm"
);

const obra2 = new Pintura(
  "Pântano Salgado ao Entardecer",
  "Martin Johnson Heade",
  1866,
  "Óleo sobre tela",
  "40 x 60 cm"
);

const obra3 = new Fotografia(
  "Reflexos em Azul",
  "Estúdio Galeria",
  2026,
  "Médio Formato Digital",
  "1/15"
);

console.log(obra1.exibirFicha());
console.log(obra2.exibirFicha());
console.log(obra3.exibirFicha());