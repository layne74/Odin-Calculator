
let historyQueue = [];

function HistoryItem(firstNum, operand, secondNum, result, calculationString) {
    this.firstNum = firstNum;
    this.operand = operand;
    this.secondNum = secondNum;
    this.result = result;
    this.calculationString = calculationString;
}

function addHistoryItem(firstNum, operand, secondNum, str) {
    const item = new HistoryItem(firstNum, operand, secondNum, !operand || operand !== "eq" ? "" : firstNum, str);
    historyQueue.push(item);

    // Limit history to last 10 items
    if (historyQueue.length > 10) {
        historyQueue.shift();
    }
}

function popHistoryItem() {
    historyQueue.pop();
    if (historyQueue.length === 0) return null;
    return historyQueue[historyQueue.length - 1];
}

function getHistory() {
    return historyQueue;
}

function clearHistory() {
    historyQueue = [];
    console.log("History cleared");
}


