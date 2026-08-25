import Thermostat from "./thermostat.ts";

console.log("Thermostat1: ")
const thermostat1 = new Thermostat(20, 10, 30);

console.log("min", thermostat1.minTemperature);
console.log("max", thermostat1.maxTemperature);

thermostat1.temperature = 25;
thermostat1.temperature = 5;
thermostat1.temperature = 1000;

console.log(thermostat1.temperature);




console.log("Thermostat2: ")
const thermostat2 = new Thermostat(5, -10, 10);

console.log("min", thermostat2.minTemperature);
console.log("max", thermostat2.maxTemperature);

thermostat2.temperature = 25;
thermostat2.temperature = 5;

console.log(thermostat2.temperature);


// Läsa och skriva ut aktuell temperatur.
// Läsa och skriva ut min- och maxtemperatur.
// Ändra temperaturen till ett giltigt värde.
// Försöka ändra temperaturen till ett för lågt värde.
// Försöka ändra temperaturen till ett för högt värde.
// Kontrollera att endast giltiga värden sparas.
