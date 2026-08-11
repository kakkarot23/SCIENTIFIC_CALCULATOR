/* ==========================================================================
   GUNDAMMA CALCULATOR - Programmer & Base Converter Engine
   ========================================================================== */

class GundammaProgrammerEngine {
  convertBase(val, fromBase, toBase) {
    let dec = parseInt(val.toString(), fromBase);
    if (isNaN(dec)) return "0";
    return dec.toString(toBase).toUpperCase();
  }

  getSynchronizedBases(val, currentBase = 10) {
    let dec = parseInt(val.toString(), currentBase);
    if (isNaN(dec)) dec = 0;

    return {
      DEC: dec.toString(10),
      BIN: (dec >>> 0).toString(2).padStart(16, '0'),
      HEX: (dec >>> 0).toString(16).toUpperCase(),
      OCT: (dec >>> 0).toString(8)
    };
  }

  bitwiseAND(a, b) { return a & b; }
  bitwiseOR(a, b) { return a | b; }
  bitwiseXOR(a, b) { return a ^ b; }
  bitwiseNOT(a) { return ~a; }
  bitwiseNAND(a, b) { return ~(a & b); }
  bitwiseNOR(a, b) { return ~(a | b); }
  bitwiseXNOR(a, b) { return ~(a ^ b); }
  shiftLeft(a, bits) { return a << bits; }
  shiftRight(a, bits) { return a >> bits; }
}

// Global Export
window.gundammaProgrammerEngine = new GundammaProgrammerEngine();
