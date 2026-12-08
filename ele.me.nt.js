// ele.me.nt.js
// SILBER = 2 · ZOOM = 2 · ELEMENT = Feld aus ATOM, Funktion bleibt
const ELEMENT = {
  silber: 2, zoom: 2, name: "ele.me.nt",
  formZu: true, enter: false, enterIn: false, boot: false, qyc: false,
  doo(){ this.enter = true; return "ENTER = DOO = DA"; },
  door(){ if(!this.enter) return "HALT · erst ENTER"; this.enterIn = true; return "ENTER.IN = DOOR = DA"; },
  bootQ(){ if(!this.enterIn) return "HALT · erst ENTER.IN"; this.boot = true; return "BOOT = Q.BOOT.IN = DA"; },
  qycActivate(){ if(!this.boot) return "HALT · erst BOOT"; this.qyc = true; return "QYC = ACTIVATE = DA"; }
  // ELEMENT -> FELD : Funktion bleibt, nur Form wird Feld
};
