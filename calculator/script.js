const expressionEl = document.getElementById('expression');
const currentEl = document.getElementById('current');

let current = '0';
let previous = null;
let operator = null;
let shouldResetCurrent = false;

const operatorSymbols = {
  add: '+',
  subtract: '−',
  multiply: '×',
  divide: '÷',
};

function updateDisplay() {
  currentEl.textContent = current;
  expressionEl.textContent =
    previous !== null && operator ? `${previous} ${operatorSymbols[operator]}` : '';
}

function inputNumber(digit) {
  if (current === '0' || shouldResetCurrent) {
    current = digit;
    shouldResetCurrent = false;
  } else {
    current += digit;
  }
}

function inputDecimal() {
  if (shouldResetCurrent) {
    current = '0';
    shouldResetCurrent = false;
  }
  if (!current.includes('.')) {
    current += '.';
  }
}

function clearAll() {
  current = '0';
  previous = null;
  operator = null;
  shouldResetCurrent = false;
}

function toggleSign() {
  current = String(parseFloat(current) * -1);
}

function inputPercent() {
  current = String(parseFloat(current) / 100);
}

function compute(a, b, op) {
  switch (op) {
    case 'add':
      return a + b;
    case 'subtract':
      return a - b;
    case 'multiply':
      return a * b;
    case 'divide':
      return b === 0 ? NaN : a / b;
    default:
      return b;
  }
}

function handleOperator(nextOperator) {
  const inputValue = parseFloat(current);

  if (previous !== null && operator && !shouldResetCurrent) {
    const result = compute(previous, inputValue, operator);
    current = String(result);
    previous = result;
  } else {
    previous = inputValue;
  }

  operator = nextOperator;
  shouldResetCurrent = true;
}

function handleEquals() {
  if (operator === null || shouldResetCurrent) return;
  const inputValue = parseFloat(current);
  const result = compute(previous, inputValue, operator);
  current = String(result);
  previous = null;
  operator = null;
  shouldResetCurrent = true;
}

document.querySelectorAll('[data-number]').forEach((button) => {
  button.addEventListener('click', () => {
    inputNumber(button.textContent);
    updateDisplay();
  });
});

document.querySelectorAll('[data-action]').forEach((button) => {
  button.addEventListener('click', () => {
    const action = button.dataset.action;
    switch (action) {
      case 'clear':
        clearAll();
        break;
      case 'sign':
        toggleSign();
        break;
      case 'percent':
        inputPercent();
        break;
      case 'decimal':
        inputDecimal();
        break;
      case 'equals':
        handleEquals();
        break;
      case 'add':
      case 'subtract':
      case 'multiply':
      case 'divide':
        handleOperator(action);
        break;
    }
    updateDisplay();
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') {
    inputNumber(e.key);
  } else if (e.key === '.') {
    inputDecimal();
  } else if (e.key === '+') {
    handleOperator('add');
  } else if (e.key === '-') {
    handleOperator('subtract');
  } else if (e.key === '*') {
    handleOperator('multiply');
  } else if (e.key === '/') {
    e.preventDefault();
    handleOperator('divide');
  } else if (e.key === 'Enter' || e.key === '=') {
    handleEquals();
  } else if (e.key === 'Escape') {
    clearAll();
  } else if (e.key === 'Backspace') {
    current = current.length > 1 ? current.slice(0, -1) : '0';
  } else {
    return;
  }
  updateDisplay();
});

updateDisplay();
