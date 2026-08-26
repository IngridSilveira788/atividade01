const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite o primeiro número: ", (numero1Input) => {
    rl.question("Digite o segundo número: ", (numero2Input) => {
        rl.question("Digite um operador lógico (+, -, *, /): ", (operador) => {

            const numero1 = Number(numero1Input);
            const numero2 = Number(numero2Input);

            let resultado;

            switch (operador) {
                case "+":
                    resultado = numero1 + numero2;
                    break;

                case "-":
                    resultado = numero1 - numero2;
                    break;

                case "*":
                    resultado = numero1 * numero2;
                    break;

                case "/":
                    if (numero2 === 0) {
                        console.log("Não é possível dividir por zero.");
                        rl.close();
                        return;
                    }

                    resultado = numero1 / numero2;
                    break;

                default:
                    console.log("Operador inválido.");
                    rl.close();
                    return;
            }

            console.log(`Resultado: ${resultado}`);

            rl.close();
        });
    });
});