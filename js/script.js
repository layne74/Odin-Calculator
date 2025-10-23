

let firstNum = "";
let operand = null;
let secondNum = "";
let calculationString = "";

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
    clearHistory();
    
    firstNum = "";
    operand = null;
    secondNum = "";
    calculationString = "";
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
    params ? document.querySelector("#result").innerText = params : document.querySelector("#result").innerText = "0";
    document.querySelector("#equation").innerText = calculationString;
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
    populateDisplay()
});

// Selector and handler for performing the calculation
document.querySelector("#calculate").addEventListener("click", () => {
    if (!firstNum || !operand || !secondNum) return;

    const total = operate(operand ,Number(firstNum), Number(secondNum));
    // clearAll()
    secondNum = "";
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
    })
})

// Selector and handler for all numbers
document.querySelectorAll(".button").forEach(btn => {
    if (btn.id == "undo" || btn.id == "clear" || btn.id == "calculate") return;

    btn.addEventListener("click", (e) => {
        calculationString += e.target.innerText;
        console.log(calculationString);
        populateDisplay()
        addHistoryItem(firstNum, operand, secondNum, calculationString);
        // console.log(JSON.stringify(historyQueue));
    })
})

document.querySelector("#undo").addEventListener("click", () => {
    const lastItem = popHistoryItem();
    if (!lastItem) return;
    firstNum = lastItem.firstNum;
    operand = lastItem.operand;
    secondNum = lastItem.secondNum;
    calculationString = lastItem.calculationString;
    populateDisplay(lastItem.result);
    console.log(JSON.stringify(historyQueue));
})

// TODO:
// add inversion
// add percentage
// add backtracking/undo