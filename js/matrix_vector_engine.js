/* ==========================================================================
   GUNDAMMA CALCULATOR - Matrix & Vector Calculator Engine
   ========================================================================== */

class GundammaMatrixEngine {
  add(A, B) {
    let r = A.length, c = A[0].length;
    let res = Array.from({ length: r }, () => Array(c).fill(0));
    for (let i = 0; i < r; i++) {
      for (let j = 0; j < c; j++) res[i][j] = A[i][j] + B[i][j];
    }
    return res;
  }

  subtract(A, B) {
    let r = A.length, c = A[0].length;
    let res = Array.from({ length: r }, () => Array(c).fill(0));
    for (let i = 0; i < r; i++) {
      for (let j = 0; j < c; j++) res[i][j] = A[i][j] - B[i][j];
    }
    return res;
  }

  multiply(A, B) {
    let rA = A.length, cA = A[0].length, rB = B.length, cB = B[0].length;
    if (cA !== rB) throw new Error("Matrix dimensions mismatch for multiplication!");
    let res = Array.from({ length: rA }, () => Array(cB).fill(0));
    for (let i = 0; i < rA; i++) {
      for (let j = 0; j < cB; j++) {
        for (let k = 0; k < cA; k++) res[i][j] += A[i][k] * B[k][j];
      }
    }
    return res;
  }

  transpose(A) {
    let r = A.length, c = A[0].length;
    let res = Array.from({ length: c }, () => Array(r).fill(0));
    for (let i = 0; i < r; i++) {
      for (let j = 0; j < c; j++) res[j][i] = A[i][j];
    }
    return res;
  }

  trace(A) {
    let sum = 0;
    for (let i = 0; i < Math.min(A.length, A[0].length); i++) sum += A[i][i];
    return sum;
  }

  determinant(A) {
    let n = A.length;
    if (n === 1) return A[0][0];
    if (n === 2) return A[0][0] * A[1][1] - A[0][1] * A[1][0];

    let det = 0;
    for (let j = 0; j < n; j++) {
      let sub = [];
      for (let i = 1; i < n; i++) {
        sub.push(A[i].filter((_, colIdx) => colIdx !== j));
      }
      det += (j % 2 === 0 ? 1 : -1) * A[0][j] * this.determinant(sub);
    }
    return det;
  }

  inverse(A) {
    let det = this.determinant(A);
    if (Math.abs(det) < 1e-10) throw new Error("Matrix is Singular (Determinant is 0, no inverse exists)");

    let n = A.length;
    let adj = Array.from({ length: n }, () => Array(n).fill(0));

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        let sub = [];
        for (let r = 0; r < n; r++) {
          if (r === i) continue;
          sub.push(A[r].filter((_, c) => c !== j));
        }
        let cofactor = ((i + j) % 2 === 0 ? 1 : -1) * this.determinant(sub);
        adj[j][i] = cofactor; // Transposed cofactor matrix
      }
    }

    let inv = Array.from({ length: n }, () => Array(n).fill(0));
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) inv[i][j] = adj[i][j] / det;
    }
    return inv;
  }

  // Vector Operations
  vectorDot(u, v) {
    return u.reduce((sum, val, i) => sum + val * (v[i] || 0), 0);
  }

  vectorCross(u, v) {
    if (u.length < 3 || v.length < 3) throw new Error("Cross product requires 3D vectors!");
    return [
      u[1] * v[2] - u[2] * v[1],
      u[2] * v[0] - u[0] * v[2],
      u[0] * v[1] - u[1] * v[0]
    ];
  }

  vectorMagnitude(u) {
    return Math.sqrt(u.reduce((sum, val) => sum + val * val, 0));
  }

  vectorAngle(u, v) {
    let dot = this.vectorDot(u, v);
    let magU = this.vectorMagnitude(u);
    let magV = this.vectorMagnitude(v);
    if (magU === 0 || magV === 0) return 0;
    let rad = Math.acos(Math.max(-1, Math.min(1, dot / (magU * magV))));
    return rad * (180 / Math.PI); // Degrees
  }
}

// Global Export
window.gundammaMatrixEngine = new GundammaMatrixEngine();
