const apiKey = '428add80cf7759e01d1b59a493f106fa'; // Вставте ваш ключ OpenWeatherMap
const city = 'Kyiv'; // Можна змінити на 'London' тощо

document.getElementById('get-weather-btn').addEventListener('click', () => {
    const resultDiv = document.getElementById('weather-result');
    resultDiv.innerHTML = 'Завантаження...';

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=ua`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Помилка HTTP: ${response.status} (перевірте API-ключ)`);
            }
            return response.json();
        })
        .then(data => {
            const temp = data.main.temp;
            const humidity = data.main.humidity;
            const windSpeed = data.wind.speed;

            resultDiv.innerHTML = `
                <h3>Погода у місті ${data.name}</h3>
                <p><strong>Температура:</strong> ${temp} °C</p>
                <p><strong>Вологість:</strong> ${humidity} %</p>
                <p><strong>Швидкість вітру:</strong> ${windSpeed} м/с</p>
            `;
        })
        .catch(error => {
            resultDiv.innerHTML = `<p style="color: red;">Не вдалося отримати дані: ${error.message}</p>`;
        });
});