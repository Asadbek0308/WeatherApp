const apiKey = "1af476cd28446f46356822786dc9c408";

const form = document.querySelector("#form");
const input = document.querySelector("#input");
const result = document.querySelector("#result");

let obj = [];

async function fetchApi(place) {
    try {
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${place}&appid=${apiKey}&units=metric`);
        const data = await res.json();
        return data;
    }
    catch (error) {
        console.log("Error:", error)
    }

    finally {
        console.log("Loading...")
    }
}

async function renderCity() {
    try {

        result.innerHTML = `
        <span class="loading loading-infinity loading-xl"></span>   
        `;

        const inputValue = input.value;
        obj = await fetchApi(inputValue);

        applyWeatherBackground(obj.weather[0].main);

        result.innerHTML = `
<div class="card bg-base-100 shadow-xl p-6 animate__animated animate__fadeIn">
    <div class="card-body">

        <!-- City & Country -->
        <h2 class="card-title text-3xl font-bold flex justify-between">
            <span>${obj.name}</span>
            <span class="badge badge-primary p-3 text-lg">${obj.sys.country}</span>
        </h2>

        <!-- Weather Main Icon -->
        <div class="flex justify-center my-4">
            <img 
                src="https://openweathermap.org/img/wn/${obj.weather[0].icon}@4x.png" 
                class="w-32 h-32"
            />
        </div>

        <!-- Main Temp -->
        <div class="text-center text-5xl font-bold">
            ${obj.main.temp}°C
        </div>

        <p class="text-center text-lg opacity-70 capitalize">
            ${obj.weather[0].description}
        </p>

        <div class="divider"></div>

        <!-- Info Grid -->
        <div class="grid grid-cols-2 gap-4">

            <div class="p-4 rounded-xl bg-base-200">
                <p class="text-sm opacity-60">Feels Like</p>
                <p class="text-xl font-semibold">${obj.main.feels_like}°C</p>
            </div>

            <div class="p-4 rounded-xl bg-base-200">
                <p class="text-sm opacity-60">Min / Max</p>
                <p class="text-xl font-semibold">${obj.main.temp_min}°C / ${obj.main.temp_max}°C</p>
            </div>

            <div class="p-4 rounded-xl bg-base-200">
                <p class="text-sm opacity-60">Wind</p>
                <p class="text-xl font-semibold">${obj.wind.speed} m/s</p>
            </div>

            <div class="p-4 rounded-xl bg-base-200">
                <p class="text-sm opacity-60">Humidity</p>
                <p class="text-xl font-semibold">${obj.main.humidity}%</p>
            </div>

            <div class="p-4 rounded-xl bg-base-200">
                <p class="text-sm opacity-60">Pressure</p>
                <p class="text-xl font-semibold">${obj.main.pressure} hPa</p>
            </div>

            <div class="p-4 rounded-xl bg-base-200">
                <p class="text-sm opacity-60">Cloudiness</p>
                <p class="text-xl font-semibold">${obj.clouds.all}%</p>
            </div>

        </div>

        <div class="divider"></div>

        <!-- Sunrise / Sunset -->
        <div class="flex justify-between">
            <div>
                <p class="text-sm opacity-60">Sunrise</p>
                <p class="text-xl font-semibold">
                    ${new Date(obj.sys.sunrise * 1000).toLocaleTimeString()}
                </p>
            </div>

            <div>
                <p class="text-sm opacity-60">Sunset</p>
                <p class="text-xl font-semibold">
                    ${new Date(obj.sys.sunset * 1000).toLocaleTimeString()}
                </p>
            </div>
        </div>

    </div>
</div>
`;


    }
    catch {
        result.innerHTML = `
                <div role="alert" class="alert alert-error alert-dash">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Error! Invalid place.</span>
                </div>
            `;
        console.log("Error")
    }
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    renderCity();
})

function applyWeatherBackground(condition) {
    const bg = document.querySelector("#weather-bg");

    // remove old backgrounds
    bg.className = "min-h-screen flex flex-col items-center p-8 text-base-content";

    switch (condition.toLowerCase()) {
        case "clear":
            bg.classList.add("bg-clear");
            break;
        case "clouds":
            bg.classList.add("bg-clouds");
            break;
        case "rain":
        case "drizzle":
            bg.classList.add("bg-rain");
            break;
        case "snow":
            bg.classList.add("bg-snow");
            break;
        case "mist":
        case "smoke":
        case "haze":
        case "fog":
            bg.classList.add("bg-mist");
            break;
        default:
            bg.classList.add("bg-default");
            break;
    }
}
