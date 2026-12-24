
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

// Calls the correct mathematical function based on the selected operator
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
        if (num2 === 0) {
            result = "Error 0 can't divide"
        } else {
            result = divide(num1, num2)
        }
    }
    else {
        result = "Out of bounds"
    }
    return result
}

// Select calculator elements from the DOM
const display = document.querySelector("#display")
const number = document.querySelectorAll(".number")
const operators = document.querySelectorAll(".operator")
const equals = document.querySelector(".equals")
const decimal = document.querySelector(".decimal")
const clear = document.querySelector(".clear")
const backspace = document.querySelector(".backspace")
// Store the values needed for calculations
let firstNumber = null
let operator = null
let secondNumber = null
let result
let calculationFinished = false

// Update the display when a number button is clicked
number.forEach(function (numberBtn) {
    numberBtn.addEventListener("click", function () {

        // Start a fresh calculation after a result is displayed
        if (calculationFinished === true) {
            display.textContent = numberBtn.textContent
            calculationFinished = false

            // Clear the previous calculation's stored values
            firstNumber = null
            operator = null
            secondNumber = null
        }
        else if (display.textContent === "0") {
            display.textContent = numberBtn.textContent
        }
        else {
            display.textContent += numberBtn.textContent
        }

        // Extract the second number from the display after the operator
        if (operator !== null) {
            secondNumber = Number(display.textContent.slice((display.textContent.indexOf(operator) + 1)))
        }
    })
});

// Store the first number and selected operator
operators.forEach(function (operatorBtn) {
    operatorBtn.addEventListener("click", function () {

        // Continue calculating using the previous result
        if (calculationFinished === true) {
            firstNumber = result
            secondNumber = null
            operator = operatorBtn.textContent
            calculationFinished = false

            // Display the result followed by the new operator
            display.textContent = firstNumber + operator
        }

        // Replace the previous operator if another operator is clicked consecutively
        else if (display.textContent.endsWith(operator)) {
            display.textContent = display.textContent.slice(0, -1)
            operator = operatorBtn.textContent
            display.textContent += operator
        }

        // Calculate the previous operation when a second number exists
        else if (secondNumber !== null) {
            result = operate(operator, firstNumber, secondNumber)

            // Use the previous result as the first number of the next calculation
            firstNumber = result
            secondNumber = null
            operator = operatorBtn.textContent

            // Update the display with the result and new operator
            display.textContent = firstNumber + operator
        }
        else {
            // Store the first number and selected operator
            firstNumber = Number(display.textContent)
            operator = operatorBtn.textContent
            display.textContent += operator
        }
    })
});


//decimal event listener
decimal.addEventListener("click", function () {
    if (operator === null) {
        //fisrt number
        if (!display.textContent.includes(".")) {
            display.textContent += "."
        }

    } else {
        //second number
        if (!(display.textContent.slice(display.textContent.indexOf(operator) + 1)).includes(".")) {
            display.textContent += "."
        }

    }
});

//clear event
clear.addEventListener("click", function () {
    firstNumber = null
    operator = null
    secondNumber = null
    result = null
    display.textContent = "0"
    calculationFinished = false
})

//backspace event
backspace.addEventListener("click", function () {

    if (operator === null) {
        display.textContent = (display.textContent).slice(0, -1)
        firstNumber = Number(display.textContent)
    } else {
        display.textContent = (display.textContent).slice(0, -1)
        secondNumber = Number(display.textContent.slice((display.textContent.indexOf(operator) + 1)))

    }
})

// Calculate and display the result when equals is clicked
equals.addEventListener("click", function () {

    // Only calculate when a second number has been entered
    if (secondNumber !== null) {
        result = operate(operator, firstNumber, secondNumber)
        if (typeof result === "number") {
            result = Number(result.toFixed(2))
        }
        calculationFinished = true
        display.textContent = result
        return display.textContent
    }
})

document.addEventListener("keydown", function (event) {
    handleKeyboardInput(event)
})

function handleKeyboardInput(event) {
    //number keypress
    number.forEach(function (numberBtn) {
        if (numberBtn.textContent === event.key) {
            numberBtn.click()
        }
    })

    //operators keypress
    operators.forEach(function (operatorBtn) {
        if ((event.key === "+" || event.key === "-") && operatorBtn.textContent === event.key) {
            operatorBtn.click()
        }
        else if (event.key === "*" && operatorBtn.textContent === "×") {
            operatorBtn.click()
        }
        else if (event.key === "/" && operatorBtn.textContent === "÷") {
            operatorBtn.click()
        }
    })

    //equals keypress
    if (event.key === "=" || event.key === "Enter") {
        equals.click()
    }
    //backspace keypress
    if (event.key === "Backspace") {
        backspace.click()
    }

    //clear keypress
    if (event.key === "Escape") {
        clear.click()
    }

    //decimal keypress
    if (event.key === ".") {
        decimal.click()
    }
}