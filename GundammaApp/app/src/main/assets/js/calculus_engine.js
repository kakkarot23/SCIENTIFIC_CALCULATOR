/* ==========================================================================
   GUNDAMMA CALCULATOR - Calculus & Numerical Methods Engine
   ========================================================================== */

class GundammaCalculusEngine {
  constructor() {
    this.h = 1e-5; // Finite difference step size
  }

  evaluateFunction(expr, xVal) {
    let engine = window.gundammaEngine;
    engine.variables['x'] = xVal;
    return engine.evaluate(expr);
  }

  // 1st Derivative f'(x)
  firstDerivative(expr, xVal) {
    let fPlus = this.evaluateFunction(expr, xVal + this.h);
    let fMinus = this.evaluateFunction(expr, xVal - this.h);
    return (fPlus - fMinus) / (2 * this.h);
  }

  // 2nd Derivative f''(x)
  secondDerivative(expr, xVal) {
    let fPlus = this.evaluateFunction(expr, xVal + this.h);
    let fMid = this.evaluateFunction(expr, xVal);
    let fMinus = this.evaluateFunction(expr, xVal - this.h);
    return (fPlus - 2 * fMid + fMinus) / (this.h * this.h);
  }

  // Definite Integration - Simpson's 1/3 Rule
  integrateSimpson(expr, a, b, n = 100) {
    if (n % 2 !== 0) n += 1; // n must be even
    let dx = (b - a) / n;
    let sum = this.evaluateFunction(expr, a) + this.evaluateFunction(expr, b);

    for (let i = 1; i < n; i++) {
      let x = a + i * dx;
      let val = this.evaluateFunction(expr, x);
      sum += (i % 2 === 0 ? 2 : 4) * val;
    }

    let result = (dx / 3) * sum;
    let steps = [
      `Integrate ∫[${a} to ${b}] (${expr}) dx`,
      `Using Simpson's 1/3 Rule with n = ${n} subintervals`,
      `Subinterval width Δx = (b - a)/n = (${b} - ${a})/${n} = ${dx}`,
      `Summation formula: (Δx/3) * [f(x₀) + 4f(x₁) + 2f(x₂) + ... + f(xₙ)]`,
      `Final Definite Integral Approximation: ${result.toFixed(6)}`
    ];

    return { result, steps };
  }

  // Limits
  evaluateLimit(expr, targetX) {
    let delta = 1e-6;
    let leftLimit = this.evaluateFunction(expr, targetX - delta);
    let rightLimit = this.evaluateFunction(expr, targetX + delta);

    let isContinuous = Math.abs(leftLimit - rightLimit) < 1e-3;
    let limitVal = isContinuous ? (leftLimit + rightLimit) / 2 : NaN;

    let steps = [
      `Limit as x → ${targetX} for f(x) = ${expr}`,
      `Left-hand Limit (x → ${targetX}⁻): ${leftLimit.toFixed(6)}`,
      `Right-hand Limit (x → ${targetX}⁺): ${rightLimit.toFixed(6)}`,
      isContinuous ? `Two-sided Limit Exists: ${limitVal.toFixed(6)}` : `Limit Does Not Exist (Discontinuity detected)`
    ];

    return { leftLimit, rightLimit, limitVal, isContinuous, steps };
  }

  // Newton-Raphson Root Finder
  newtonRaphson(expr, initialGuess, maxIter = 20, tol = 1e-7) {
    let x = initialGuess;
    let iterations = [];

    for (let i = 0; i < maxIter; i++) {
      let fx = this.evaluateFunction(expr, x);
      let fpx = this.firstDerivative(expr, x);

      if (Math.abs(fpx) < 1e-12) break;

      let nextX = x - fx / fpx;
      iterations.push(`Iter ${i + 1}: x = ${x.toFixed(6)}, f(x) = ${fx.toFixed(6)}, f'(x) = ${fpx.toFixed(6)} → Next x = ${nextX.toFixed(6)}`);

      if (Math.abs(nextX - x) < tol) {
        x = nextX;
        break;
      }
      x = nextX;
    }

    return { root: x, iterations };
  }
}

// Global Export
window.gundammaCalculusEngine = new GundammaCalculusEngine();
