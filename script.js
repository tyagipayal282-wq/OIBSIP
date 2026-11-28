function convertTemperature() {

    // Get user input
    let input = document.getElementById("temperature").value;
    let unit = document.getElementById("unit").value;

    let error = document.getElementById("error");

    // Clear previous error
    error.innerText = "";

    // Check empty input
    if (input.trim() === "") {
        error.innerText = "Please enter a temperature!";
        return;
    }

    let temperature = Number(input);

    // Check invalid input
    if (!Number.isFinite(temperature)) {
        error.innerText = "Please enter a valid number!";
        return;
    }

    let celsius, fahrenheit, kelvin;

    // Convert according to selected unit
    if (unit === "Celsius") {

        celsius = temperature;

        fahrenheit = (temperature * 9/5) + 32;

        kelvin = temperature + 273.15;

    }

    else if (unit === "Fahrenheit") {

        fahrenheit = temperature;

        celsius = (temperature - 32) * 5/9;

        kelvin = celsius + 273.15;

    }

    else if (unit === "Kelvin") {

        kelvin = temperature;

        celsius = temperature - 273.15;

        fahrenheit = (celsius * 9/5) + 32;

    }

    // Absolute zero validation
    if (kelvin < 0) {

        error.innerText =
            "Invalid temperature! Temperature cannot be below absolute zero.";

        return;
    }

    // Display results
    document.getElementById("celsius").innerText =
        celsius.toFixed(2) + " °C";

    document.getElementById("fahrenheit").innerText =
        fahrenheit.toFixed(2) + " °F";

    document.getElementById("kelvin").innerText =
        kelvin.toFixed(2) + " K";
}