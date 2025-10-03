function square(num) {
  function multiply(num) {
    return num * num;
  }
  return multiply;
}
let squarelt = square(5);
alert("the square of 5 = " + squarelt(5));