const screenMain = document.querySelector(".screenMain");
const screenTop = document.querySelector(".screenTop");

const buttons = document.querySelectorAll("button");
const backspace = document.querySelector("body");

let operatorPicked = false;
let firstNumber;
let secondNumber;
let operator;

buttons.forEach((button) => {
  button.addEventListener("click", (event) => {
    let target = event.target;

    if (target === document.querySelector("#divide")) {
      target = divide;
    }

    if (target.id in numbers) {
      let digit = target.id;

      onDigitClick(numbers[digit]);
    } else if (target.id in operators) {
      let op = target.id;

      onOperatorClick(operators[op]);
    }

    switch (target.id) {
      case "clear":
        clearButton();
        break;
      case "backspace":
        backspaceButton();
        break;
      case "equals":
        equalsButton();
        break;
      case "decimal":
        decimalButton();
        break;
    }
  });
});

backspace.addEventListener("keydown", (event) => {
  console.log(event);
  if (Number(event.key)) {
    console.log("Digit detected: " + event.key);
    onDigitClick(event.key);
  }

  if (event.key === "+" || event.key === "-" || event.key === "*" || event.key === "/"){
    onOperatorClick(event.key);
  }

  switch (event.key) {
    case "Backspace":
      backspaceButton();
      break;
    case "=":
      equalsButton();
      break;
    case ".":
      decimalButton();
      break;
    case "Enter":
      equalsButton();
  }
});

function operate(op, num, num2) {
  switch (op) {
    case "+":
      return num + num2;
    case "-":
      return num - num2;
    case "*":
      return num * num2;
    case "/":
      return num / num2;
  }
}

function checkIfZero() {
  if (screenMain.textContent == 0 && !includesDecimal(screenMain.textContent)) {
    return true;
  }
  return false;
}

function includesDecimal(string) {
  const split = string.split("");

  return split.includes(".");
}

function operatorPickedFunc() {
  if (screenMain.textContent != "") {
    if (!operatorPicked) {
      firstNumber = Number(screenMain.textContent);
    } else {
      secondNumber = Number(screenMain.textContent);
    }
  }
}

function clearButton() {
  screenMain.textContent = "0";
  screenTop.textContent = "";
  firstNumber = 0;
  secondNumber = 0;
  operatorPicked = false;
  operator = "";
}

function backspaceButton() {
  const screenMainLength = screenMain.textContent.length;

  if (screenMainLength > 1) {
    screenMain.textContent = screenMain.textContent.substring(
      screenMainLength - 1,
      0,
    );
  } else if (+screenMain.textContent > 0) {
    screenMain.textContent = 0;
  }
}

function onDigitClick(digit) {
  if (!checkIfZero()) {
    screenMain.textContent += digit;
  } else {
    screenMain.textContent = digit;
  }
  operatorPickedFunc();
}

function onOperatorClick(op) {
  if (!includesDecimal(screenMain.textContent)) {
    screenTop.textContent = screenMain.textContent + " " + op;
  } else {
    screenTop.textContent = `${+screenMain.textContent + 0.0} ${op}`;
  }

  screenMain.textContent = "";
  operator = op;
  operatorPicked = true;
}

function equalsButton() {
  switch (operator) {
    case "+":
      screenTop.textContent = screenTop.textContent + " " + secondNumber + " =";
      screenMain.textContent = firstNumber + secondNumber;
      break;
    case "-":
      screenTop.textContent = screenTop.textContent + " " + secondNumber + " =";
      screenMain.textContent = firstNumber - secondNumber;
      break;
    case "*":
      screenTop.textContent = screenTop.textContent + " " + secondNumber + " =";
      screenMain.textContent = firstNumber * secondNumber;
      break;
    case "/":
      screenTop.textContent = screenTop.textContent + " " + secondNumber + " =";
      screenMain.textContent = firstNumber / secondNumber;
      break;
  }

  operatorPicked = false;
  firstNumber = +screenMain.textContent;
}

function decimalButton() {
  const split = screenMain.textContent.split("");

  if (!split.includes(".")) {
    screenMain.textContent += ".";
  }
}

const numbers = {
  zero: 0,
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
};

const operators = {
  divide: "/",
  multiply: "*",
  minus: "-",
  add: "+",
};
