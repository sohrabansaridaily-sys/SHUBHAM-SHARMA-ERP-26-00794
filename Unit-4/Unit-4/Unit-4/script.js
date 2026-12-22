const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultDiv = document.getElementById("result");

function getNumbers() {
    const a = parseFloat(num1Input.value);
    const b = parseFloat(num2Input.value);
    if (isNaN(a) || isNaN(b)) {
        resultDiv.textContent = "Result: Please enter valid numbers!";
        return null;
    }
    return { a, b };
}

function add() {
    const nums = getNumbers();
    if (nums) resultDiv.textContent = "Result: " + (nums.a + nums.b);
}

function subtract() {
    const nums = getNumbers();
    if (nums) resultDiv.textContent = "Result: " + (nums.a - nums.b);
}

function multiply() {
    const nums = getNumbers();
    if (nums) resultDiv.textContent = "Result: " + (nums.a * nums.b);
}

function divide() {
    const nums = getNumbers();
    if (!nums) return;
    if (nums.b === 0) {
        resultDiv.textContent = "Result: Cannot divide by zero!";
    } else {
        resultDiv.textContent = "Result: " + (nums.a / nums.b);
    }
}

document.getElementById("addBtn").addEventListener("click", add);
document.getElementById("subBtn").addEventListener("click", subtract);
document.getElementById("mulBtn").addEventListener("click", multiply);
document.getElementById("divBtn").addEventListener("click", divide);
