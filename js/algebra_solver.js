/* ==========================================================================
   GUNDAMMA CALCULATOR - Algebra & Systems Solver Engine
   ========================================================================== */

class GundammaAlgebraSolver {
  solveLinear(a, b, c) {
    // ax + b = c => ax = c - b => x = (c - b) / a
    if (a === 0) {
      if (b === c) return { status: 'infinite', solution: 'Infinite Solutions (0 = 0)', steps: ['0x + b = c leads to 0 = 0'] };
      return { status: 'none', solution: 'No Solution (Parallel/Contradiction)', steps: ['0x = c - b leads to contradiction'] };
    }
    let x = (c - b) / a;
    let steps = [
      `Original Equation: ${a}x + ${b} = ${c}`,
      `Subtract ${b} from both sides: ${a}x = ${c - b}`,
      `Divide both sides by ${a}: x = ${x}`
    ];
    return { status: 'success', solution: `x = ${x}`, x, steps };
  }

  solveQuadratic(a, b, c) {
    if (a === 0) {
      return this.solveLinear(b, c, 0);
    }

    let discriminant = b * b - 4 * a * c;
    let steps = [
      `Equation: ${a}x² + (${b})x + (${c}) = 0`,
      `Identify coefficients: a = ${a}, b = ${b}, c = ${c}`,
      `Calculate Discriminant (D = b² - 4ac): D = (${b})² - 4(${a})(${c}) = ${discriminant}`
    ];

    if (discriminant > 0) {
      let x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
      let x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
      steps.push(`D > 0: Two distinct real roots exist.`);
      steps.push(`x₁ = (-(${b}) + √${discriminant}) / (2 × ${a}) = ${x1}`);
      steps.push(`x₂ = (-(${b}) - √${discriminant}) / (2 × ${a}) = ${x2}`);
      return { status: 'real', x1, x2, solution: `x₁ = ${x1}, x₂ = ${x2}`, steps };
    } else if (discriminant === 0) {
      let x = -b / (2 * a);
      steps.push(`D = 0: One repeated real root exists.`);
      steps.push(`x = -(${b}) / (2 × ${a}) = ${x}`);
      return { status: 'single', x1: x, x2: x, solution: `x = ${x}`, steps };
    } else {
      let realPart = (-b / (2 * a)).toFixed(4);
      let imagPart = (Math.sqrt(-discriminant) / (2 * a)).toFixed(4);
      steps.push(`D < 0: Complex conjugate roots exist.`);
      steps.push(`x₁ = ${realPart} + ${imagPart}i`);
      steps.push(`x₂ = ${realPart} - ${imagPart}i`);
      return {
        status: 'complex',
        solution: `x₁ = ${realPart} + ${imagPart}i,  x₂ = ${realPart} - ${imagPart}i`,
        steps
      };
    }
  }

  solve2x2System(a1, b1, c1, a2, b2, c2) {
    // a1 x + b1 y = c1
    // a2 x + b2 y = c2
    let D = a1 * b2 - a2 * b1;
    let Dx = c1 * b2 - c2 * b1;
    let Dy = a1 * c2 - a2 * c1;

    let steps = [
      `System of Equations:`,
      `[1] ${a1}x + ${b1}y = ${c1}`,
      `[2] ${a2}x + ${b2}y = ${c2}`,
      `Calculate Determinant D = (${a1})(${b2}) - (${a2})(${b1}) = ${D}`
    ];

    if (D === 0) {
      if (Dx === 0 && Dy === 0) {
        return { status: 'infinite', solution: 'Infinite Solutions (Dependent System)', steps };
      }
      return { status: 'none', solution: 'No Solution (Inconsistent System)', steps };
    }

    let x = Dx / D;
    let y = Dy / D;

    steps.push(`Dx = (${c1})(${b2}) - (${c2})(${b1}) = ${Dx}`);
    steps.push(`Dy = (${a1})(${c2}) - (${a2})(${c1}) = ${Dy}`);
    steps.push(`By Cramer's Rule: x = Dx / D = ${Dx} / ${D} = ${x}`);
    steps.push(`By Cramer's Rule: y = Dy / D = ${Dy} / ${D} = ${y}`);

    return { status: 'success', x, y, solution: `x = ${x},  y = ${y}`, steps };
  }

  solve3x3System(matrix, constants) {
    // Cramer's rule for 3x3
    let det3 = (m) => {
      return m[0][0]*(m[1][1]*m[2][2] - m[1][2]*m[2][1])
           - m[0][1]*(m[1][0]*m[2][2] - m[1][2]*m[2][0])
           + m[0][2]*(m[1][0]*m[2][1] - m[1][1]*m[2][0]);
    };

    let D = det3(matrix);
    if (Math.abs(D) < 1e-10) {
      return { status: 'error', solution: 'Determinant is zero (No unique solution)', steps: ['D = 0'] };
    }

    let mX = JSON.parse(JSON.stringify(matrix));
    let mY = JSON.parse(JSON.stringify(matrix));
    let mZ = JSON.parse(JSON.stringify(matrix));

    for (let i = 0; i < 3; i++) {
      mX[i][0] = constants[i];
      mY[i][1] = constants[i];
      mZ[i][2] = constants[i];
    }

    let Dx = det3(mX);
    let Dy = det3(mY);
    let Dz = det3(mZ);

    let x = Dx / D;
    let y = Dy / D;
    let z = Dz / D;

    let steps = [
      `Calculated Determinant D = ${D}`,
      `Calculated Dx = ${Dx}, Dy = ${Dy}, Dz = ${Dz}`,
      `x = Dx / D = ${x}`,
      `y = Dy / D = ${y}`,
      `z = Dz / D = ${z}`
    ];

    return { status: 'success', x, y, z, solution: `x = ${x},  y = ${y},  z = ${z}`, steps };
  }
}

// Global Export
window.gundammaAlgebraSolver = new GundammaAlgebraSolver();
