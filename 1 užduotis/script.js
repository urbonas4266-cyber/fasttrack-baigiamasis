const lengthInput = document.getElementById("length");
const uppercaseCheckbox = document.getElementById("uppercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");
const generateBtn = document.getElementById("generate");
const copyBtn = document.getElementById("copy");
const passwordInput = document.getElementById("password");

const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+[]{};:,.<>/?`~-=|";

function getRandomChar(chars) {
  const index = Math.floor(Math.random() * chars.length);
  return chars[index];
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function generatePassword() {
  let length = parseInt(lengthInput.value, 10);

  if (isNaN(length) || length < 4) length = 4;
  if (length > 64) length = 64;
  lengthInput.value = length;

  let availableChars = LOWERCASE;
  const passwordChars = [];

  if (uppercaseCheckbox.checked) {
    availableChars += UPPERCASE;

    passwordChars.push(getRandomChar(UPPERCASE));
  }

  if (numbersCheckbox.checked) {
    availableChars += NUMBERS;
    passwordChars.push(getRandomChar(NUMBERS));
  }

  if (symbolsCheckbox.checked) {
    availableChars += SYMBOLS;
    passwordChars.push(getRandomChar(SYMBOLS));
  }

  while (passwordChars.length < length) {
    passwordChars.push(getRandomChar(availableChars));
  }

  shuffleArray(passwordChars);

  const password = passwordChars.join("");
  passwordInput.value = password;
}

async function copyPassword() {
  const value = passwordInput.value.trim();
  if (!value) return;

  try {
    await navigator.clipboard.writeText(value);

    const originalText = copyBtn.textContent;
    copyBtn.textContent = "Copied!";
    setTimeout(() => {
      copyBtn.textContent = originalText;
    }, 1000);
  } catch (err) {
    passwordInput.select();
  }
}

generateBtn.addEventListener("click", generatePassword);
copyBtn.addEventListener("click", copyPassword);

generatePassword();
