/* ==========================================================================
   GUNDAMMA CALCULATOR - Applied Science Engine (Finance, Chemistry, Bio, Engineering)
   ========================================================================== */

class GundammaAppliedScienceEngine {
  // --- 1. FINANCIAL CALCULATORS ---
  calculateEMI(principal, annualRate, tenureYears) {
    let r = annualRate / 12 / 100;
    let n = tenureYears * 12;
    if (r === 0) return { emi: principal / n, totalPayment: principal, totalInterest: 0 };
    let emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    let totalPayment = emi * n;
    let totalInterest = totalPayment - principal;
    return { emi, totalPayment, totalInterest, n };
  }

  calculateCompoundInterest(principal, rate, years, nTimes = 12) {
    let r = rate / 100;
    let amount = principal * Math.pow(1 + r / nTimes, nTimes * years);
    let interest = amount - principal;
    return { amount, interest };
  }

  calculateSIP(monthlyInvestment, rate, years) {
    let i = rate / 12 / 100;
    let n = years * 12;
    let maturityValue = monthlyInvestment * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    let totalInvested = monthlyInvestment * n;
    let estimatedReturns = maturityValue - totalInvested;
    return { maturityValue, totalInvested, estimatedReturns };
  }

  calculateCAGR(initialVal, finalVal, years) {
    let cagr = (Math.pow(finalVal / initialVal, 1 / years) - 1) * 100;
    return cagr;
  }

  // --- 2. CHEMISTRY CALCULATOR ---
  getAtomicWeights() {
    return {
      H: 1.008, He: 4.0026, Li: 6.94, Be: 9.0122, B: 10.81, C: 12.011, N: 14.007,
      O: 15.999, F: 18.998, Ne: 20.180, Na: 22.990, Mg: 24.305, Al: 26.982, Si: 28.085,
      P: 30.974, S: 32.06, Cl: 35.45, K: 39.098, Ca: 40.078, Fe: 55.845, Cu: 63.546,
      Zn: 65.38, Ag: 107.87, Au: 196.97, I: 126.90, Br: 79.904
    };
  }

  calculateMolarMass(formula) {
    let weights = this.getAtomicWeights();
    let regex = /([A-Z][a-z]?)(?:(\d+))?|\((.*?)\)(?:(\d+))?/g;
    let totalMass = 0;
    let match;

    const parseSub = (str) => {
      let mass = 0;
      let subRegex = /([A-Z][a-z]?)(?:(\d+))?/g;
      let m;
      while ((m = subRegex.exec(str)) !== null) {
        let element = m[1];
        let count = parseInt(m[2] || 1);
        mass += (weights[element] || 0) * count;
      }
      return mass;
    };

    while ((match = regex.exec(formula)) !== null) {
      if (match[3]) {
        // Parentheses group e.g. (OH)2
        let groupMass = parseSub(match[3]);
        let multiplier = parseInt(match[4] || 1);
        totalMass += groupMass * multiplier;
      } else if (match[1]) {
        let element = match[1];
        let count = parseInt(match[2] || 1);
        totalMass += (weights[element] || 0) * count;
      }
    }
    return totalMass;
  }

  calculatepH(hConcentration) {
    let pH = -Math.log10(hConcentration);
    let pOH = 14 - pH;
    return { pH, pOH };
  }

  calculateDilution(c1, v1, c2, v2) {
    if (!c2) return (c1 * v1) / v2; // returns C2
    if (!v2) return (c1 * v1) / c2; // returns V2
    if (!c1) return (c2 * v2) / v1; // returns C1
    return (c2 * v2) / c1; // returns V1
  }

  // --- 3. BIOLOGY & BIOINFORMATICS ---
  dnaReverseComplement(seq) {
    let s = seq.toUpperCase();
    let comp = { 'A': 'T', 'T': 'A', 'G': 'C', 'C': 'G' };
    return s.split('').reverse().map(base => comp[base] || base).join('');
  }

  dnaToRna(seq) {
    return seq.toUpperCase().replace(/T/g, 'U');
  }

  calculateGCPercentage(seq) {
    let s = seq.toUpperCase();
    let gc = (s.match(/[GC]/g) || []).length;
    return (gc / s.length) * 100;
  }

  translateCodon(rnaSeq) {
    const codonTable = {
      'AUG': 'M', 'UUU': 'F', 'UUC': 'F', 'UUA': 'L', 'UUG': 'L',
      'UCU': 'S', 'UCC': 'S', 'UCA': 'S', 'UCG': 'S', 'UAU': 'Y',
      'UAC': 'Y', 'UAA': '*', 'UAG': '*', 'UGA': '*', 'UGU': 'C',
      'UGC': 'C', 'UGG': 'W', 'CUU': 'L', 'CUC': 'L', 'CUA': 'L',
      'CUG': 'L', 'CCU': 'P', 'CCC': 'P', 'CCA': 'P', 'CCG': 'P',
      'CAU': 'H', 'CAC': 'H', 'CAA': 'Q', 'CAG': 'Q', 'CGU': 'R',
      'CGC': 'R', 'CGA': 'R', 'CGG': 'R', 'AUU': 'I', 'AUC': 'I',
      'AUA': 'I', 'ACU': 'T', 'ACC': 'T', 'ACA': 'T', 'ACG': 'T',
      'AAU': 'N', 'AAC': 'N', 'AAA': 'K', 'AAG': 'K', 'AGU': 'S',
      'AGC': 'S', 'AGA': 'R', 'AGG': 'R', 'GUU': 'V', 'GUC': 'V',
      'GUA': 'V', 'GUG': 'V', 'GCU': 'A', 'GCC': 'A', 'GCA': 'A',
      'GCG': 'A', 'GAU': 'D', 'GAC': 'D', 'GAA': 'E', 'GAG': 'E',
      'GGU': 'G', 'GGC': 'G', 'GGA': 'G', 'GGG': 'G'
    };
    let protein = '';
    for (let i = 0; i < rnaSeq.length - 2; i += 3) {
      let codon = rnaSeq.substring(i, i + 3).toUpperCase();
      let aa = codonTable[codon] || '?';
      if (aa === '*') break;
      protein += aa;
    }
    return protein;
  }

  // --- 4. ENGINEERING CALCULATORS ---
  ohmsLaw(v, i, r) {
    if (!v) return { V: i * r, label: "Voltage = I × R" };
    if (!i) return { I: v / r, label: "Current = V / R" };
    if (!r) return { R: v / i, label: "Resistance = V / I" };
  }

  resonantFrequency(L, C) {
    // f = 1 / (2 * pi * sqrt(L * C))
    return 1 / (2 * Math.PI * Math.sqrt(L * C));
  }
}

// Global Export
window.gundammaAppliedScienceEngine = new GundammaAppliedScienceEngine();
