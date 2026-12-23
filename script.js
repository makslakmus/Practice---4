
function calculate(operation) {
    const first = parseFloat(document.getElementById("firstNumber").value);
    const second = parseFloat(document.getElementById("secondNumber").value);

    if (isNaN(first) || isNaN(second)) {
        document.getElementById("result").textContent =
            "Введите оба числа";
        return;
    }

    let result;

    switch (operation) {
        case "+":
            result = first + second;
            break;

        case "-":
            result = first - second;
            break;

        case "*":
            result = first * second;
            break;

        case "/":
            if (second === 0) {
                document.getElementById("result").textContent =
                    "На ноль делить нельзя!";
                return;
            }
            result = first / second;
            break;
    }

    document.getElementById("result").textContent =
        "Результат: " + result;
}

function clearCalculator() {
    document.getElementById("firstNumber").value = "";
    document.getElementById("secondNumber").value = "";
    document.getElementById("result").textContent = "Результат: 0";
}
