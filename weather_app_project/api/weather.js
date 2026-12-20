//talk to openweathermap with the api key
export async function GET(){
const api_key = process.env.CLIENT_KEY


const response = await fetch(`https://api.openweathermap.org/data/4.0/onecall/current?lat=52.2297&lon=21.0122&units=metric&lang=en&appid=${api_key}`)
//makes the request to openwethermap

//wait for the response
const data = await response.json();
console.log(data)
return response.json(data, { status: response.status });

}
