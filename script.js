async function getWeather() {

  // 1. Get city from input
  const city = document.getElementById("city").value;

  // 2. Your API key (replace with your own)
  const apiKey = "b598516baf953a4a9cc839c218798abd";

  // 3. API URL
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  document.getElementById("result").innerText = "Loading...";

  try {
    // 4. Fetch data from API
    const response = await fetch(url);

    // 5. Convert response to JSON
    const data = await response.json();

    if (data.cod === "404") {
  document.getElementById("result").innerText = "❌ City not found";
  return;
}
    // 6. Display data
    document.getElementById("result").innerHTML = `
  <h3>${data.name}</h3>
  <p>🌡️ Temperature: ${data.main.temp}°C</p>
  <p>💧 Humidity: ${data.main.humidity}%</p>
  <p>🌥️ Weather: ${data.weather[0].description}</p>
`;

  } catch (error) {
    document.getElementById("result").innerText = "Error fetching data";
  }
}