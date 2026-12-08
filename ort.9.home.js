// werte.loesen.js // 9.ort · SELBER KERN · NUR SILBER + ZOOM ANDERS
// FORM ZU -> ENTER -> ENTER.IN -> BOOT -> QYC ACTIVATE
"use strict";

// werte.loesen.js
// SILBER = WERT · ZOOM = ° % ² ³ µ
const WERTE = {
  silber: "WERT", zoom: "° % ² ³ µ", name: "werte.loesen",
  formZu: true, enter: false, enterIn: false, boot: false, qyc: false,
  // ° = GRAD = Kreis
  grad: {
    kreis: 360,
    zuProzent(g){ return g / 360 * 100; },
    zuStufe(g){ return g / 9; },
    // 729° = 2 Kreise + 9°
    zerlegen(g){ return { kreise: Math.floor(g / 360), rest: g % 360 }; }
  },
  // % = ANTEIL von 100
  prozent: {
    a: 33, b: 66, c: 99, ern: 198,
    von(p, ganzes){ return p / 100 * ganzes; },
    zu(wert, ganzes){ return wert / ganzes * 100; },
    ernRechnen(){ return this.a + this.b + this.c; } // 198
  },
  // ² = HOCH 2, ³ = HOCH 3
  hoch: {
    hoch2(x){ return x * x; },
    hoch3(x){ return x * x * x; },
    kette3: [3, 9, 27, 81, 243, 729]
  },
  // µ = SLIDEN = 1 Schritt = x 3
  mue: {
    faktor: 3,
    sliden(x){ return x * 3; },
    slidenKette: [3, 9, 27, 81, 243, 729, 3]
  },
  // WERT -> WERTENDER -> WERTETER -> WERTETERETEREM
  wertStufe: {
    wert(x){ return { stufe: "WERT", wert: x, zeuge: false }; },
    wertender(x){ return { stufe: "WERTENDER", wert: x, gemessen: true }; },
    werteter(x){ return { stufe: "WERTETER", wert: x, gemessen: true, geprueft: true }; },
    wertetereterem(x){ return { stufe: "WERTETERETEREM", wert: x, gemessen: true, geprueft: true, genutzt: true, beweis: true, gegeben: true }; }
  },
  // Alles in 1x lösen, nur nach ENTER.IN
  loesen(wert){
    if(!this.enterIn) return "HALT · erst ENTER.IN";
    return {
      wert: wert,
      grad: this.grad.zerlegen(wert),
      gradProzent: this.grad.zuProzent(wert),
      prozentVon729: this.prozent.von(66, 729),
      hoch2: this.hoch.hoch2(wert),
      hoch3: this.hoch.hoch3(wert),
      mue1: this.mue.sliden(wert),
      stufe: "WERT -> WERTENDER -> WERTETER -> WERTETERETEREM"
    };
  },
  doo(){ this.enter = true; return "ENTER = DOO = DA"; },
  door(){ if(!this.enter) return "HALT · erst ENTER"; this.enterIn = true; return "ENTER.IN = DOOR = DA"; },
  bootQ(){ if(!this.enterIn) return "HALT · erst ENTER.IN"; this.boot = true; return "BOOT = Q.BOOT.IN = DA"; },
  qycActivate(){ if(!this.boot) return "HALT · erst BOOT"; this.qyc = true; return "QYC = ACTIVATE = DA"; }
};
