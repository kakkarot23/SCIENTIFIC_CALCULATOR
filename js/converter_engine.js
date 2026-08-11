/* ==========================================================================
   GUNDAMMA CALCULATOR - Unit & Live Currency Converter Engine
   ========================================================================== */

class GundammaConverterEngine {
  constructor() {
    this.currencyRates = {
      USD: 1.0,
      INR: 83.25,
      EUR: 0.92,
      GBP: 0.78,
      AED: 3.67,
      SAR: 3.75,
      JPY: 155.40,
      CAD: 1.36,
      AUD: 1.51,
      CHF: 0.90,
      CNY: 7.23
    };
    this.fetchLiveCurrencyRates();
  }

  async fetchLiveCurrencyRates() {
    try {
      let res = await fetch('https://open.er-api.com/v6/latest/USD');
      if (res.ok) {
        let data = await res.json();
        if (data && data.rates) {
          this.currencyRates = { ...this.currencyRates, ...data.rates };
          console.log("Live exchange rates updated successfully!");
        }
      }
    } catch (e) {
      console.warn("Using offline fallback currency rates.");
    }
  }

  // Unit Conversion Multipliers to base units
  getUnitFactors() {
    return {
      length: {
        mm: 0.001, cm: 0.01, m: 1, km: 1000,
        inch: 0.0254, foot: 0.3048, yard: 0.9144, mile: 1609.344, nautical_mile: 1852
      },
      mass: {
        mg: 0.000001, g: 0.001, kg: 1, ounce: 0.0283495, pound: 0.453592, stone: 6.35029, ton: 1000
      },
      area: {
        mm2: 0.000001, cm2: 0.0001, m2: 1, km2: 1000000, acre: 4046.86, hectare: 10000, ft2: 0.092903
      },
      volume: {
        mL: 0.001, L: 1, cm3: 0.001, m3: 1000, gallon: 3.78541, quart: 0.946353, pint: 0.473176, cup: 0.24
      },
      speed: {
        'm/s': 1, 'km/h': 0.277778, mph: 0.44704, knot: 0.514444
      },
      time: {
        ns: 1e-9, us: 1e-6, ms: 0.001, second: 1, minute: 60, hour: 3600, day: 86400, week: 604800, year: 31536000
      },
      pressure: {
        Pa: 1, kPa: 1000, bar: 100000, atm: 101325, psi: 6894.76, mmHg: 133.322
      },
      energy: {
        Joule: 1, kJ: 1000, calorie: 4.184, kcal: 4184, Wh: 3600, kWh: 3600000, eV: 1.60218e-19
      },
      power: {
        Watt: 1, kW: 1000, MW: 1000000, horsepower: 745.7
      },
      data: {
        bit: 0.125, byte: 1, KB: 1024, MB: 1048576, GB: 1073741824, TB: 1099511627776
      }
    };
  }

  convertUnits(category, val, fromUnit, toUnit) {
    if (category === 'temperature') {
      return this.convertTemperature(val, fromUnit, toUnit);
    }

    let factors = this.getUnitFactors()[category];
    if (!factors || !factors[fromUnit] || !factors[toUnit]) return val;

    let baseVal = val * factors[fromUnit];
    return baseVal / factors[toUnit];
  }

  convertTemperature(val, fromUnit, toUnit) {
    let kelvin = val;
    if (fromUnit === 'Celsius') kelvin = val + 273.15;
    else if (fromUnit === 'Fahrenheit') kelvin = (val - 32) * (5 / 9) + 273.15;
    else kelvin = val; // Kelvin

    if (toUnit === 'Celsius') return kelvin - 273.15;
    if (toUnit === 'Fahrenheit') return (kelvin - 273.15) * (9 / 5) + 32;
    return kelvin; // Kelvin
  }

  convertCurrency(val, fromCurr, toCurr) {
    let rateFrom = this.currencyRates[fromCurr] || 1;
    let rateTo = this.currencyRates[toCurr] || 1;
    let inUSD = val / rateFrom;
    return inUSD * rateTo;
  }
}

// Global Export
window.gundammaConverterEngine = new GundammaConverterEngine();
