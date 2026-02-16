import prompt from "prompt";
import chalk from "chalk";

import promptSchemaMain from "./prompts-schema/prompt-schema-main.js";
import createQRCode from "./services/qr-code/create.js";
import createPassword from "./services/password/create.js";

async function main() {
  console.clear();
  console.log(chalk.black.bgCyan.bold("\n 📱 E-COMMERCE UTILS - QR CODE & PASSWORDS \n"));
  console.log(chalk.dim(" Operador: Cristiano (SENAI São Caetano)\n"));

  prompt.get(promptSchemaMain, async (err, choose) => {
    if (err) {
      console.log(chalk.red("\n❌ Erro ao processar a seleção."));
      return;
    }

    if (choose.select == 1) {
      console.log(chalk.cyan("\n🚀 Iniciando gerador de QR Code..."));
      await createQRCode();
    } 
    
    if (choose.select == 2) {
      console.log(chalk.magenta("\n🔐 Iniciando gerador de senhas..."));
      await createPassword();
    }
  });

  prompt.start();
}

main();