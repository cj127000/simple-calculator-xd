let displayValue = '0';
let previousValue = '';
let operator = null;
let shouldResetDisplay = false;

const display = document.getElementById('display');

function appendNumber(num) {
    if (num === '.' && displayValue.includes('.')) {
        return;
    }

    if (shouldResetDisplay) {
        displayValue = num;
        shouldResetDisplay = false;
    } else {
        displayValue = displayValue === '0' ? num : displayValue + num;
    }

    updateDisplay();
}

function appendOperator(op) {
    if (operator !== null && !shouldResetDisplay) {
        calculate();
    }

    previousValue = displayValue;
    operator = op;
    shouldResetDisplay = true;
}

function calculate() {
    if (operator === null || previousValue === '') {
        return;
    }

    const current = parseFloat(displayValue);
    const previous = parseFloat(previousValue);
    let result;

    switch (operator) {
        case '+':
            result = add(previous, current);
            break;
        case '-':
            result = subtract(previous, current);
            break;
        case '*':
            result = multiply(previous, current);
            break;
        case '/':
            result = divide(previous, current);
            break;
        default:
            return;
    }

    displayValue = String(result);
    operator = null;
    previousValue = '';
    shouldResetDisplay = true;
    updateDisplay();
}

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        alert('Cannot divide by zero!');
        return 0;
    }
    return a / b;
}

function clearDisplay() {
    displayValue = '0';
    previousValue = '';
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function updateDisplay() {
    display.textContent = displayValue;
}

window.addEventListener('load', () => {
    updateDisplay();
});