const display = document.getElementById("display");
const expressionLabel = document.getElementById("expression");
const operators = ["×", "÷", "-", "+", "."];
let solved = false;

// ================================ CLEAR DISPLAY ================================
function clearDisplay() {
  display.value = "0";
  expressionLabel.classList.remove("active");
}

// ================================ ERASE ONE ON DISPLAY ================================
function eraseDisplay() {
  if (display.value.length > 1) {
    display.value = display.value.slice(0, -1);
  } else {
    display.value = "0";
  }
}

// ================================ ADD INPUT TO DISPLAY ================================
function appendOnDisplay(input) {
  // Case: after pressing "=" and result is shown
  if (solved) {
    if (operators.includes(input)) {
      // continue from the result
      solved = false;
    } else {
      // start fresh if user presses a number
      display.value = "";
      expressionLabel.classList.remove("active");
      solved = false;
    }
  }

  // if display is 0 or error
  if (display.value == "0" || display.value == "Syntax Error") {
    if (operators.includes(input) && input !== "-" && input !== ".") {
      return;
    } else if (input == ".") {
      display.value += input;
    } else {
      display.value = "";
    }
    expressionLabel.classList.remove("active");
  }

  // prevent double operators
  if (
    operators.includes(input) &&
    operators.includes(display.value.slice(-1))
  ) {
    return;
  }

  display.value += input;
}

function percent() {
  let expr = display.value;

  try {
    // If expression is just a number
    if (!/[+\-×÷]/.test(expr)) {
      display.value = parseFloat(expr) / 100;
      return;
    }

    // Split expression into left side (before operator) and right side (last number)
    let match = expr.match(/(.*[+\-×÷])(\d+(\.\d+)?)$/);

    if (match) {
      let before = match[1]; // everything including the operator
      let number = parseFloat(match[2]);

      // turn last number into percent
      let percented = number / 100;

      display.value = before + percented;
    } else {
      // no valid number after operator → show error or ignore
      display.value = "Syntax Error";
    }
  } catch (e) {
    display.value = "Syntax Error";
  }
}

// ================================ EQUALS BUTTON ================================
function calculate() {
  let expression = display.value
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/\+/g, "+");

  try {
    expressionLabel.textContent = display.value;
    expressionLabel.classList.add("active");
    display.value = eval(expression);
    solved = true;
  } catch (error) {
    display.value = "Syntax Error";
  }
}
