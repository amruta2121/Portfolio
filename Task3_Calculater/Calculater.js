/*let currentInput = "";
let currentOperation = null;
let firstOperand = null;

function appendNumber(number) {
    if (currentInput === "0") currentInput = "0";
    currentInput += number;
    updateDisplay();
}

function setOperation(operation) {
    if (currentInput === "") return;
    if (firstOperand === null) {
        firstOperand = parseFloat(currentInput);
    } else {
        calculateResult();
    }
    currentOperation = operation;
    currentInput = "";
}

function calculateResult() {
    let result;
    const secondOperand = parseFloat(currentInput);
    if (isNaN(firstOperand) || isNaN(secondOperand)) return;

    switch (currentOperation) {
        case '+':
            result = firstOperand + secondOperand;
            break;
        case '-':
            result = firstOperand - secondOperand;
            break;
        default:
            return;
    }

    currentInput = result.toString();
    currentOperation = null;
    firstOperand = null;
    updateDisplay();
}

function updateDisplay() {
    const display = document.getElementById('display');
    display.value = currentInput || "0";
}*/


// Get display element
const display = document.getElementById("display");

let currentInput = ""; // stores numbers/operators user enters
let resultDisplayed = false; // check if result is already shown

// Append number or operator
function appendNumber(num) {
    if (resultDisplayed) {
        currentInput = ""; // clear old result
        resultDisplayed = false;
    }
    currentInput += num;
    display.value = currentInput;
}

// Append operators like + - * /
function setOperation(op) {
    if (currentInput === "") return; // prevent operator first
    const lastChar = currentInput.slice(-1);
    if ("+-*/%".includes(lastChar)) {
        // Replace last operator with new one
        currentInput = currentInput.slice(0, -1) + op;
    } else {
        currentInput += op;
    }
    display.value = currentInput;
}

// Clear everything
function clearDisplay() {
    currentInput = "";
    display.value = "";
}

// Delete last character
function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
}

// Evaluate the expression
function calculateResult() {
    try {
        const result = eval(currentInput); // ⚠️ using eval (simple way)
        display.value = result;
        currentInput = result.toString();
        resultDisplayed = true;
    } catch (e) {
        display.value = "Error";
        currentInput = "";
    }
}