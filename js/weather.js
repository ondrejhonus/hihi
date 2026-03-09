// var endpoint = 'http://ip-api.com/json/?fields=status,message,country,city,lat,lon,query';
var endpoint = 'https://ipapi.co/json/';

var xhr = new XMLHttpRequest();
xhr.onreadystatechange = async function () {
    // if (this.readyState == 4 && this.status == 200) {
    //     if (response.status !== 'success') {
    //         console.log('query failed: ' + response.message);
    //         return
    //     }
    var response = JSON.parse(this.responseText);

    console.log(response)

    const lat = response.latitude;
    const lon = response.longitude;
    const city = response.city;
    const country = response.country;

    console.log(`Detected City: ${city} (${lat}, ${lon})`);

    const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
    const weatherData = await weatherResponse.json();

    const temperature = weatherData.current_weather.temperature;
    const round_temp = Math.round(temperature, 0);

    document.getElementById('location').innerText = city + ', ' + country;
    document.getElementById('gif-img').src = `media/gif/${round_temp}C.gif`

    // }
};

xhr.open('GET', endpoint, true);
xhr.send();