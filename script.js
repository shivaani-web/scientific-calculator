const display = document.getElementById("display");
const historyList = document.getElementById("historyList");
const themeToggle = document.getElementById("themeToggle");

let memory = 0;

/* ---------------------------
   Display Functions
---------------------------- */

function appendValue(value) {
    display.value += value;
}

function appendFunction(func) {
    display.value += func;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

/* ---------------------------
   Scientific Functions
---------------------------- */

function preprocessExpression(expr) {

    expr = expr.replace(/sin\((.*?)\)/g, (_, n) =>
        Math.sin(Number(eval(n)) * Math.PI / 180)
    );

    expr = expr.replace(/cos\((.*?)\)/g, (_, n) =>
        Math.cos(Number(eval(n)) * Math.PI / 180)
    );

    expr = expr.replace(/tan\((.*?)\)/g, (_, n) =>
        Math.tan(Number(eval(n)) * Math.PI / 180)
    );

    expr = expr.replace(/log\((.*?)\)/g, (_, n) =>
        Math.log10(Number(eval(n)))
    );

    expr = expr.replace(/ln\((.*?)\)/g, (_, n) =>
        Math.log(Number(eval(n)))
    );

    expr = expr.replace(/sqrt\((.*?)\)/g, (_, n) =>
        Math.sqrt(Number(eval(n)))
    );

    return expr;
}

function squareValue() {
    try {

        if (display.value === "") return;

        const value = calculateExpression(display.value);
        display.value = value * value;

    } catch {
        display.value = "Error";
    }
}

function calculateExpression(expression) {

    expression = preprocessExpression(expression);

    return eval(expression);
}

/* ---------------------------
   Main Calculate
---------------------------- */

function calculate() {

    try {

        let expression = display.value;

        if (expression.trim() === "") return;

        expression = expression.replace(/%/g, "/100");

        const result = calculateExpression(expression);

        addToHistory(display.value, result);

        display.value = result;

    } catch {

        display.value = "Error";

    }
}

/* ---------------------------
   History
---------------------------- */

function addToHistory(expression, result) {

    const item = document.createElement("li");

    item.textContent = `${expression} = ${result}`;

    historyList.prepend(item);

}

function clearHistory() {

    historyList.innerHTML = "";

}

/* ---------------------------
   Memory Functions
---------------------------- */

function memoryAdd() {

    const value = Number(display.value);

    if (!isNaN(value)) {

        memory += value;

    }

}

function memorySubtract() {

    const value = Number(display.value);

    if (!isNaN(value)) {

        memory -= value;

    }

}

function memoryRecall() {

    display.value = memory;

}

function memoryClear() {

    memory = 0;

}

/* ---------------------------
   Theme Toggle
---------------------------- */

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeToggle.textContent = "☀️";

    } else {

        themeToggle.textContent = "🌙";

    }

});

/* ---------------------------
   Keyboard Support
---------------------------- */

document.addEventListener("keydown", (event) => {

    const key = event.key;

    if (
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "." ||
        key === "(" ||
        key === ")"
    ) {
        display.value += key;
    }

    else if (key === "Enter") {
        calculate();
    }

    else if (key === "Backspace") {
        deleteLast();
    }

    else if (key === "Escape") {
        clearDisplay();
    }

});

/* ---------------------------
   Prevent Error Display Lock
---------------------------- */

display.addEventListener("click", () => {

    if (display.value === "Error") {

        display.value = "";

    }

});