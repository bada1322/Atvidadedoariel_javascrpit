function atividade1() {
let metros = prompt("Digite o valor em metros:");
let resultado = metros * 100;
alert(`${metros} metros equivalem a ${resultado} centímetros.`);


}
function atividade2() {
    let lado1= prompt("Digite o valor do primeiro lado do quadrado:");
    let lado2= prompt("Digite o valor do segundo lado do quadrado:");
    let area = lado1 * lado2;
    alert(`A área do quadrado é ${area} unidades quadradas.`);
    let dobro= area * 2;
    alert(`O dobro da área do quadrado é ${dobro} unidades quadradas.`);
}
function atividade3() {
    let valorHora= prompt("Digite o valor da sua hora de trabalho:");
    let horasTrabalhadas= prompt("Digite a quantidade de horas trabalhadas no mês:");
    let salario= valorHora * horasTrabalhadas;
    alert(`Seu salário mensal é R$ ${salario}.`);
}
function atividade4() {
    let farenheit= prompt("Digite a temperatura em Fahrenheit:");
    let celsius= (farenheit - 32) * 5/9;
    alert(`${farenheit}°F equivalem a ${celsius.toFixed(2)}°C.`);
}
function atividade5() {
    
    let num1Str;
    let num2Str;
    let num3Str;

    num1Str = prompt("Por favor, digite o primeiro número inteiro:");
    num2Str = prompt("Por favor, digite o segundo número inteiro:");
    num3Str = prompt("Por favor, digite um número real:");

    let num1 = parseInt(num1Str);
    let num2 = parseInt(num2Str);
    let num3 = parseFloat(num3Str);

    if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
        console.log("Erro: Uma ou mais entradas não são números válidos.");
        alert("Erro: Por favor, insira números válidos.");
        return;
    }

    let resultado1 = (2 * num1) * (num2 / 2);

    let resultado2 = (3 * num1) + num3;

    let resultado3 = num3 ** 3;

    console.log(`\n--- Resultados dos Cálculos ---`);
    console.log(`Primeiro Número (Inteiro): ${num1}`);
    console.log(`Segundo Número (Inteiro): ${num2}`);
    console.log(`Terceiro Número (Real): ${num3}`);
    console.log(`---------------------------------`);

    console.log(`1. O produto do dobro do primeiro com metade do segundo: ${resultado1}`);
    console.log(`2. A soma do triplo do primeiro com o terceiro: ${resultado2}`);
    console.log(`3. O terceiro elevado ao cubo: ${resultado3}`);

    alert(
        `Resultados:\n` +
        `1. (2 * ${num1}) * (${num2} / 2) = ${resultado1}\n` +
        `2. (3 * ${num1}) + ${num3} = ${resultado2}\n` +
        `3. ${num3}³ = ${resultado3}`
    );
}
function atividade6() {
    let altura= prompt("Digite a sua altura: ");
    let real= parseFloat(altura);
    if (isNaN(real) || real <= 0) {
        alert("Por favor, insira uma altura válida.");
        return;
    }
    let pesoIdeal= (72.7 * altura) - 58;
    alert(`Seu peso ideal é ${pesoIdeal.toFixed(2)} kg.`);
}
function atividade7() {
    let celsius= prompt("Digite a temperatura em Celsius:");
    let farenheit= (celsius * 9/5) + 32;
    alert(`${celsius}°C equivalem a ${farenheit.toFixed(2)}°F.`);
}
function atividade8() {
    let raiocirculo= prompt("Digite o valor do raio do círculo:");
    let area= 3.14 * (raiocirculo ** 2);
    alert(`A área do círculo é ${area.toFixed(2)} unidades quadradas.`);
}
function atividade9() {
    let notasbimestres= prompt("Digite as quatro notas dos bimestres separadas por vírgula:");
    let notasArray= notasbimestres.split(",").map(Number);
    if (notasArray.length !== 4 || notasArray.some(isNaN)) {
        alert("Por favor, insira quatro notas válidas separadas por vírgula.");
        return;
    }
    let media= (notasArray[0] + notasArray[1] + notasArray[2] + notasArray[3]) / 4;
    alert(`A média anual é ${media.toFixed(2)}.`);
}
function atividade10() {
    let doisnumeros= prompt("Digite dois números inteiros separados por vírgula:");
    let numerosArray= doisnumeros.split(",").map(Number);
    if (numerosArray.length !== 2 || numerosArray.some(isNaN)) {
        alert("Por favor, insira dois números inteiros válidos separados por vírgula.");
        return;
    }
    let soma= numerosArray[0] + numerosArray[1];
    let produto= numerosArray[0] * numerosArray[1];
    let diferenca= Math.abs(numerosArray[0] - numerosArray[1]);
    alert(`Soma: ${soma}\nProduto: ${produto}\nDiferença: ${diferenca}`);
}

