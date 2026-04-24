const calculatorService = {
      CalculatorService: {
            CalculatorPort: {
                  // Opération Addition
                  // Opération Addition
                  Add: function (args) {
                        const result = parseFloat(args.a) + parseFloat(args.b);
                        console.log(`Add: ${args.a} + ${args.b} = ${result}`);
                        return { result: result };
                  },

                  // Opération Soustraction
                  Subtract: function (args) {
                        const result = parseFloat(args.a) - parseFloat(args.b);
                        console.log(`Subtract: ${args.a} - ${args.b} = ${result}`);
                        return { result: result };
                  },

                  // Opération Multiplication
                  Multiply: function (args) {
                        const result = parseFloat(args.a) * parseFloat(args.b);
                        console.log(`Multiply: ${args.a} * ${args.b} = ${result}`);
                        return { result: result };
                  },

                  // Opération Division
                  Divide: function (args) {
                        if (parseFloat(args.b) === 0) {
                              throw {
                                    Fault: {
                                          Code: { Value: 'DIVIDE_BY_ZERO' },
                                          Reason: { Text: 'Division par zéro impossible' }
                                    }
                              };
                        }
                        const result = parseFloat(args.a) / parseFloat(args.b);
                        console.log(`Divide: ${args.a} / ${args.b} = ${result}`);
                        return { result: result };
                  },
                  Modulo: function (args) {
                        const result = parseFloat(args.a) % parseFloat(args.b);
                        console.log(`Modulo: ${args.a} % ${args.b} = ${result}`);
                        return { result: result };
                  },
                  // Opération Power
                  Power: function (args) {
                        const result = Math.pow(parseFloat(args.a), parseFloat(args.b));
                        console.log(`Power: ${args.a} ^ ${args.b} = ${result}`);
                        return { result: result };
                  },
                  // Conversion Celsius en Fahrenheit
                  CelsiusToFahrenheit: function (args) {
                        const fahrenheit = (parseFloat(args.celsius) * 9 / 5) + 32;
                        console.log(`CelsiusToFahrenheit: ${args.celsius}°C = ${fahrenheit}°F`);
                        return { result: fahrenheit };
                  },

                  // Conversion Fahrenheit en Celsius
                  FahrenheitToCelsius: function (args) {
                        const celsius = (parseFloat(args.fahrenheit) - 32) * 5 / 9;
                        console.log(`FahrenheitToCelsius: ${args.fahrenheit}°F = ${celsius}°C`);
                        return { result: celsius };
                  },

                  // Conversion Celsius en Kelvin
                  CelsiusToKelvin: function (args) {
                        const kelvin = parseFloat(args.celsius) + 273.15;
                        console.log(`CelsiusToKelvin: ${args.celsius}°C = ${kelvin}K`);
                        return { result: kelvin };
                  }
            }
      }
};

module.exports = calculatorService;