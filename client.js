const soap = require('soap');

const WSDL_URL = 'http://localhost:8000/calculator?wsdl';

async function call(client, operation, args) {
  const asyncOperation = `${operation}Async`;

  if (typeof client[asyncOperation] !== 'function') {
    throw new Error(`Operation indisponible: ${operation}`);
  }

  const [response] = await client[asyncOperation](args);
  return response.result;
}

async function main() {
  try {
    const client = await soap.createClientAsync(WSDL_URL);
    const operations = Object.keys(client.CalculatorService.CalculatorPort);

    console.log('Client SOAP connecte !');
    console.log('Operations disponibles:', operations);
    console.log('Methodes disponibles dans le client:', operations);

    console.log('\n--- Tests des operations ---\n');

    console.log(`Addition: 15 + 7 = ${await call(client, 'Add', { a: 15, b: 7 })}`);
    console.log(`Soustraction: 15 - 7 = ${await call(client, 'Subtract', { a: 15, b: 7 })}`);
    console.log(`Multiplication: 4 x 7 = ${await call(client, 'Multiply', { a: 4, b: 7 })}`);
    console.log(`Division: 20 / 4 = ${await call(client, 'Divide', { a: 20, b: 4 })}`);
    console.log(`Modulo: 15 % 7 = ${await call(client, 'Modulo', { a: 15, b: 7 })}`);
    console.log(`Power: 2 ^ 3 = ${await call(client, 'Power', { a: 2, b: 3 })}`);

    console.log('\n--- Tests des conversions de temperature ---\n');

    console.log(`Celsius vers Fahrenheit: 25 C = ${await call(client, 'CelsiusToFahrenheit', { celsius: 25 })} F`);
    console.log(`Fahrenheit vers Celsius: 77 F = ${await call(client, 'FahrenheitToCelsius', { fahrenheit: 77 })} C`);
    console.log(`Celsius vers Kelvin: 25 C = ${await call(client, 'CelsiusToKelvin', { celsius: 25 })} K`);

    console.log('\n--- Test erreur: division par zero ---');
    try {
      await call(client, 'Divide', { a: 10, b: 0 });
    } catch (error) {
      console.log('Erreur capturee:', error.root?.Envelope?.Body?.Fault?.Reason?.Text || error.message);
    }
  } catch (error) {
    console.error('Erreur de connexion:', error.message);
  }
}

main();
