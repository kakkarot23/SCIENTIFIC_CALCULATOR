/* ==========================================================================
   GUNDAMMA CALCULATOR - Statistics & Data Analysis Engine
   ========================================================================== */

class GundammaStatisticsEngine {
  calculateDescriptive(data) {
    if (!data || data.length === 0) return null;
    let n = data.length;
    let sorted = [...data].sort((a, b) => a - b);
    let sum = data.reduce((a, b) => a + b, 0);
    let mean = sum / n;
    let min = sorted[0];
    let max = sorted[n - 1];
    let range = max - min;

    // Median
    let median = n % 2 === 0 ? (sorted[n/2 - 1] + sorted[n/2]) / 2 : sorted[Math.floor(n/2)];

    // Mode
    let freq = {};
    data.forEach(val => freq[val] = (freq[val] || 0) + 1);
    let maxFreq = Math.max(...Object.values(freq));
    let modes = Object.keys(freq).filter(k => freq[k] === maxFreq).map(Number);

    // Variance & Std Dev
    let popVariance = data.reduce((s, val) => s + Math.pow(val - mean, 2), 0) / n;
    let popStdDev = Math.sqrt(popVariance);
    let sampleVariance = n > 1 ? data.reduce((s, val) => s + Math.pow(val - mean, 2), 0) / (n - 1) : 0;
    let sampleStdDev = Math.sqrt(sampleVariance);

    // Quartiles
    let q1 = this.percentile(sorted, 0.25);
    let q3 = this.percentile(sorted, 0.75);
    let iqr = q3 - q1;

    return {
      count: n, sum, mean, median, modes, min, max, range,
      popVariance, popStdDev, sampleVariance, sampleStdDev,
      q1, q3, iqr
    };
  }

  percentile(sorted, p) {
    let index = p * (sorted.length - 1);
    let lower = Math.floor(index);
    let upper = Math.ceil(index);
    let weight = index - lower;
    return sorted[lower] * (1 - weight) + sorted[upper] * weight;
  }

  linearRegression(dataX, dataY) {
    let n = Math.min(dataX.length, dataY.length);
    if (n < 2) return null;

    let sumX = dataX.reduce((a, b) => a + b, 0);
    let sumY = dataY.reduce((a, b) => a + b, 0);
    let sumXY = dataX.reduce((sum, x, i) => sum + x * dataY[i], 0);
    let sumX2 = dataX.reduce((sum, x) => sum + x * x, 0);
    let sumY2 = dataY.reduce((sum, y) => sum + y * y, 0);

    let slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    let intercept = (sumY - slope * sumX) / n;

    let rNumerator = (n * sumXY - sumX * sumY);
    let rDenominator = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));
    let r = rDenominator !== 0 ? rNumerator / rDenominator : 0;
    let r2 = r * r;

    return { slope, intercept, r, r2, equation: `y = ${slope.toFixed(4)}x + ${intercept.toFixed(4)}` };
  }

  // Statistical Distributions
  normalPDF(x, mean = 0, stdDev = 1) {
    return (1 / (stdDev * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - mean) / stdDev, 2));
  }

  binomialPMF(k, n, p) {
    let engine = window.gundammaEngine;
    let nCr = engine.nCr(n, k);
    return nCr * Math.pow(p, k) * Math.pow(1 - p, n - k);
  }

  poissonPMF(k, lambda) {
    let engine = window.gundammaEngine;
    return (Math.pow(lambda, k) * Math.exp(-lambda)) / engine.factorial(k);
  }
}

// Global Export
window.gundammaStatisticsEngine = new GundammaStatisticsEngine();
