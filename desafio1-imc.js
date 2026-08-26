const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite seu peso em kg: ", (pesoInput) => {
    rl.question("Digite sua altura em metros: ", (alturaInput) => {

        const peso = Number(pesoInput);
        const altura = Number(alturaInput);

        const imc = peso / (altura * altura);

        console.log(`\nSeu IMC é: ${imc.toFixed(2)}`);

        if (imc < 18.5) {
            console.log("Abaixo do peso!");
        } else if (imc < 25) {
            console.log("Peso normal, parabéns!");
        } else {
            console.log("Acima do peso!!!");
        }

        rl.close();
    });
});