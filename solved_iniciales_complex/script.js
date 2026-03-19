
const inputA = document.getElementById('input_A');
const buttonA = document.getElementById('button_A');
const outputA = document.getElementById('output_A');

let activatedOnce = false;

function reverseString(str) {
  return str.split('').reverse().join('');
}

function updateButtonState() {
  buttonA.disabled = inputA.value.length <= 3;
}

function updateOutput() {
  if (activatedOnce) {
    outputA.textContent = reverseString(inputA.value);
  }
}

inputA.addEventListener('input', () => {
  updateButtonState();
  updateOutput();
});

buttonA.addEventListener('click', () => {
  activatedOnce = true;
  outputA.textContent = reverseString(inputA.value);
});

updateButtonState();
