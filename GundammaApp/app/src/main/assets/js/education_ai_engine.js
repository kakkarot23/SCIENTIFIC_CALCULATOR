/* ==========================================================================
   GUNDAMMA CALCULATOR - Formula Library, Education & AI Assistant Engine
   ========================================================================== */

class GundammaEducationAIEngine {
  constructor() {
    this.formulaLibrary = [
      {
        id: 'area_circle',
        category: 'Geometry',
        title: 'Area of Circle',
        formula: 'A = π × r²',
        params: ['r'],
        compute: (p) => Math.PI * Math.pow(p.r, 2)
      },
      {
        id: 'pythagoras',
        category: 'Geometry',
        title: 'Pythagorean Theorem',
        formula: 'c = √(a² + b²)',
        params: ['a', 'b'],
        compute: (p) => Math.sqrt(p.a * p.a + p.b * p.b)
      },
      {
        id: 'quadratic',
        category: 'Algebra',
        title: 'Quadratic Roots',
        formula: 'x = (-b ± √(b² - 4ac)) / (2a)',
        params: ['a', 'b', 'c'],
        compute: (p) => window.gundammaAlgebraSolver.solveQuadratic(p.a, p.b, p.c).solution
      },
      {
        id: 'emi_loan',
        category: 'Finance',
        title: 'EMI Loan Payment',
        formula: 'EMI = P × r × (1+r)^n / ((1+r)^n - 1)',
        params: ['P', 'rate', 'years'],
        compute: (p) => window.gundammaAppliedScienceEngine.calculateEMI(p.P, p.rate, p.years).emi.toFixed(2)
      },
      {
        id: 'ohms_law',
        category: 'Physics / Engineering',
        title: "Ohm's Law Voltage",
        formula: 'V = I × R',
        params: ['I', 'R'],
        compute: (p) => p.I * p.R
      },
      {
        id: 'kinetic_energy',
        category: 'Physics',
        title: 'Kinetic Energy',
        formula: 'KE = ½ × m × v²',
        params: ['m', 'v'],
        compute: (p) => 0.5 * p.m * Math.pow(p.v, 2)
      },
      {
        id: 'ideal_gas',
        category: 'Chemistry',
        title: 'Ideal Gas Pressure',
        formula: 'P = nRT / V',
        params: ['n', 'T', 'V'],
        compute: (p) => (p.n * 8.314 * p.T) / p.V
      }
    ];

    this.quizzes = [
      { question: "What is the derivative of x³ + 5x?", answer: "3x² + 5", explanation: "d/dx(xⁿ) = n·xⁿ⁻¹. Therefore d/dx(x³) = 3x² and d/dx(5x) = 5." },
      { question: "Calculate 5! (5 factorial)", answer: "120", explanation: "5! = 5 × 4 × 3 × 2 × 1 = 120" },
      { question: "Convert 0 Celsius to Fahrenheit", answer: "32", explanation: "F = (0 × 9/5) + 32 = 32°F" },
      { question: "Find roots of x² - 9 = 0", answer: "x = 3, x = -3", explanation: "x² = 9 => x = ±√9 = ±3" }
    ];
  }

  // Smart AI Natural Language Query Parser
  processAIQuery(query) {
    if (!query || query.trim() === '') return null;
    let q = query.toLowerCase().trim();

    // 1. EMI Loan Intent
    let emiMatch = q.match(/emi.*?(?:₹|\$|rs\.?)?\s*(\d+(?:,\d+)*(?:\.\d+)?k?m?).*?(\d+(?:\.\d+)?)\s*%.*?(\d+)\s*(?:years|yr|months)/i);
    if (emiMatch) {
      let principal = this.parseHumanNumber(emiMatch[1]);
      let rate = parseFloat(emiMatch[2]);
      let years = parseFloat(emiMatch[3]);
      let res = window.gundammaAppliedScienceEngine.calculateEMI(principal, rate, years);
      return {
        intent: 'EMI Calculation',
        result: `Monthly EMI: ₹${res.emi.toFixed(2)}`,
        explanation: `Step 1: Principal P = ₹${principal}, Interest Rate = ${rate}%, Tenure = ${years} years.\nStep 2: Monthly interest r = ${rate}/12/100.\nStep 3: Total Payment over ${res.n} months = ₹${res.totalPayment.toFixed(2)} (Total Interest: ₹${res.totalInterest.toFixed(2)}).`
      };
    }

    // 2. Solve Quadratic Equation e.g. "solve 2x^2 + 5x - 3 = 0"
    let quadMatch = q.match(/solve\s*(-?\d*)\s*x\^2\s*([+-]\s*\d*)\s*x\s*([+-]\s*\d+)\s*=\s*0/i);
    if (quadMatch) {
      let a = parseFloat(quadMatch[1].replace(/\s+/g, '') || 1);
      let b = parseFloat(quadMatch[2].replace(/\s+/g, '') || 1);
      let c = parseFloat(quadMatch[3].replace(/\s+/g, ''));
      let res = window.gundammaAlgebraSolver.solveQuadratic(a, b, c);
      return {
        intent: 'Quadratic Equation Solver',
        result: res.solution,
        explanation: res.steps.join('\n')
      };
    }

    // 3. Unit Conversion Intent e.g. "convert 25 celsius to fahrenheit" or "100 km/h to mph"
    let unitMatch = q.match(/(?:convert\s+)?(\d+(?:\.\d+)?)\s*([a-zA-Z°/²³]+)\s+(?:to|in)\s+([a-zA-Z°/²³]+)/i);
    if (unitMatch) {
      let val = parseFloat(unitMatch[1]);
      let fromUnit = unitMatch[2];
      let toUnit = unitMatch[3];

      if (['celsius', 'fahrenheit', 'kelvin'].includes(fromUnit.toLowerCase())) {
        let fromU = fromUnit.charAt(0).toUpperCase() + fromUnit.slice(1).toLowerCase();
        let toU = toUnit.charAt(0).toUpperCase() + toUnit.slice(1).toLowerCase();
        let res = window.gundammaConverterEngine.convertTemperature(val, fromU, toU);
        return {
          intent: 'Temperature Conversion',
          result: `${val} ${fromU} = ${res.toFixed(2)} ${toU}`,
          explanation: `Applied temperature conversion formula between ${fromU} and ${toU}.`
        };
      }
    }

    // 4. Area of Circle e.g. "area of a circle with radius 12"
    let circleMatch = q.match(/area.*(?:circle).*?radius\s*(\d+(?:\.\d+)?)/i);
    if (circleMatch) {
      let r = parseFloat(circleMatch[1]);
      let area = Math.PI * r * r;
      return {
        intent: 'Circle Area Calculation',
        result: `Area = ${area.toFixed(4)} sq. units`,
        explanation: `Step 1: Formula A = π × r².\nStep 2: Substitute r = ${r}.\nStep 3: A = π × (${r})² = ${area.toFixed(4)}.`
      };
    }

    // 5. Derivative Intent e.g. "differentiate x^2 + 3x"
    let diffMatch = q.match(/(?:differentiate|derivative of)\s*(.+)/i);
    if (diffMatch) {
      let expr = diffMatch[1].trim();
      let dVal = window.gundammaCalculusEngine.firstDerivative(expr, 2);
      return {
        intent: 'Numerical Differentiation',
        result: `f'(2) ≈ ${dVal.toFixed(4)} (Derivative evaluated at x = 2)`,
        explanation: `Evaluated numerical derivative for f(x) = ${expr} at x = 2 using finite difference method.`
      };
    }

    // Fallback: Direct Math Expression Evaluation
    try {
      let result = window.gundammaEngine.evaluate(q);
      return {
        intent: 'General Math Evaluation',
        result: `Result = ${result}`,
        explanation: `Parsed and evaluated mathematical expression using operator precedence.`
      };
    } catch (e) {
      return {
        intent: 'Unknown Query',
        result: 'Could not understand query',
        explanation: 'Try typing queries like:\n- "Calculate EMI for ₹5 lakh at 9% for 5 years"\n- "Solve 2x^2 + 5x - 3 = 0"\n- "Convert 25 Celsius to Fahrenheit"\n- "Area of circle with radius 12"'
      };
    }
  }

  parseHumanNumber(str) {
    let s = str.toLowerCase().replace(/,/g, '').trim();
    let multiplier = 1;
    if (s.includes('lakh')) { multiplier = 100000; s = s.replace('lakh', ''); }
    else if (s.includes('k')) { multiplier = 1000; s = s.replace('k', ''); }
    else if (s.includes('m')) { multiplier = 1000000; s = s.replace('m', ''); }
    return parseFloat(s) * multiplier;
  }
}

// Global Export
window.gundammaEducationAIEngine = new GundammaEducationAIEngine();
