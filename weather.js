const textInput=document.getElementById("text");
const searchBtn=document.getElementById("search");
const cityName=document.getElementById("city");
const temp=document.getElementById("temp");
const cond=document.getElementById("condition");
searchBtn.addEventListener("click", async function () {
  if (textInput.value === "") {
    return;
  }
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${textInput.value}&appid=2551a584f37c0c4602ce2ac5025ac847&units=metric`
    );
    if (!response.ok) {
      throw new Error("City not found");
    }
    const data = await response.json();
    cityName.innerHTML = "City: " + data.name;
    temp.innerHTML = "Temperature: " + data.main.temp + " °C";
    cond.innerHTML = "Condition: " + data.weather[0].description;
  } catch (error) {
    cityName.innerHTML = "City not found";
    temp.innerHTML = "";
    cond.innerHTML = "";
  }
});
