//talk to the weather.js script under /api/weather
const weather_response = async () => {

const response = await fetch("/api/weather",)
const data = await response.json();
console.log(data)

}
weather_response();