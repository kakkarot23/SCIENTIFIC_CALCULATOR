/* ==========================================================================
   GUNDAMMA CALCULATOR - Core Math & Expression Parser Engine
   ========================================================================== */

class GundammaMathEngine {
  constructor() {
    this.angleMode = 'DEG'; // DEG, RAD, GRAD
    this.memory = 0;
    this.variables = {
      'ans': 0,
      'A': 0, 'B': 0, 'C': 0, 'D': 0, 'E': 0, 'F': 0, 'X': 0, 'Y': 0
    };

    // Scientific & Physical Constants
    this.constants = {
      'π': Math.PI,
      'pi': Math.PI,
      'e': Math.E,
      'φ': 1.618033988749895, // Golden ratio
      'phi': 1.618033988749895,
      '√2': Math.SQRT2,
      'sqrt2': Math.SQRT2,
      '√3': 1.7320508075688772,
      'sqrt3': 1.7320508075688772,
      'c': 299792458, // Speed of light m/s
      'G': 6.67430e-11, // Gravitational constant
      'h': 6.62607015e-34, // Planck constant
      'k': 1.380649e-23, // Boltzmann constant
      'Na': 6.02214076e23, // Avogadro constant
      'qe': 1.602176634e-19, // Elementary charge
      'me': 9.1093837015e-31, // Electron mass kg
      'mp': 1.67262192369e-27 // Proton mass kg
    };
  }

  setAngleMode(mode) {
    if (['DEG', 'RAD', 'GRAD'].includes(mode)) {
      this.angleMode = mode;
    }
  }

  // Angle conversions to Radians for Math functions
  toRadians(angle) {
    if (this.angleMode === 'DEG') return angle * (Math.PI / 180);
    if (this.angleMode === 'GRAD') return angle * (Math.PI / 200);
    return angle; // RAD
  }

  fromRadians(rad) {
    if (this.angleMode === 'DEG') return rad * (180 / Math.PI);
    if (this.angleMode === 'GRAD') return rad * (200 / Math.PI);
    return rad; // RAD
  }

  // Trigonometry
  sin(x) { return Math.sin(this.toRadians(x)); }
  cos(x) { return Math.cos(this.toRadians(x)); }
  tan(x) { return Math.tan(this.toRadians(x)); }
  sec(x) { return 1 / this.cos(x); }
  csc(x) { return 1 / this.sin(x); }
  cot(x) { return 1 / this.tan(x); }

  asin(x) { return this.fromRadians(Math.asin(x)); }
  acos(x) { return this.fromRadians(Math.acos(x)); }
  atan(x) { return this.fromRadians(Math.atan(x)); }
  asec(x) { return this.fromRadians(Math.acos(1 / x)); }
  acsc(x) { return this.fromRadians(Math.asin(1 / x)); }
  acot(x) { return this.fromRadians(Math.atan(1 / x)); }

  // Hyperbolic
  sinh(x) { return Math.sinh(x); }
  cosh(x) { return Math.cosh(x); }
  tanh(x) { return Math.tanh(x); }
  sech(x) { return 1 / Math.cosh(x); }
  csch(x) { return 1 / Math.sinh(x); }
  coth(x) { return 1 / Math.tanh(x); }

  asinh(x) { return Math.asinh(x); }
  acosh(x) { return Math.acosh(x); }
  atanh(x) { return Math.atanh(x); }
  asech(x) { return Math.acosh(1 / x); }
  acsch(x) { return Math.asinh(1 / x); }
  acoth(x) { return Math.atanh(1 / x); }

  // Number Theory & Special Functions
  factorial(n) {
    if (n < 0) return NaN;
    if (n === 0 || n === 1) return 1;
    if (n > 170) return Infinity;
    if (!Number.isInteger(n)) return this.gamma(n + 1);
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
  }

  doubleFactorial(n) {
    if (n < -1) return NaN;
    if (n === -1 || n === 0 || n === 1) return 1;
    let res = 1;
    for (let i = n; i > 0; i -= 2) res *= i;
    return res;
  }

  nPr(n, r) {
    if (n < 0 || r < 0 || r > n) return 0;
    return this.factorial(n) / this.factorial(n - r);
  }

  nCr(n, r) {
    if (n < 0 || r < 0 || r > n) return 0;
    return this.factorial(n) / (this.factorial(r) * this.factorial(n - r));
  }

  // Lanczos Approximation for Gamma function Γ(z)
  gamma(z) {
    if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * this.gamma(1 - z));
    z -= 1;
    const p = [
      0.99999999999980993, 676.5203681218851, -1259.139216726559,
      771.32342877765313, -176.61502916214059, 12.507343278686905,
      -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7
    ];
    let x = p[0];
    for (let i = 1; i < 9; i++) x += p[i] / (z + i);
    const t = z + 7.5;
    return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
  }

  beta(x, y) {
    return (this.gamma(x) * this.gamma(y)) / this.gamma(x + y);
  }

  gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b) {
      let t = b;
      b = a % b;
      a = t;
    }
    return a;
  }

  lcm(a, b) {
    if (a === 0 || b === 0) return 0;
    return Math.abs(Math.round(a) * Math.round(b)) / this.gcd(a, b);
  }

  isPrime(n) {
    n = Math.round(n);
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6) {
      if (n % i === 0 || n % (i + 2) === 0) return false;
    }
    return true;
  }

  primeFactors(n) {
    n = Math.round(Math.abs(n));
    const factors = [];
    while (n % 2 === 0) { factors.push(2); n /= 2; }
    for (let i = 3; i * i <= n; i += 2) {
      while (n % i === 0) { factors.push(i); n /= i; }
    }
    if (n > 2) factors.push(n);
    return factors;
  }

  // Expression Evaluation using Shunting-Yard Algorithm
  evaluate(expr) {
    if (!expr || expr.trim() === '') return 0;

    try {
      let sanitized = this.preprocessExpression(expr);
      let tokens = this.tokenize(sanitized);
      let rpn = this.shuntingYard(tokens);
      let result = this.evalRPN(rpn);

      if (typeof result === 'number' && !isNaN(result)) {
        this.variables['ans'] = result;
      }
      return result;
    } catch (err) {
      console.error("Math Engine Error:", err);
      throw new Error(err.message || "Invalid Expression");
    }
  }

  preprocessExpression(expr) {
    let s = expr.replace(/\s+/g, '')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/π/g, 'pi')
      .replace(/φ/g, 'phi')
      .replace(/√/g, 'sqrt');

    // Replace constant names if not preceded by letters
    for (let c in this.constants) {
      if (c === 'pi' || c === 'phi' || c === 'e') {
        let regex = new RegExp(`(?<![a-zA-Z])${c}(?![a-zA-Z])`, 'g');
        s = s.replace(regex, `(${this.constants[c]})`);
      }
    }

    // Replace implicit multiplication e.g., 2(3) -> 2*(3), 5sqrt(4) -> 5*sqrt(4)
    s = s.replace(/(\d)(\()/g, '$1*$2')
      .replace(/(\))(\d)/g, '$1*$2')
      .replace(/(\))(\()/g, '$1*$2')
      .replace(/(\d)([a-zA-Z])/g, '$1*$2');

    return s;
  }

  tokenize(expr) {
    const tokens = [];
    let i = 0;
    
    while (i < expr.length) {
      let ch = expr[i];

      if ('+-*/%^,'.includes(ch)) {
        // Handle unary minus
        if (ch === '-' && (tokens.length === 0 || '+(*/%^,'.includes(tokens[tokens.length - 1]))) {
          tokens.push('neg');
        } else {
          tokens.push(ch);
        }
        i++;
      } else if (ch === '(' || ch === ')') {
        tokens.push(ch);
        i++;
      } else if (ch === '!') {
        tokens.push('!');
        i++;
      } else if (/\d|\./.test(ch)) {
        let numStr = '';
        while (i < expr.length && (/\d|\./.test(expr[i]) || expr[i] === 'e' || expr[i] === 'E')) {
          if ((expr[i] === 'e' || expr[i] === 'E') && i + 1 < expr.length && '+-'.includes(expr[i+1])) {
            numStr += expr[i] + expr[i+1];
            i += 2;
          } else {
            numStr += expr[i];
            i++;
          }
        }
        tokens.push(parseFloat(numStr));
      } else if (/[a-zA-Z_]/.test(ch)) {
        let fnStr = '';
        while (i < expr.length && /[a-zA-Z0-9_]/.test(expr[i])) {
          fnStr += expr[i];
          i++;
        }
        // Check if variable
        if (this.variables.hasOwnProperty(fnStr)) {
          tokens.push(this.variables[fnStr]);
        } else {
          tokens.push(fnStr);
        }
      } else {
        i++;
      }
    }
    return tokens;
  }

  shuntingYard(tokens) {
    const output = [];
    const stack = [];
    
    const precedence = {
      '+': 1, '-': 1,
      '*': 2, '/': 2, '%': 2,
      'neg': 3,
      '^': 4,
      '!': 5
    };
    const rightAssoc = { '^': true, 'neg': true };

    for (let token of tokens) {
      if (typeof token === 'number') {
        output.push(token);
      } else if (typeof token === 'string' && !precedence[token] && token !== '(' && token !== ')' && token !== ',') {
        // Function token
        stack.push(token);
      } else if (token === ',') {
        while (stack.length && stack[stack.length - 1] !== '(') {
          output.push(stack.pop());
        }
      } else if (precedence[token]) {
        while (
          stack.length &&
          precedence[stack[stack.length - 1]] &&
          ((!rightAssoc[token] && precedence[token] <= precedence[stack[stack.length - 1]]) ||
           (rightAssoc[token] && precedence[token] < precedence[stack[stack.length - 1]]))
        ) {
          output.push(stack.pop());
        }
        stack.push(token);
      } else if (token === '(') {
        stack.push(token);
      } else if (token === ')') {
        while (stack.length && stack[stack.length - 1] !== '(') {
          output.push(stack.pop());
        }
        stack.pop(); // Pop '('
        if (stack.length && typeof stack[stack.length - 1] === 'string' && !precedence[stack[stack.length - 1]]) {
          output.push(stack.pop()); // Pop function
        }
      }
    }

    while (stack.length) {
      output.push(stack.pop());
    }

    return output;
  }

  evalRPN(rpn) {
    const stack = [];

    for (let token of rpn) {
      if (typeof token === 'number') {
        stack.push(token);
      } else if (token === 'neg') {
        stack.push(-stack.pop());
      } else if (token === '!') {
        stack.push(this.factorial(stack.pop()));
      } else if ('+-*/%^'.includes(token)) {
        let b = stack.pop();
        let a = stack.pop();
        if (token === '+') stack.push(a + b);
        else if (token === '-') stack.push(a - b);
        else if (token === '*') stack.push(a * b);
        else if (token === '/') stack.push(a / b);
        else if (token === '%') stack.push(a % b);
        else if (token === '^') stack.push(Math.pow(a, b));
      } else {
        // Evaluate named functions
        let fn = token.toLowerCase();
        let arg = stack.pop();

        if (fn === 'sin') stack.push(this.sin(arg));
        else if (fn === 'cos') stack.push(this.cos(arg));
        else if (fn === 'tan') stack.push(this.tan(arg));
        else if (fn === 'asin') stack.push(this.asin(arg));
        else if (fn === 'acos') stack.push(this.acos(arg));
        else if (fn === 'atan') stack.push(this.atan(arg));
        else if (fn === 'sec') stack.push(this.sec(arg));
        else if (fn === 'csc') stack.push(this.csc(arg));
        else if (fn === 'cot') stack.push(this.cot(arg));
        else if (fn === 'sinh') stack.push(this.sinh(arg));
        else if (fn === 'cosh') stack.push(this.cosh(arg));
        else if (fn === 'tanh') stack.push(this.tanh(arg));
        else if (fn === 'asinh') stack.push(this.asinh(arg));
        else if (fn === 'acosh') stack.push(this.acosh(arg));
        else if (fn === 'atanh') stack.push(this.atanh(arg));
        else if (fn === 'sqrt') stack.push(Math.sqrt(arg));
        else if (fn === 'cbrt') stack.push(Math.cbrt(arg));
        else if (fn === 'ln') stack.push(Math.log(arg));
        else if (fn === 'log' || fn === 'log10') stack.push(Math.log10(arg));
        else if (fn === 'log2') stack.push(Math.log2(arg));
        else if (fn === 'abs') stack.push(Math.abs(arg));
        else if (fn === 'floor') stack.push(Math.floor(arg));
        else if (fn === 'ceil') stack.push(Math.ceil(arg));
        else if (fn === 'round') stack.push(Math.round(arg));
        else if (fn === 'gamma') stack.push(this.gamma(arg));
        else if (fn === 'exp') stack.push(Math.exp(arg));
        else if (fn === 'npr') {
          let n = stack.pop();
          stack.push(this.nPr(n, arg));
        } else if (fn === 'ncr') {
          let n = stack.pop();
          stack.push(this.nCr(n, arg));
        } else if (fn === 'gcd') {
          let a = stack.pop();
          stack.push(this.gcd(a, arg));
        } else if (fn === 'lcm') {
          let a = stack.pop();
          stack.push(this.lcm(a, arg));
        } else {
          throw new Error(`Unknown function: ${fn}`);
        }
      }
    }

    return stack[0];
  }

  // Formatting Helper Methods
  formatScientific(val) {
    return Number(val).toExponential(6);
  }

  formatEngineering(val) {
    if (val === 0) return "0";
    let exp = Math.floor(Math.log10(Math.abs(val)));
    let engExp = Math.floor(exp / 3) * 3;
    let mantissa = val / Math.pow(10, engExp);
    return `${mantissa.toFixed(4)} × 10^${engExp}`;
  }

  toFraction(val) {
    if (Number.isInteger(val)) return `${val}`;
    let tolerance = 1.0E-6;
    let h1 = 1, h2 = 0, k1 = 0, k2 = 1;
    let b = val;
    do {
      let a = Math.floor(b);
      let aux = h1; h1 = a * h1 + h2; h2 = aux;
      aux = k1; k1 = a * k1 + k2; k2 = aux;
      b = 1 / (b - a);
    } while (Math.abs(val - h1 / k1) > val * tolerance);
    return `${h1}/${k1}`;
  }
}

// Global Export
window.gundammaEngine = new GundammaMathEngine();
