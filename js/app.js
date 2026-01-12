document.addEventListener("DOMContentLoaded", function (event) {

    // Отримуємо посилання на елементи інтерфейсу
    const op1Input = document.getElementById("op1");
    const op2Input = document.getElementById("op2");
    const resDisplay = document.getElementById("res");
    const contentArea = document.getElementById("content");

    // Допоміжна функція для очищення блоку довідки
    const clearHelp = () => contentArea.innerHTML = "";

    // --- БАЗОВІ ОПЕРАЦІЇ ---

    document.getElementById("add-button").onclick = function () {
        const result = parseFloat(op1Input.value) + parseFloat(op2Input.value);
        resDisplay.innerText = "Result: " + result;
        clearHelp();
    };

    document.getElementById("sub-button").onclick = function () {
        const result = parseFloat(op1Input.value) - parseFloat(op2Input.value);
        resDisplay.innerText = "Result: " + result;
        clearHelp();
    };

    document.getElementById("mul-button").onclick = function () {
        const result = parseFloat(op1Input.value) * parseFloat(op2Input.value);
        resDisplay.innerText = "Result: " + result;
        clearHelp();
    };

    document.getElementById("div-button").onclick = function () {
        const val2 = parseFloat(op2Input.value);
        if (val2 === 0) {
            resDisplay.innerText = "Result: operand 2 is equal to 0";
        } else {
            resDisplay.innerText = "Result: " + (parseFloat(op1Input.value) / val2);
        }
        clearHelp();
    };

    // --- ФУНКЦІЇ З AJAX-ДОВІДКОЮ ---

    // Функція для завантаження та відображення JSON-даних
    function showHelp(jsonUrl) {
        $ajaxUtils.sendGetRequest(jsonUrl, function (data) {
            const html = `
                <h3>${data.name}</h3>
                <img src="images/${data.image_name}" alt="${data.name}" style="background: black; padding: 10px;">
                <p>${data.description}</p>
            `;
            contentArea.innerHTML = html;
        }, true); // true означає, що ми очікуємо JSON
    }

    // Натуральний логарифм
    document.getElementById("log-button").onclick = function () {
        const val1 = parseFloat(op1Input.value);
        if (val1 <= 0) {
            resDisplay.innerText = "Result: operand 1 is less or equal to 0";
            clearHelp();
        } else {
            resDisplay.innerText = "Result: " + Math.log(val1);
            showHelp("data/log.json");
        }
    };

    // Синус (переведення з градусів у радіани)
    document.getElementById("sin-button").onclick = function () {
        const degrees = parseFloat(op1Input.value);
        const radians = degrees * (Math.PI / 180); // Формула переводу
        resDisplay.innerText = "Result: " + Math.sin(radians);
        showHelp("data/sin.json");
    };

    // Тангенс
    document.getElementById("tan-button").onclick = function () {
        const degrees = parseFloat(op1Input.value);
        const radians = degrees * (Math.PI / 180);
        resDisplay.innerText = "Result: " + Math.tan(radians);
        showHelp("data/tan.json");
    };
});