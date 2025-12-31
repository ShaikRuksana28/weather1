const API_key="bd3e512c059e0c792851e8ef801b6105"
const city="Hyderabad";
const encodecity=encodeURIComponent(city);
const url=`https://api.openweathermap.org/data/2.5/weather?q=${encodecity}&appid=${API_key}&units=metric`;
console.log("Request URL",url);
fetch(url)
    .then((response)=> {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();

    })
    
    .then((data) => {
        console.log("Weather data:", data);
    })
    .catch((error) => {
        console.error("Error fetching weather data:", error);
    });
  
