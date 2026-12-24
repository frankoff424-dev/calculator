// Basic mathematical operations
function add(num1, num2) {
    return num1 + num2
}

function subtract(num1, num2) {
    return num1 - num2
}

function multiply(num1, num2) {
    return num1 * num2
}

function divide(num1, num2) {
    return num1 / num2
}

// Calls the correct mathematical function based on the operator
function operate(operator, num1, num2) {
    let result
    if (operator === "+") {
        result = add(num1, num2)
    }
    else if (operator === "-") {
        result = subtract(num1, num2)
    }
    else if (operator === "×") {
        result = multiply(num1, num2)
    }
    else if (operator === "÷") {
        result = divide(num1, num2)
    }
    else {
        result = "Out of bounds"
    }
    return result
}

// Select calculator elements
const display = document.querySelector("#display")
const number = document.querySelectorAll(".number")
const operators = document.querySelectorAll(".operator")
const equals = document.querySelector(".equals")

// Store the values needed for calculations
let firstNumber = null
let operator = null
let secondNumber = null
let result

// Update the display when a number button is clicked
number.forEach(function (numberBtn) {
    numberBtn.addEventListener("click", function () {
        if (display.textContent === "0") {
            display.textContent = numberBtn.textContent
        }
        else {
            display.textContent += numberBtn.textContent
        }

        // Extract the second number after the selected operator
        if (operator !== null) {
            secondNumber = Number(display.textContent.slice((display.textContent.indexOf(operator) + 1)))
        }

    })
});

// Store the first number and selected operator
operators.forEach(function (operatorBtn) {
    operatorBtn.addEventListener("click", function () {
        firstNumber = Number(display.textContent)
        operator = operatorBtn.textContent
        display.textContent += operator
    })
});

// Calculate and display the result when equals is clicked
equals.addEventListener("click", function () {
    result = operate(operator, firstNumber, secondNumber)
    display.textContent = result
    return display.textContent
})