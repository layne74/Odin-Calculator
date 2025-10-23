let firstNum = "";
let operand = null;
let secondNum = "";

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
    if (a == 0 || b == 0) return "Bruh";
    return a / b;
}

function clearAll() {
    firstNum = "";
    operand = null;
    secondNum = "";
}

function operate(operator, a, b) {
    switch (operator) {
        case "+":
            return add(a, b)
        case "-":
            return subtract(a, b)
        case "*":
            return multiply(a, b)
        case "/":
            return divide(a, b)
        default:
            break;
    }
}

function populateDisplay(params) {
    document.querySelector("#screen").innerText = params;
}

function numberPress(num) {

    // Checks if number already includes a decimal
    function includesDecimal(number) {
        return num == "." && number.includes(".");
    }

    // Checks if number is at max length
    function isOverflow(number) {
        return number.length >= 9;
    }

    // If this is the first number
    if (!operand) {
        // If decimal already included, return
        if (includesDecimal(firstNum)) return;
        // If first number is less than 9 digits, append number
        isOverflow(firstNum) ? null : firstNum += num;
        populateDisplay(firstNum)
    }

    // if there is a first number and operand is set
    if (operand != "eq" && operand && firstNum) {
        // If decimal already included, return
        if (includesDecimal(secondNum)) return;
        // If second number is less than 9 digits, append number
        isOverflow(secondNum) ? null : secondNum += num;
        populateDisplay(secondNum)
    }
}

// Selector and handler for all numbers
document.querySelectorAll(".number").forEach(btn => {
    btn.addEventListener("click", (e) => {
        numberPress(e.target.innerText)
    })
})

// Selector and handler for clearing/resetting
document.querySelector("#clear").addEventListener("click", () => {
    clearAll();
    populateDisplay("")
});

// Selector and handler for performing the calculation
document.querySelector("#calculate").addEventListener("click", () => {
    if (!firstNum || !operand || !secondNum) return;

    const total = operate(operand ,Number(firstNum), Number(secondNum));
    clearAll()
    // Set operand to a flag value to indicate calculation done
    operand = "eq"
    firstNum = total.toString();
    populateDisplay(total)
})

// Selector and handler for operations
document.querySelectorAll(".operator").forEach(btn => {
    btn.addEventListener("click", (e) => {
        if (!firstNum) return;
        operand = e.target.getAttribute("data-symbol");
        console.log("FirstNum", firstNum)
        console.log("Operand", operand)
        console.log("SecondNum", secondNum)
    })
})

// TODO:
// add inversion
// add percentage
// add backtracking/undo