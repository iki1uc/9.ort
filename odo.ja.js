// 1. !der blockt 0 -> behoben
const fehlt = (v) => v === undefined || v === null || v === "" || Number.isNaN(v);

// 2+3. seilFuhren halt=ZIEL bei ungültigem + letzter nicht validiert -> behoben
function seilFuhren(letzter){
  if(letzter !== 1 && letzter !== 2 && letzter !== 3) return { halt: "OFFEN" };
  // erst hier weiter, sonst kein ZIEL
  return { halt: "ZIEL", seil: letzter };
}

// 4. "A + B" fest -> behoben, high/low werden eingesetzt
function zeileAB(high, low, highHex, lowHex){
  return high + " + " + low + " = " + highHex + " + " + lowHex;
}

// 5. ppc und gut in einer Zeile -> behoben, getrennt
function zeilen(pPC){
  const zeilePPC = "PPC = " + pPC;
  const zeileGUT = "GUT = " + (pPC > 68 ? "DA" : "NICHT DA");
  return [zeilePPC, zeileGUT];
}

// 6. kein NaN-Check -> behoben
function pruefeDer(der){
  if(fehlt(der)) return { halt: "OFFEN" };
  if(!Number.isFinite(der)) return { halt: "OFFEN" };
  return { halt: "DA", der };
}
