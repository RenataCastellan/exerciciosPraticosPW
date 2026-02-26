
const prompts = require('prompts');

const questions = [
  {
    type: 'number',
    name: 'nota1',
    message: 'Informe a primeira nota: '
  },
  {
    type: 'number',
    name: 'nota2',
    message: 'Informe a segunda nota: '
  },
  {
    type: 'number',
    name: 'nota3',
    message: 'Informe a terceira nota: '
  },
  {
    type: 'number',
    name: 'nota4',
    message: 'Informe a quarta nota: '
  }
];

(async () => {
  const response = await prompts(questions);
  console.log((response.nota1 + response.nota2 + response.nota3 + response.nota4) / 4)

  // => response => { username, age, about }
})();