async function getResult() {
    const inputValue = document.getElementById("userInput");
    const outputDiv = document.getElementById("weatherResult");
    const userInput =inputValue.value.trim();
    const api_key = "7b305a02b3c078db2356bda2021533e7";

    if(!userInput){
        outputDiv.innerHTML =`
        <div>
        <h2 class="text-danger">Please Enter the city name</h2>
        </div>
        `
        return;
    }
    outputDiv.innerHTML=`
    <div class="d-flex justify-content-center">
    <div class="spinner-border text-center text-primary" role="status"></div>
    </div>
    `

    try{
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${userInput}&appid=${api_key}&units=metric`)

        if(!response.ok){
            throw new Error("City not found");
        }
        const data = await response.json()

            outputDiv.innerHTML = `
            <div class="m-5  text-center">
            <h2 class="font-bold"> ${data.name}, ${data.sys.country}</h2>
            <p><b>${data.weather[0].main}</b></P>
            <div class="d-flex justify-content-between">
            <h5 class=""> Temperature :🥵🥵🥵 ${data.main.temp}</h5>
            <h5> Humidity :💧💧💧 ${data.main.humidity}</h5>
            <h5> Pressure :💪💪💪 ${data.main.pressure}</h5>
            <h5> Wind Speed :🍃🍃🍃 ${data.wind.speed}</h5>
            </div>
            </div>
            `;
            inputValue.value = " ";
            
    } catch(err){
        outputDiv.innerHTML =`
        <div class="alert alert-danger">Error : ${err.message}</div>
        `
    }


}