const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const shiftValue = document.getElementById("shiftValue");
const copyButton = document.getElementById("copyButton");
const resetButton = document.getElementById("resetButton");
const modeRadios = document.querySelectorAll('input[name="mode"]');

const alphabets = {
  latin: "abcdefghijklmnopqrstuvwxyz",
};

function getSelectedMode() {
  return document.querySelector('input[name="mode"]:checked').value;
}

function normalizeValue(value) {
  const number = Number(value);
  return Number.isNaN(number) ? 0 : number;
}

function transformText(text, shift, mode) {
  const alphabet = alphabets.latin;
  const maxIndex = alphabet.length;
  const direction = mode === "decode" ? -1 : 1;
  const offset = ((shift % maxIndex) + maxIndex) % maxIndex;

  return text
    .split("")
    .map((char) => {
      const lower = char.toLowerCase();
      const idx = alphabet.indexOf(lower);
      if (idx === -1) {
        return char;
      }
      const newIndex = (idx + direction * offset + maxIndex) % maxIndex;
      const transformed = alphabet[newIndex];
      return char === lower ? transformed : transformed.toUpperCase();
    })
    .join("");
}

function updateResult() {
  const text = inputText.value;
  const shift = normalizeValue(shiftValue.value);
  const mode = getSelectedMode();
  outputText.textContent =
    transformText(text, shift, mode) ||
    "Digite um texto para ver o resultado aqui.";
}

function copyResult() {
  const result = outputText.textContent;
  if (!result) return;
  navigator.clipboard
    .writeText(result)
    .then(() => {
      copyButton.textContent = "Copiado";
      setTimeout(() => {
        copyButton.textContent = "Copiar";
      }, 1200);
    })
    .catch(() => {
      copyButton.textContent = "Erro";
      setTimeout(() => {
        copyButton.textContent = "Copiar";
      }, 1200);
    });
}

function resetForm() {
  inputText.value = "";
  shiftValue.value = "2";
  modeRadios[0].checked = true;
  updateResult();
}

inputText.addEventListener("input", updateResult);
shiftValue.addEventListener("input", updateResult);
modeRadios.forEach((radio) => radio.addEventListener("change", updateResult));
copyButton.addEventListener("click", copyResult);
resetButton.addEventListener("click", resetForm);

updateResult();
