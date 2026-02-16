# 📱 E-Commerce Utils - QR Code & Password Generator

Este projeto é um kit de utilidades focado em operações de e-commerce, permitindo a geração rápida de QR Codes para links de produtos e senhas seguras para gestão de contas, tudo via terminal Node.js.

## 🛠️ Arquitetura e Tecnologias

- **Node.js v25.6.1** (Desenvolvido em ambiente Mac mini M4).
- **Chalk**: Interface visual colorida e intuitiva.
- **Prompt**: Validação rigorosa de dados via schemas.
- **QR Code Terminal**: Geração de códigos escaneáveis diretamente no console.

## 🔐 Configuração das Variáveis de Ambiente (.env)

O sistema utiliza um arquivo `.env` para gerenciar as regras de segurança das senhas. **Crie um arquivo chamado `.env` na raiz do projeto** e configure-o conforme abaixo:

```env
PASSWORD_LENGTH=12 # Tamanho da senha gerada
UPPERCASE_CHARS=true # Definição do conjunto de caracteres (true/false)
LOWERCASE_CHARS=true
NUMBER_CHARS=true
SPECIAL_CHARS=true
```

- **Nota de Segurança:** O arquivo .env é carregado nativamente pelo Node.js através da flag --env-file configurada no package.json.

## 🚀 Como Utilizar

Instalação das Dependências:

```bash
npm install
```

Iniciando a Ferramenta:

```bash
npm start
```

## Funcionalidades

- **Opção 1 (QR Code):** Digite um link válido (https://...). O sistema validará a URL via Regex e gerará o código.

- **Opção 2 (Password):** O sistema lerá suas configurações do .env e gerará uma senha aleatória de alta entropia.

## 🚀 Comandos Disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npm install` | Instala todas as dependências (Chalk, Prompt, QRCode). |
| `npm start` | Inicia o menu interativo do sistema. |
| `npm run dev` | Inicia o sistema com hot-reload (Node --watch). |
| `npm run clean` | [Novo] Remove todos os QR Codes da pasta /output. |

## ✒️ Autor

Cristiano
