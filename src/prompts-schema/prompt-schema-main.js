import chalk from "chalk";

const promptSchemaMain = [
  {
    name: "select",
    description: chalk.yellow.bold(
      "Escolha a ferramenta [1 - QRCODE] ou [2 - PASSWORD]"
    ),
    pattern: /^[1-2]+$/,
    message: chalk.red.italic("Escolha inválida! Digite apenas 1 ou 2"),
    required: true,
  },
];

export default promptSchemaMain;