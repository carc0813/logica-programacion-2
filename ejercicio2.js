const prompt = require("prompt-sync")();

function convertirTemperatura() {

    let gradosCelsius;

    // Solicitar hasta que el dato sea válido
    do {
        gradosCelsius = Number(
            prompt("Ingrese la temperatura en grados Celsius (°C): ")
        );

        if (isNaN(gradosCelsius)) {
            console.log("❌ Error: Debe ingresar un número.");
        }

    } while (isNaN(gradosCelsius));

    // Conversiones
    let fahrenheit = (gradosCelsius * 9 / 5) + 32;
    let kelvin = gradosCelsius + 273.15;

    // Mostrar resultados
    console.log(`Temperatura ingresada: ${gradosCelsius} °C`);
    console.log(`Fahrenheit: ${fahrenheit.toFixed(2)} °F`);
    console.log(`Kelvin: ${kelvin.toFixed(2)} K`);
}

convertirTemperatura();