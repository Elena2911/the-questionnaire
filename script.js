const form = document.querySelector(".form");
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("name").value;
    const secondName = document.getElementById("secondName").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const agree = document.getElementById("agree").checked;
    const requestBody = JSON.stringify({
        name: name,
        secondName: secondName,
        phone: phone,
        email: email,
        agree: agree,
    });
    fetch("https://polinashneider.space/user", {
            method: "POST",
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': 'Bearer: Elena2911',
            },
            body: JSON.stringify({
                "name": "Елена",
                "secondName": "Leonova",
                "phone": 80336134182,
                "email": "telebarterum@yandex.ru",
                "agree": true
            })
        })
        .then((response) => {
            if (response.ok) {
                alert("Данные успешно отправлены!");
                form.reset();
            } else {
                alert("Произошла ошибка при отправке данных.");
            }
        })
        .catch((error) => {
            console.error("Ошибка:", error);
            alert("Произошла ошибка при отправке данных.");
        });
});