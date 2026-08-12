
import { add, subtract, multiply, divide, modulo, square } from './math.js';
import { smartCapitalize, totalReverse, wordReverse, letterReverse } from './string.js';

// 2. DOM Selection - Math
const mathNum1 = document.getElementById('math-num1');
const mathNum2 = document.getElementById('math-num2');
const mathOutput = document.getElementById('math-output');


const strInput = document.getElementById('str-input');
const strOutput = document.getElementById('str-output');


function updateOutput(element, message, isError = false) {
    element.textContent = message;
    if (isError) {
        element.classList.remove('success');
        element.classList.add('error');
    } else {
        element.classList.remove('error');
        element.classList.add('success');
    }
}


function handleMathEvent(operationFunc, symbol, needsTwoInputs = true) {
    const val1 = parseFloat(mathNum1.value);
    const val2 = parseFloat(mathNum2.value);

    if (isNaN(val1) || (needsTwoInputs && isNaN(val2))) {
        updateOutput(mathOutput, "Error: Please enter valid numbers.", true);
        return;
    }

    let result;
    let textOut;

    if (needsTwoInputs) {
        result = operationFunc(val1, val2);
        textOut = `> ${val1} ${symbol} ${val2} // Result: ${result}`;
    } else {
        // Only for square
        result = operationFunc(val1);
        textOut = `> ${val1}${symbol} // Result: ${result}`;
    }

    updateOutput(mathOutput, textOut, String(result).includes('Error'));
}

document.getElementById('add-btn').addEventListener('click', () => handleMathEvent(add, '+'));
document.getElementById('sub-btn').addEventListener('click', () => handleMathEvent(subtract, '-'));
document.getElementById('mul-btn').addEventListener('click', () => handleMathEvent(multiply, '*'));
document.getElementById('div-btn').addEventListener('click', () => handleMathEvent(divide, '/'));
document.getElementById('mod-btn').addEventListener('click', () => handleMathEvent(modulo, '%'));
document.getElementById('sqr-btn').addEventListener('click', () => handleMathEvent(square, '^2', false));


function handleStringEvent(operationFunc, funcName) {
    const text = strInput.value.trim();

    if (!text) {
        updateOutput(strOutput, "Error: Input cannot be empty.", true);
        return;
    }

    const result = operationFunc(text);
    updateOutput(strOutput, `> ${funcName}('${text}') \n> Result: '${result}'`);
}

document.getElementById('cap-btn').addEventListener('click', () => handleStringEvent(smartCapitalize, 'smartCapitalize'));
document.getElementById('rev-total-btn').addEventListener('click', () => handleStringEvent(totalReverse, 'totalReverse'));
document.getElementById('rev-word-btn').addEventListener('click', () => handleStringEvent(wordReverse, 'wordReverse'));
document.getElementById('rev-letter-btn').addEventListener('click', () => handleStringEvent(letterReverse, 'letterReverse'));