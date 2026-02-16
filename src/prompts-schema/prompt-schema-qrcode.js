import chalk from "chalk";

const promptSchemaQRCode = [
  {
    name: "link",
    description: chalk.yellow.bold("🔗 Digite o link do produto (E-commerce)"),
    // Regex para validar se é uma URL (começando com http ou https)
    pattern: /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/,
    message: chalk.red.italic("Erro: Digite uma URL válida (ex: https://shopee.com.br/produto)"),
    required: true,
  },
  {
    name: "type",
    description: chalk.yellow.bold(
      "📐 Escolha o tamanho do QR Code [1 - NORMAL] ou [2 - TERMINAL (Compacto)]"
    ),
    pattern: /^[1-2]+$/,
    message: chalk.red.italic("Escolha apenas entre 1 e 2"),
    required: true,
  },
];

export default promptSchemaQRCode;