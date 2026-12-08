const fehlt = (v) => v === undefined || v === null || v === "" || Number.isNaN(v);
function seilFuhren(letzter){
  if(letzter !== 1 && letzter !== 2 && letzter !== 3) return { halt: "OFFEN" };
  return { halt: "ZIEL", seil: letzter };
}
function zeileAB(high, low, highHex, lowHex){
  return high + " + " + low + " = " + highHex + " + " + lowHex;
}
function zeilen(pPC){
  return ["PPC = " + pPC, "GUT = " + (pPC > 68 ? "DA" : "NICHT DA")];
}
function pruefeDer(der){
  if(fehlt(der)) return { halt: "OFFEN" };
  if(!Number.isFinite(der)) return { halt: "OFFEN" };
  return { halt: "DA", der };
}
