const display = document.getElementById("display");
const buttons = document.querySelector(".buttons");

let currentNumber = "0";
let previousNumber = null;
let currentOperator = null;
let shouldReset = false;

function updateDisplay() {
  display.textContent = currentNumber;
}

function clearAll() {
  currentNumber = "0";
  previousNumber = null;
  currentOperator = null;
  shouldReset = false;
  updateDisplay();
}

function deleteLast() {
  if (currentNumber === "Error") {
    clearAll();
    return;
  }

  if (shouldReset) return;

  if (
    currentNumber.length <= 1 ||
    (currentNumber.length === 2 && currentNumber[0] === "-")
  ) {
    currentNumber = "0";
  } else {
    currentNumber = currentNumber.slice(0, -1);
  }

  updateDisplay();
}

function appendNumber(digit) {
  if (currentNumber === "Error" || shouldReset) {
    currentNumber = digit === "." ? "0." : digit;
    shouldReset = false;
    updateDisplay();
    return;
  }

  if (digit === "." && currentNumber.includes(".")) return;

  if (currentNumber === "0" && digit !== ".") {
    currentNumber = digit;
  } else {
    currentNumber = currentNumber + digit;
  }

  updateDisplay();
}

function toggleSign() {
  if (currentNumber === "Error") return;

  if (currentNumber === "0") return;

  if (currentNumber.startsWith("-")) {
    currentNumber = currentNumber.slice(1);
  } else {
    currentNumber = "-" + currentNumber;
  }

  updateDisplay();
}

function chooseOperator(operator) {
  const value = parseFloat(currentNumber);

  if (currentOperator !== null && !shouldReset) {
    calculate();
  } else {
    previousNumber = value;
  }

  currentOperator = operator;
  shouldReset = true;
}

function formatResult(num) {
  if (!isFinite(num)) return "Error";

  const rounded = parseFloat(num.toFixed(10));
  return rounded.toString();
}

function calculate() {
  if (currentOperator === null || previousNumber === null) return;

  const currentValue = parseFloat(currentNumber);
  let result;

  switch (currentOperator) {
    case "+":
      result = previousNumber + currentValue;
      break;
    case "−":
      result = previousNumber - currentValue;
      break;
    case "×":
      result = previousNumber * currentValue;
      break;
    case "÷":
      if (currentValue === 0) {
        currentNumber = "Error";
        previousNumber = null;
        currentOperator = null;
        shouldReset = true;
        updateDisplay();
        return;
      }
      result = previousNumber / currentValue;
      break;
    default:
      return;
  }

  const formatted = formatResult(result);

  currentNumber = formatted;
  previousNumber = result;
  currentOperator = null;
  shouldReset = true;
  updateDisplay();
}

buttons.addEventListener("click", (e) => {
  const target = e.target;
  if (!target.classList.contains("btn")) return;

  const number = target.getAttribute("data-number");
  const operator = target.getAttribute("data-operator");
  const action = target.getAttribute("data-action");

  if (number !== null) {
    appendNumber(number);
  } else if (operator !== null) {
    chooseOperator(operator);
  } else if (action === "clear") {
    clearAll();
  } else if (action === "delete") {
    deleteLast();
  } else if (action === "equals") {
    calculate();
  } else if (action === "toggle-sign") {
    toggleSign();
  }
});

updateDisplay();
