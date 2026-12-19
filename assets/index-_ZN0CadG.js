(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})(),document.querySelector(`#app`).innerHTML=`
  <div class="weather-card">
    <h1>🌤️ Weather Checker</h1>
    <p>Discover the weather in your city</p>

    <div class="search-box">
      <input type="text" id="city" placeholder="Enter city name">
      <button id="searchBtn">Search</button>
    </div>

    <div class="weather-info">
      <div class="weather-icon">🌤️</div>
      <h2 id="cityName">Welcome!</h2>
      <h1 id="temperature">--°C</h1>
      <p id="condition">Search your city</p>

      <div class="details">
        <div>
          <h3 id="humidity">--%</h3>
          <p>Humidity</p>
        </div>
        <div>
          <h3 id="wind">--</h3>
          <p>Wind Speed</p>
        </div>
      </div>
    </div>

    <p id="error"></p>
  </div>
`;var e=`ab13032814767b9cd7a43e07c1415010`;async function t(){let t=document.querySelector(`#city`).value.trim(),n=document.querySelector(`#error`);if(!t)n.textContent=`Please enter a city name!`;else{n.textContent=`Loading...`;try{let r=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(t)}&appid=${e}&units=metric`),i=await r.json();if(!r.ok)throw Error(i.message||`City not found`);document.querySelector(`#cityName`).textContent=i.name,document.querySelector(`#temperature`).textContent=Math.round(i.main.temp)+`°C`,document.querySelector(`#condition`).textContent=i.weather[0].description,document.querySelector(`#humidity`).textContent=i.main.humidity+`%`,document.querySelector(`#wind`).textContent=i.wind.speed+` m/s`,n.textContent=``}catch(e){n.textContent=e.message}}}document.querySelector(`#searchBtn`).addEventListener(`click`,t),document.querySelector(`#city`).addEventListener(`keydown`,e=>{e.key===`Enter`&&t()});