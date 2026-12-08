// sliden.js — PALAISE v2.0
// Eine Wahrheit: VOLL. KURZ ist Ableitung.
const VOLL = [3, 9, 27, 81, 243, 729, 3];
const KURZ = VOLL.filter((v) => v !== 27 && v !== 243); // [3,9,81,729,3]
function sliden(kette, idx){
  // sliden = 3^k -> 3^(k+1), ein Schritt, kein Sprung ins Leere
  return { wert: kette[(idx + 1) % kette.length], idx: (idx + 1) % kette.length };
}
