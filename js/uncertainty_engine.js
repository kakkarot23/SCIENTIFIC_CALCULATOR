/* ==========================================================================
   GUNDAMMA CALCULATOR - Uncertainty & Error Propagation Engine
   ========================================================================== */

class GundammaUncertaintyEngine {
  add(x, dx, y, dy) {
    let resultVal = x + y;
    let resultErr = Math.sqrt(dx * dx + dy * dy);
    let pctErr = (resultErr / Math.abs(resultVal)) * 100;
    return { val: resultVal, err: resultErr, pctErr, str: `${resultVal.toFixed(4)} ± ${resultErr.toFixed(4)} (${pctErr.toFixed(2)}%)` };
  }

  multiply(x, dx, y, dy) {
    let resultVal = x * y;
    let relErrX = dx / Math.abs(x);
    let relErrY = dy / Math.abs(y);
    let resultRelErr = Math.sqrt(relErrX * relErrX + relErrY * relErrY);
    let resultErr = Math.abs(resultVal) * resultRelErr;
    let pctErr = resultRelErr * 100;
    return { val: resultVal, err: resultErr, pctErr, str: `${resultVal.toFixed(4)} ± ${resultErr.toFixed(4)} (${pctErr.toFixed(2)}%)` };
  }

  power(x, dx, n) {
    let resultVal = Math.pow(x, n);
    let resultErr = Math.abs(n * Math.pow(x, n - 1)) * dx;
    let pctErr = (resultErr / Math.abs(resultVal)) * 100;
    return { val: resultVal, err: resultErr, pctErr, str: `${resultVal.toFixed(4)} ± ${resultErr.toFixed(4)} (${pctErr.toFixed(2)}%)` };
  }
}

// Global Export
window.gundammaUncertaintyEngine = new GundammaUncertaintyEngine();
