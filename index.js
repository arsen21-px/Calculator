const resultDisplay = document.getElementById('result');
let currentInput = '';
let operator = '';
let operand1 = null;
let resetNext = false;

document.querySelectorAll('.btns button').forEach(button => {
    button.addEventListener('click', () => {
        const btnClass = button.className;

        if (/one|two|three|four|five|six|seven|eight|nine|zero/.test(btnClass)) {
            const value = button.textContent;
            if (resetNext) {
                currentInput = value;
                resetNext = false;
            } else {
                currentInput += value;
            }
            resultDisplay.textContent = currentInput;
        }

        if (btnClass === 'comma') {
            if (!currentInput.includes(',')) {
                currentInput += ',';
                resultDisplay.textContent = currentInput;
            }
        }

        if (btnClass === 'plus' || btnClass === 'minus' || btnClass === 'multiplication' || btnClass === 'division') {
            if (currentInput !== ''.includes) {
                operand1 = parseFloat(currentInput);
                operator = button.textContent;
                resetNext = true;
            }
        }

        if (btnClass === 'equals') {
            if (operand1 !== null && currentInput !== '') {
                const operand2 = parseFloat(currentInput);
                let result = 0;
                switch (operator) {
                    case '+': result = operand1 + operand2; break;
                    case '-': result = operand1 - operand2; break;
                    case '*': result = operand1 * operand2; break;
                    case '/':
                        if (operand2 !== 0) {
                            result = operand1 / operand2;
                        } else {
                            resultDisplay.textContent = 'Ошибка: деление на 0';
                            return;
                        }
                        break;
                }
                resultDisplay.textContent = result;
                currentInput = result.toString();
                operand1 = null;
                operator = '';
                resetNext = true;
            }
        }

        if (btnClass === 'backspace') {
            currentInput = '';
            operand1 = null;
            operator = '';
            resultDisplay.textContent = '';
        }

        if (btnClass === 'procent') {
            if (currentInput !== '') {
                currentInput = (parseFloat(currentInput) / 100).toString();
                resultDisplay.textContent = currentInput;
            }
        }

        if (btnClass === 'morp') {
            if (currentInput !== '') {
                currentInput = (parseFloat(currentInput) * -1).toString();
                resultDisplay.textContent = currentInput;
            }
        }

        if (btnClass === 'kvatroum') {
            if (currentInput !== '') {
                currentInput = (parseFloat(currentInput) ** 2).toString();
                resultDisplay.textContent = currentInput;
            }
        }
    });
});