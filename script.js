const apiKey = "83c1ce8b5bbb8063cfa32318dece0c57";

const searchBtn =
document.querySelector("button");

const cityInput =
document.querySelector("input");

searchBtn.addEventListener("click", () => {

    const city = cityInput.value;

    fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    )

    .then(response => response.json())

    .then(data => {

        document.querySelector(".temp")
        .innerHTML =
        Math.round(data.main.temp) + "°C";

        document.querySelector(".description")
        .innerHTML =
        data.weather[0].description;

        document.querySelector(".humidity span")
        .innerHTML =
        data.main.humidity + "%";

        document.querySelector(".wind span")
        .innerHTML =
        data.wind.speed + " Km/h";
    });

});