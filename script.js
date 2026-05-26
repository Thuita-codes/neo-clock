// clock work function
function updateClock() {
    const now = new Date();

    // time
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // add zero if number is below 10
    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    // display time (fix: "Clock" → "clock" to match HTML id)
    document.getElementById("clock").innerHTML =
        `${hours}:${minutes}:${seconds}`;

    // date
    const options = {
        weekday: "long",
        month: "long",
        day: "numeric"
    };

    const currentDate = now.toLocaleDateString("en-us", options);
    document.getElementById("date").innerHTML = currentDate;
}

// update every second
setInterval(updateClock, 1000);
// run immediately
updateClock();

// weather API
async function getWeather() {
    try {
        // Nairobi coordinates
        const latitude = -1.286389;
        const longitude = 36.817223;

        // free weather API
        const url =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

        const response = await fetch(url);
        const data = await response.json();

        const temp = data.current_weather.temperature;
        const windspeed = data.current_weather.windspeed;

        // fix: use "temp" instead of undefined "temperature"
        document.getElementById("weather").innerHTML =
            `${temp}°C | wind ${windspeed} km/h`;
    } catch (error) {
        document.getElementById("weather").innerHTML =
            "weather unavailable";
    }
}
getWeather();

// speaking feature
const speakBtn = document.getElementById("speakBtn");

speakBtn.addEventListener("click", () => {
    const now = new Date();
    const time =
        `${now.getHours()} ${String(now.getMinutes()).padStart(2, '0')}`;

    const speech = new SpeechSynthesisUtterance(
        `It is a beautiful day, the time is ${time}`
    );

    // hyped voice
    speech.pitch = 1.4;
    speech.rate = 1.1;
    speech.volume = 1.0;

    window.speechSynthesis.speak(speech);
});
