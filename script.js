const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

let current = "0";
let previous = null;
let operator = null;
let newNumber = false;

function updateDisplay() {
    display.textContent = current;

    if (current.length > 12) {
        display.style.fontSize = "20px";
    } else {
        display.style.fontSize = "";
    }
}

function calculate() {
    if (previous === null || operator === null || newNumber) {
        return;
    }

    let a = Number(previous);
    let b = Number(current);
    let result;

    switch (operator) {
        case "+":
            result = a + b;
            break;

        case "-":
            result = a - b;
            break;

        case "*":
            result = a * b;
            break;

        case "/":
            result = b === 0 ? NaN : a / b;
            break;
    }

    if (Number.isFinite(result)) {
        current = String(Number(result.toPrecision(12)));
    } else {
        current = "Error";
    }

    previous = null;
    operator = null;
    newNumber = true;
}

function handleKey(key) {

    if (key === "Escape") {
        current = "0";
        previous = null;
        operator = null;
        newNumber = false;
    }

    else if (key === "Backspace") {
        if (!newNumber || operator === null) {
            if (current === "Error") {
                current = "0";
            } else {
                current = current.slice(0, -1);

                if (current === "" || current === "-") {
                    current = "0";
                }
            }

            newNumber = false;
        }
    }

    else if (/^[0-9]$/.test(key)) {
        if (newNumber || current === "0" || current === "Error") {
            current = key;
            newNumber = false;
        } else if (current.length < 15) {
            current += key;
        }
    }

    else if (key === ".") {
        if (newNumber || current === "Error") {
            current = "0.";
            newNumber = false;
        } else if (!current.includes(".") && current.length < 15) {
            current += ".";
        }
    }

    else if (key === "%") {
        if (current !== "Error" && !(operator !== null && newNumber)) {
            current = String(Number(current) / 100);
        }
    }

    else if (["+", "-", "*", "/"].includes(key)) {
        if (current === "Error") {
            return;
        }

        if (operator !== null && !newNumber) {
            calculate();
        }

        if (current === "Error") {
            updateDisplay();
            return;
        }

        previous = current;
        operator = key;
        newNumber = true;
    }

    else if (key === "=" || key === "Enter") {
        calculate();
    }

    updateDisplay();
}

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        handleKey(button.dataset.key);
    });
});

document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (/^[0-9]$/.test(key) ||
        ["+", "-", "*", "/", ".", "%", "=",
         "Enter", "Escape", "Backspace"].includes(key)) {

        event.preventDefault();
        handleKey(key);
    }
});