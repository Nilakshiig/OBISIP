function convertTemperature() {

    // Get the temperature entered by the user
    let input = document.getElementById("temperature").value;

    // Get the selected temperature unit
    let unit = document.getElementById("unit").value;

    // Get the error message element
    let error = document.getElementById("error");

    // Check whether the input is empty or invalid
    if (input.trim() === "" || !Number.isFinite(Number(input))) {

        error.innerHTML = "Please enter a valid temperature.";

        clearResults();

        return;
    }

    // Convert input into a number
    let temperature = Number(input);

    let celsius, fahrenheit, kelvin;

    // Convert Celsius into all units
    if (unit === "Celsius") {

        celsius = temperature;

        fahrenheit = (temperature * 9 / 5) + 32;

        kelvin = temperature + 273.15;

    }

    // Convert Fahrenheit into all units
    else if (unit === "Fahrenheit") {

        fahrenheit = temperature;

        celsius = (temperature - 32) * 5 / 9;

        kelvin = celsius + 273.15;

    }

    // Convert Kelvin into all units
    else if (unit === "Kelvin") {

        kelvin = temperature;

        celsius = temperature - 273.15;

        fahrenheit = (celsius * 9 / 5) + 32;

    }

    // Check absolute zero condition
    if (celsius < -273.15) {

        error.innerHTML =
            "Temperature cannot be below absolute zero!";

        clearResults();

        return;
    }

    // Clear previous error message
    error.innerHTML = "";

    // Display the converted temperatures
    document.getElementById("celsius").innerHTML =
        celsius.toFixed(2) + " °C";

    document.getElementById("fahrenheit").innerHTML =
        fahrenheit.toFixed(2) + " °F";

    document.getElementById("kelvin").innerHTML =
        kelvin.toFixed(2) + " K";

}


// Function to clear previous results
function clearResults() {

    document.getElementById("celsius").innerHTML = "-- °C";

    document.getElementById("fahrenheit").innerHTML = "-- °F";

    document.getElementById("kelvin").innerHTML = "-- K";

}
