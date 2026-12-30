const display = document.querySelector("#display");

let firstNumber = null;
let operator = null;
let waiting = false;
let resultShown = false;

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
    return b === 0 ? null : a / b;
}

function operate(op, a, b) {
    if (op === "+") return add(a, b);
    if (op === "-") return subtract(a, b);
    if (op === "*") return multiply(a, b);
    if (op === "/") return divide(a, b);
}

function show(value) {
    display.textContent = value;
}

function format(value) {
    return String(Number(value.toFixed(10)));
}

function inputNumber(num) {
    if (display.textContent.includes("Cannot")) clear();

    if (waiting || resultShown) {
        show(num);
        waiting = false;
        resultShown = false;
    } else {
        show(display.textContent === "0" ? num :
             display.textContent + num);
    }
}

function chooseOperator(op) {
    if (display.textContent.includes("Cannot")) return;

    if (operator && !waiting) {
        calculate();
    }

    firstNumber = Number(display.textContent);
    operator = op;
    waiting = true;
    resultShown = false;
}

function calculate() {
    if (firstNumber === null || !operator || waiting) return;

    let secondNumber = Number(display.textContent);
    let result = operate(operator, firstNumber, secondNumber);

    if (result === null) {
        show("Cannot divide by 0!");
        firstNumber = null;
        operator = null;
        waiting = false;
        resultShown = true;
        return;
    }

    show(format(result));
    firstNumber = null;
    operator = null;
    waiting = false;
    resultShown = true;
}

function clear() {
    show("0");
    firstNumber = null;
    operator = null;
    waiting = false;
    resultShown = false;
}

function decimal() {
    if (resultShown || waiting) {
        show("0.");
        waiting = false;
        resultShown = false;
    } else if (!display.textContent.includes(".")) {
        show(display.textContent + ".");
    }
}

function backspace() {
    if (waiting || resultShown ||
        display.textContent.includes("Cannot")) {
        clear();
    } else {
        show(display.textContent.length > 1
            ? display.textContent.slice(0, -1) : "0");
    }
}

document.querySelectorAll("[data-number]").forEach(button => {
    button.addEventListener("click", () =>
        inputNumber(button.dataset.number));
});

document.querySelectorAll("[data-operator]").forEach(button => {
    button.addEventListener("click", () =>
        chooseOperator(button.dataset.operator));
});

document.querySelector('[data-action="equals"]')
    .addEventListener("click", calculate);

document.querySelector('[data-action="clear"]')
    .addEventListener("click", clear);

document.querySelector('[data-action="decimal"]')
    .addEventListener("click", decimal);

document.querySelector('[data-action="backspace"]')
    .addEventListener("click", backspace);

document.addEventListener("keydown", e => {
    if (e.key >= "0" && e.key <= "9") inputNumber(e.key);
    else if (["+", "-", "*", "/"].includes(e.key)) chooseOperator(e.key);
    else if (e.key === "Enter" || e.key === "=") calculate();
    else if (e.key === "Escape") clear();
    else if (e.key === "Backspace") backspace();
    else if (e.key === ".") decimal();
});