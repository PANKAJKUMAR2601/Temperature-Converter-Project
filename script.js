// Get Elements
const tempInput = document.getElementById("tempInput");
const toFahrenheit = document.getElementById("toFahrenheit");
const toCelsius = document.getElementById("toCelsius");
const result = document.getElementById("result");

// Conversion Function
function tempConversion() {
  let temp = Number(tempInput.value); // input ko number me convert karo

  if (toFahrenheit.checked) {
    // Celsius → Fahrenheit
    let output = (temp * 9/5) + 32;
    result.textContent = `${output.toFixed(1)} °F`;
  } 
  else if (toCelsius.checked) {
    // Fahrenheit → Celsius
    let output = (temp - 32) * 5/9;
    result.textContent = `${output.toFixed(1)} °C`;
  } 
  else {
    // Agar kuch select nahi kiya
    result.textContent = "⚠️ Please select a unit!";
  }
}
