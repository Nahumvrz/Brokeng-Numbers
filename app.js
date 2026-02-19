let numbers = '1, 22, 321, 4234, 575, 10, 7, 12, 24, 2026, 1917';
let separados = numbers.split(',');
let naTela = document.querySelector('p');
naTela.textContent = `Numeros separados a continuação. ${separados}`;
console.log(`Numeros separados a continuação: ${separados}`);