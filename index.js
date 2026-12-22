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

function operate(operator, num1, num2) {
    let result
    if (operator === "+") {
        result = add(num1, num2)
    }
    else if (operator === "-") {
        result = subtract(num1, num2)
    }
    else if (operator === "*") {
        result = multiply(num1, num2)
    }
    else if (operator === "/") {
        result = divide(num1, num2)
    }
    else {
        result = "Out of bounds"
    }
    return result
}

const display = document.querySelector("#display")
const number = document.querySelectorAll(".number")

//display change when number is pressed
number.forEach(function (numberBtn) {
    numberBtn.addEventListener("click",function () {
        display.textContent = numberBtn.textContent
    })
});