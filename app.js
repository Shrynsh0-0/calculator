// app.js
//Initialize variables
const input1 = document.querySelector('.input1');
const input2 = document.querySelector('.input2');
const operatorDisplay = document.querySelector('.operator');
const output = document.querySelector('.output');

const addBtn = document.getElementById('add');
const subtractBtn = document.getElementById('subtract');
const multiplyBtn = document.getElementById('multiply');
const divideBtn = document.getElementById('divide');
const clearBtn = document.getElementById('clear');

//** */
function calculate(op) {
    const num1 = parseFloat(input1.value);
    const num2 = parseFloat(input2.value);

    if (isNaN(num1) && isNaN(num2)) {
        output.textContent = 'Enter numbers';
        return;
    } else if (isNaN(num1)) {
        output.textContent = 'Enter first number';
        return;
    } else if (isNaN(num2)) {
        output.textContent = 'Enter second number';
        return;
    }

    operatorDisplay.textContent = op;
    let result;

    switch (op) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                output.textContent = 'Cannot divide by 0';
                return;
            }
            result = num1 / num2;
            break;
    }

    output.textContent = result;
}

addBtn.addEventListener('click', () => {
    operatorDisplay.textContent = '+';
    calculate('+');
});
subtractBtn.addEventListener('click', () => {
    operatorDisplay.textContent = '-';
    calculate('-');
});
multiplyBtn.addEventListener('click', () => {
    operatorDisplay.textContent = '×';
    calculate('*');
});
divideBtn.addEventListener('click', () => {
    operatorDisplay.textContent = '÷';
    calculate('/');
});

clearBtn.addEventListener('click', () => {
    input1.value = '';
    input2.value = '';
    operatorDisplay.textContent = '?';
    output.textContent = 'Result';
});