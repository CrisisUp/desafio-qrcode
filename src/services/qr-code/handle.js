import qrTerminal from "qrcode-terminal";
import qrcode from "qrcode";
import chalk from "chalk";
import path from "path";
import fs from "fs";
import prompt from "prompt";

async function handle(err, result) {
  if (err) {
    console.log(chalk.red.bold("\n❌ Erro ao processar o input."));
    return;
  }

  console.log(chalk.blue("\n🛰️  Iniciando verificação de integridade do link..."));

  let isLinkWorking = true;
  try {
    const response = await fetch(result.link, { method: 'HEAD' });
    if (!response.ok) isLinkWorking = false;
  } catch (error) {
    isLinkWorking = false;
  }

  // --- LÓGICA DE DECISÃO EM CASO DE FALHA ---
  if (!isLinkWorking) {
    console.log(chalk.red.bold("\n⚠️  ALERTA DE REDE: O link parece estar offline ou é inválido."));
    
    const confirmSchema = {
      properties: {
        proceed: {
          description: chalk.yellow("Deseja gerar o QR Code mesmo assim? (y/n)"),
          pattern: /^[yn]+$/,
          message: "Responda apenas com 'y' (sim) ou 'n' (não)",
          required: true
        }
      }
    };

    const { proceed } = await prompt.get(confirmSchema);

    if (proceed.toLowerCase() !== 'y') {
      console.log(chalk.red("\n🚫 Operação cancelada pelo usuário. Corrija o link e tente novamente.\n"));
      return;
    }
    console.log(chalk.yellow("\n⚠️  Prosseguindo por decisão do operador..."));
  }

  // --- FLUXO DE GERAÇÃO (SÓ CHEGA AQUI SE TUDO ESTIVER OK OU SE O USUÁRIO FORÇAR) ---
  const isSmall = result.type == 2;
  const outputDir = path.join(process.cwd(), "output");

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
  }

  console.log(chalk.cyan.bold("\n--- 🛠️  GERANDO QR CODE ---"));
  qrTerminal.generate(result.link, { small: isSmall }, (code) => {
    console.log(code);
  });

  try {
    const fileName = `qrcode_${Date.now()}.png`;
    const filePath = path.join(outputDir, fileName);

    await qrcode.toFile(filePath, result.link);

    console.log(chalk.green.bold(`\n✅ QR CODE GERADO!`));
    console.log(chalk.white(`📍 Arquivo: `) + chalk.underline(filePath) + "\n");
  } catch (fileError) {
    console.log(chalk.red.bold("\n❌ Erro ao salvar o arquivo PNG."));
  }
}

export default handle;