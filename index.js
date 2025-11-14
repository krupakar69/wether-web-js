
const input=document.querySelector("input")
const card=document.querySelector(".weather-card")
const apikey="8094f92151db80ebc9a2cd006a1c1bfd"

async function submit(){
    const city=input.value
    if(city){
        try{
            const wetherdata= await getwetherdata(city)
            displaywether(wetherdata)
        }
        catch(error){
            displayerror(error)
        }
    }
    else if(city===""){
        displayerror("plzz enter the city")
    }
}

async function getwetherdata(city) {
    const loot=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`
    const response= await fetch(loot)
    if(!response.ok){
        throw new Error("could not fetch data")
    }
    return await response.json()
}
function displaywether(data){
    const {name:city,
            main:{temp,humidity},
            weather:[{description,id}]}=data
        card.textContent=""
        card.style.display="block"

        const cityDisplay=document.createElement("h2")
        const temparature=document.createElement("h1")
        const humiditydisplay=document.createElement("h3")
        const statement=document.createElement("p")
        const emojis=document.createElement("div")
         cityDisplay.textContent=city
         cityDisplay.classList.add("city-name")
         

         temparature.textContent=`${temp}℃`
         temparature.classList.add("temperature")
         

         humiditydisplay.textContent=`humidity: ${humidity}%`
        humiditydisplay.classList.add("humidity")

         emojis.textContent=emoji(id)
         emojis.classList.add("icon")
         

         statement.textContent=description
         statement.classList.add("condition")
         card.appendChild(cityDisplay)
         card.appendChild(temparature)
         card.appendChild(humiditydisplay)
         card.appendChild(statement)
         card.appendChild(emojis)
}
function emoji(weatherId){
    switch(true){
        case (weatherId>=200 && weatherId<300):
            return "⛈️";
        case (weatherId>=300 && weatherId<400):
            return "🌧️";
     case (weatherId>=500 && weatherId<600):
            return "🌧️";
        case (weatherId>=600 && weatherId<700):
            return "❄️";
        case (weatherId>=700 && weatherId<800):
            return "🌫️";
        case (weatherId===800):
            return "☀️";
        case (weatherId>=801 && weatherId<810):
            return "☁️";
        default:
            return "❓";
    }
}
function displayerror(message){
    const statement=document.createElement("p")
    statement.textContent=message
    statement.classList.add("condition")
    card.textContent=""
    card.style.display="flex"
    card.appendChild(statement)
     }
