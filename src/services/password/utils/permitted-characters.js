// src/services/password/utils/permitted-characters.js
async function permittedCharacters() {
  let permitted = "";

  if (process.env.UPPERCASE_CHARS === "true") permitted += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (process.env.LOWERCASE_CHARS === "true") permitted += "abcdefghijklmnopqrstuvwxyz";
  if (process.env.NUMBER_CHARS === "true") permitted += "0123456789";
  if (process.env.SPECIAL_CHARS === "true") permitted += "!@#$%^&*()_+~";

  return permitted.split(""); // Retorna um array de caracteres
}

export default permittedCharacters;