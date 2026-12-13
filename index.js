const form = document.getElementById('locationform');
const inputVal = document.getElementById('locat');
const display = document.getElementById('display');
const details = document.querySelector('.details');
const temptrigbtn = document.querySelector('.temptrig');
const submitbtn = document.getElementById('submitbtn');
let obj={
    "icon" : "",
    "temp" : "",
    "cond" : "",
};
let location1 = "";
const weatherBackgrounds = {
  "clear-day": "./assets/clear-day.png",
  "clear-night": "./assets/clear-night.png",
  "partly-cloudy-day": "./assets/partly-cloudy-day.png",
  "partly-cloudy-night": "./assets/partly-cloudy-night.png",
  "cloudy": "./assets/cloudy.png",
  "rain": "./assets/rain.png",
  "showers-day": "./assets/showers-day.png",
  "showers-night": "./assets/showers-night.png",
  "thunder-rain": "./assets/thunder-rain.png",
  "thunder-showers-day": "./assets/thunder-showers-day.png",
  "thunder-showers-night": "./assets/thunder-showers-night.png",
  "snow": "./assets/snow.png",
  "snow-showers-day": "./assets/snow-showers-day.png",
  "snow-showers-night": "./assets/snow-showers-night.png",
  "fog": "./assets/fog.png",
  "wind": "./assets/wind.png",
};
const defaultBg = weatherBackgrounds["clear-day"];
form.addEventListener('submit',(e)=>{
    e.preventDefault();
    if(inputVal.validity.valid && inputVal.value !== ""){
        location1 = inputVal.value;
        renderNewLocation(location1);
    }
});

async function renderNewLocation(locatee){
    try{
        temptrigbtn.disabled = true;
        submitbtn.disabled = true;
        const locatval = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${locatee}?unitGroup=us&include=current&elements=datetime,temp,humidity,windspeed,icon,conditions`
        details.textContent = "Loading...";
        const response = await fetch(locatval);
        if(!response.ok) {
            throw new Error('Http Error');
        }
        const data = await response.json();
        const a = data.currentConditions.icon,b = data.currentConditions.temp,c = data.currentConditions.conditions;
        obj["icon"] = a;
        obj["temp"] = b;
        obj["cond"] = c;
        temptrigbtn.textContent = '°F --> °C';
        renderData(a,b,c);
    }
    catch(e){
        console.log("error: ", e);
        alert(`error: ${e}`);
        details.textContent = "";
    }
    finally{
        temptrigbtn.disabled = false;
        submitbtn.disabled = false;
    }
}

function renderData(iconName , temp, conditions){
    const imageUrl = weatherBackgrounds[iconName] || defaultBg;
    details.textContent = `Today is ${conditions}, with temperature ${temp} °F`;
    display.style.backgroundImage = `url('${imageUrl}')`;
}

temptrigbtn.addEventListener('click',(e)=>{
    const content = details.textContent;
    if(content == "") return;
    if(temptrigbtn.textContent == '°F --> °C'){
        temptrigbtn.textContent = '°C --> °F';
        let b = parseFloat(obj.temp);
        b = (b-32) / 1.8;
        b = b.toFixed(2);
        details.textContent = `Today is ${obj.cond}, with temperature ${b} °C`;
    }
    else if(temptrigbtn.textContent == '°C --> °F'){
        temptrigbtn.textContent = '°F --> °C';
        let b = obj.temp;
        details.textContent = `Today is ${obj.cond}, with temperature ${b} °F`;
    }
    else{
        return;
    }
});