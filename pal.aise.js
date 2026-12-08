// pal.aise.js // PALAISE · Suite · SELBER KERN
// FORM ZU -> ENTER -> ENTER.IN -> BOOT -> QYC ACTIVATE -> BEIDE REIN
"use strict";

// pal.aise.js
// SILBER = 9 · ZOOM = 9 · PALAISE = 3 el burro, 1 Kern
const PALAISE = {
  silber: 9, zoom: 9, name: "palaise",
  formZu: true, enter: false, enterIn: false, boot: false, qyc: false,
  burro: {
    NOAH: { art: "ALT", ort: "links" },
    NOEL: { art: "NEU", ort: "rechts" },
    ORT9: { art: "SPIEGEL", ort: "mitte", ruf: "9.ort" }
  },
  sam: {
    schatten: ["links", "rechts"],
    teiltAlles: true,
    // SAM hält gegen DEVIL / DARTH VADER / JB — nur Verhalten, kein Name = keine Funktion
    halt(){ return "SAM TEILT · BEIDE REIN"; }
  },
  doo(){ this.enter = true; return "ENTER = DOO = DA"; },
  door(){ if(!this.enter) return "HALT · erst ENTER"; this.enterIn = true; return "ENTER.IN = DOOR = DA"; },
  bootQ(){ if(!this.enterIn) return "HALT · erst ENTER.IN"; this.boot = true; return "BOOT = Q.BOOT.IN = DA"; },
  qycActivate(){ if(!this.boot) return "HALT · erst BOOT"; this.qyc = true; return "QYC = ACTIVATE = DA · BEIDE REIN"; }
};
