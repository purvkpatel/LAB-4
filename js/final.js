function calculateSquare() {
  const inputElement = document.getElementById("numberInput");

  const resultElement = document.getElementById("result");

  const number = parseFloat(inputElement.value);

  if (!isNaN(number)) {
    const square = number * number;
    resultElement.textContent = `Square of ${number} is ${square}`;
  }
}