import chalk from "chalk";
import permittedCharacters from "./utils/permitted-characters.js";

async function handle() {
  let characters = await permittedCharacters();
  let password = "";

  // Fallback: Se o .env falhar, define 16 como padrão (Segurança de Redes!)
  const passwordLength = parseInt(process.env.PASSWORD_LENGTH) || 16;

  console.log(chalk.magenta.bold("\n--- 🔐 GERANDO SENHA SEGURA ---"));
  console.log(chalk.dim(`Comprimento configurado: ${passwordLength} caracteres\n`));

  for (let i = 0; i < passwordLength; i++) {
    const index = Math.floor(Math.random() * characters.length);
    password += characters[index];
  }

  // Exibe a senha com destaque
  console.log(chalk.green.bold("✅ Senha gerada com sucesso:"));
  console.log(chalk.black.bgWhite(` ${password} `));
  console.log(chalk.dim("\n⚠️  Mantenha sua senha em local seguro.\n"));

  return password;
}

export default handle;