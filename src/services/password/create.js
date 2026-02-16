import chalk from "chalk";
import handle from "./handle.js";

async function createPassword() {
  // Limpa o log anterior para focar na geração da senha
  console.log(chalk.magenta("\n🔑 Iniciando o protocolo de geração de senha segura..."));
  
  // O handle já faz o cálculo e imprime a senha formatada
  const password = await handle();

  // Opcional: Feedback final de encerramento do serviço
  console.log(chalk.dim("O sistema retornará ao menu principal em breve.\n"));
}

export default createPassword;