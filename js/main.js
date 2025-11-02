async function search(city) {
  let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=7d77b96c972b4d119a3151101212704&q=${city}&days=3`);
  if (response.ok && 400 != response.status) {
    let city = await response.json();

    currentWeather(city.location, city.current),
    anotherWeather(city.forecast.forecastday);
  }
}

document.getElementById("searchInput").addEventListener("input", (city) => {
  search(city.target.value);
});

const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function currentWeather(city, today) {
  if (null != today) {
    var currentDate = new Date(today.last_updated.replace(" ", "T"));
    let box = `<div class="today forecast" id="today">
              <div
                class="forecast-header d-flex justify-content-between"
                id="today"
              >
                <div class="day">${days[currentDate.getDay()]}</div>
                <div class="date">${
                  currentDate.getDate() + months[currentDate.getMonth()]
                }</div>
              </div>
              <!-- forecast-header -->
              <div class="forecast-content" id="current">
                <div class="location">${city.name} Airport</div>
                <div class="degree">
                  <div class="num">${today.temp_c}<sup>o</sup>C</div>

                  <div class="forecast-icon">
                    <img
                      src="https:${today.condition.icon}"
                      alt=""
                      width="90"
                    />
                  </div>
                </div>
                <div class="custom text-info mb-3">${today.condition.text}</div>
                <span class="fs-6"><img src="./imgs/imgi_3_icon-umberella.png" alt="" class="mx-2" />20%</span>
                <span class="fs-6"><img src="./imgs/imgi_4_icon-wind.png" alt="" class="mx-2" />18km/h</span>
                <span class="fs-6"><img src="./imgs/imgi_5_icon-compass.png" alt="" class="mx-2" />East</span>
              </div>
            </div>`;
    document.getElementById("forecast").innerHTML = box;
  }
}
function anotherWeather(city) {
  let box = "";
  for (let i = 1; i < city.length; i++) {
    box += `<div id="forecast" class="forecast${i == 1 ? " darkened" : ""}">
              <div class="forecast-header">
                <div class="day">${
                  days[new Date(city[i].date.replace(" ", "T")).getDay()]
                }</div>
              </div>
              <!-- .forecast-header -->
              <div class="forecast-content" id="scndDay">
                <div class="forecast-icon mb-4">
                  <img
                    src="https:${city[i].day.condition.icon}"
                    alt=""
                    width="48"
                  />
                </div>
                <div class="degree">${city[i].day.maxtemp_c}<sup>o</sup>C</div>
                <small>${city[i].day.mintemp_c}<sup>o</sup></small>
                <div class="custom my-5 text-info">${
                  city[i].day.condition.text
                }</div>
              </div>
            </div>`;
  }
  document.getElementById("forecast").innerHTML += box;
}