const prompts = require('prompts');

const questions = [
  {
    type: 'number',
    name: 'salario',
    message: 'Informe o salario: '
  }
];

(async () => {
  const response = await prompts(questions);

  const salario = response.salario;
  let salarioAjustado = salario * 1.2;

  let inss = salarioAjustado * 0.08;
  let salarioDesc = salarioAjustado - inss;


  console.log(`Salario inicial: ${salario}`);
  console.log(`Salario com aumento: ${salarioAjustado}`);
  console.log(`Desconto INSS: ${inss}`);
  console.log(`Salario final com desconto: ${salarioDesc}`);

  
  // => response => { username, age, about }
})();