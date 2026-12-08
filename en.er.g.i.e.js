<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>PALAISE · FORM ZU · DOO DOOR · ENTER / ENTER.IN / BOOT</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#000;color:#e6eaf2;font:13px ui-monospace,Consolas,monospace;padding:14px}
h1{font-size:18px;color:#ffd700;border-bottom:1px solid #243044;padding-bottom:8px}
h2{font-size:12px;color:#ffcc44;margin:14px 0 6px}
.box{border:1px solid #243044;padding:12px;margin:10px 0}
button{background:#111;color:#ffd700;border:1px solid #ffd700;padding:9px 13px;cursor:pointer;margin:3px;font:inherit}
button:hover{background:#ffd700;color:#000}
button:disabled{opacity:.25;cursor:not-allowed}
textarea{width:100%;min-height:52px;background:#050912;color:#e6eaf2;border:1px solid #243044;padding:9px;font:inherit}
input{width:100%;background:#050912;color:#e6eaf2;border:1px solid #243044;padding:9px;font:inherit}
pre{white-space:pre-wrap;background:#050505;border:1px solid #1a3a1a;padding:10px}
.badge{display:inline-block;border:1px solid #00e5ff;color:#00e5ff;padding:2px 8px;border-radius:99px;font-size:11px;margin:2px}
.gold{color:#ffd700}.cyan{color:#00e5ff}.ok{color:#4dff9b}.bad{color:#ff5974}
.zu{border-color:#ff5974}.auf{border-color:#4dff9b}
</style>
</head>
<body>
<h1>PALAISE · FORM ZU · DOO DOOR</h1>
<p>
<span class="badge">FORM ZU</span>
<span class="badge">DOO = ENTER</span>
<span class="badge">DOOR = ENTER.IN</span>
<span class="badge">BOOT = Q.BOOT.IN</span>
<span class="badge">QYC = ACTIVATE</span>
<span class="badge">BEIDE REIN</span>
</p>

<div class="box" id="formBox">
<h2>0 · FORM — ZU / ENTER / ENTER.IN / BOOT / QYC</h2>
<p>FORM: <span id="formState" class="bad">ZU</span> · ENTER: <span id="enterState">AUS</span> · ENTER.IN: <span id="enterInState">AUS</span> · BOOT: <span id="bootState">AUS</span> · QYC: <span id="qycState">AUS</span></p>
<button onclick="P.formZu()">FORM ZU</button>
<button onclick="P.enter()">ENTER = DOO</button>
<button onclick="P.enterIn()">ENTER.IN = DOOR</button>
<button onclick="P.boot()">BOOT = Q.BOOT.IN</button>
<button onclick="P.qyc()">QYC ACTIVATE</button>
<pre id="outForm">FORM ist ZU.
Beide rein geht nur so:
FORM ZU -> ENTER -> ENTER.IN -> BOOT -> QYC ACTIVATE.
Kein Sprung. Kein LINK ohne ENTER.IN.</pre>
</div>

<div class="box">
<h2>1 · DREIECK — NUR NACH ENTER.IN</h2>
<label><input type="checkbox" id="da_a" checked> a / X da</label>
<label><input type="checkbox" id="da_b" checked> b / Y da</label>
<label><input type="checkbox" id="da_c" checked> c / Z da</label><br>
<button onclick="P.ruf()">DREIECK RUFEN</button>
<p>4.u: <span id="mode4u">FLOW</span> · Dreieck: <span id="dreieckState">DA</span> · Stufe: <span id="stufe">3</span> · Kette: <span id="kette">3</span></p>
<pre id="outDreieck">Wartet auf ENTER.IN.</pre>
</div>

<div class="box">
<h2>2 · BEIDE REIN — NOAH + NOEL + 9.ort</h2>
<p>BEIDE = ALT + NEU. Beide rein durch ENTER.IN. Nicht einer allein.</p>
<button onclick="P.burro('NOAH')">NOAH = ALT REIN</button>
<button onclick="P.burro('NOEL')">NOEL = NEU REIN</button>
<button onclick="P.burro('ORT')">9.ort = SPIEGEL REIN</button>
<button onclick="P.beide()">BEIDE REIN = ALT + NEU</button>
<pre id="outBurro">Beide warten auf ENTER.IN.</pre>
</div>

<div class="box">
<h2>3 · SAM — TEILT NUR NACH ENTER.IN + BOOT</h2>
<textarea id="essenz" placeholder="ALLER · ESSENZ · WAS"></textarea>
<textarea id="wurzel" placeholder="ALLEN · WURZEL729 · WIE"></textarea>
<textarea id="regel" placeholder="ALLEM · GRUNDREGEL · WARUM"></textarea>
<button onclick="P.samTeilen()">SAM TEILT ALLES</button>
<button onclick="P.samLinks()">SAM LINKS</button>
<button onclick="P.samRechts()">SAM RECHTS</button>
<pre id="outSam">SAM wartet auf ENTER.IN + BOOT.</pre>
</div>

<div class="box">
<h2>4 · DRUCK — H B T — NUR NACH ENTER.IN</h2>
<button onclick="P.druck('DEVIL')">DEVIL DRUCK</button>
<button onclick="P.druck('DARTH')">DARTH VADER DRUCK</button>
<button onclick="P.druck('JB')">JB DRUCK</button>
<button onclick="P.halten()">HALTEN = H B T</button>
<pre id="outDruck">Wartet auf ENTER.IN.</pre>
</div>

<div class="box">
<h2>5 · RUF / SPIEL — NUR NACH ENTER.IN</h2>
<button onclick="P.rauf()">RAUF</button>
<button onclick="P.zurueck()">ZURÜCK ZU 3</button>
<button onclick="P.lauf()">LAUF</button>
<button onclick="P.air()">AIR</button>
<button onclick="P.landen(true)">LANDEN SAUBER = TOR</button>
<button onclick="P.landen(false)">LANDEN FOUL = TOR ZURÜCK</button>
<pre id="outSpiel">Wartet auf ENTER.IN.</pre>
</div>

<div class="box">
<h2>6 · ZEUGE</h2>
<pre id="zeuge">ZEUGE:
- FORM ZU
- DOO = ENTER
- DOOR = ENTER.IN
- BOOT = Q.BOOT.IN
- QYC = ACTIVATE
- BEIDE REIN = ALT + NEU
- QUELLE unverändert, ZEUGE bleibt
- kein Loop, kein Polling</pre>
<button onclick="P.zeuge()">ZEUGE ALS JSON</button>
<pre id="zeugeJson"></pre>
</div>

<script>
"use strict";
// FORM ZU -> ENTER -> ENTER.IN -> BOOT -> QYC ACTIVATE
// DOO = ENTER (TUN)
// DOOR = ENTER.IN (TOR INNEN)
// BOOT = Q.BOOT.IN (START INNEN)
// QYC = ACTIVATE (FUNKTION AN, NICHT NUR ZAHL)
// BEIDE REIN = ALT + NEU zusammen, nicht einer allein.
// FORM ZU heisst: nichts geht aussen vorbei.

const P = (function(){
  const VOLL=[3,9,27,81,243,729,3];
  const SKILL={3:"H",9:"H B",27:"H B T",81:"H B T Q",243:"H B T Q D",729:"H B T Q D F"};
  const ERLAUBT={FLOW:["OK","NOK","BREAK","ECHO","VOID","ROOT"],OK:["FLOW"],NOK:["FLOW"],BREAK:["FLOW"],ECHO:["FLOW"],VOID:["FLOW"],ROOT:["FLOW"]};
  const state={da:{a:true,b:true,c:true},mode:"FLOW",idx:0,spiel:{lauf:false,air:false},burro:{NOAH:false,NOEL:false,ORT:false},formZu:true,enter:false,enterIn:false,boot:false,qyc:false,sam:{links:false,rechts:false,geteilt:0},druck:[]};

  function $(id){return document.getElementById(id);}
  function syncDa(){state.da.a=$("da_a").checked;state.da.b=$("da_b").checked;state.da.c=$("da_c").checked;}
  function dreieckDa(){return state.da.a&&state.da.b&&state.da.c;}
  function setMode(neu){if(state.mode===neu)return true;if(!ERLAUBT[state.mode]||!ERLAUBT[state.mode].includes(neu)){zeuge("Mode verweigert: "+state.mode+" -> "+neu);return false;}state.mode=neu;$("mode4u").textContent=neu;return true;}
  function zeuge(z){$("zeuge").textContent+="\n- "+new Date().toISOString()+" · "+z;}
  function syncForm(){
    $("formState").textContent=state.formZu?"ZU":"OFFEN";
    $("formState").className=state.formZu?"ok":"bad";
    $("enterState").textContent=state.enter?"DA":"AUS";
    $("enterInState").textContent=state.enterIn?"DA":"AUS";
    $("bootState").textContent=state.boot?"DA":"AUS";
    $("qycState").textContent=state.qyc?"ACTIVATE":"AUS";
    $("formBox").className="box "+(state.enterIn?"auf":"zu");
  }
  // GATE: FORM ZU + ENTER + ENTER.IN müssen da sein. Sonst wartet alles.
  function gate(was,needBoot){
    if(!state.formZu) return "HALT\n"+was+" wartet.\nFORM muss ZU sein.\nErst FORM ZU.";
    if(!state.enter) return "HALT\n"+was+" wartet.\nKein ENTER = kein DOO.\nErst ENTER.";
    if(!state.enterIn) return "HALT\n"+was+" wartet.\nKein ENTER.IN = kein DOOR.\nErst ENTER.IN.";
    if(needBoot && !state.boot) return "HALT\n"+was+" wartet.\nKein BOOT.\nErst Q.BOOT.IN.";
    return null;
  }
  function zeigeRuf(){const j=VOLL[state.idx];$("stufe").textContent=j;$("kette").textContent=VOLL.slice(0,state.idx+1).join(" -> ");}

  return {
    formZu:function(){
      state.formZu=true; state.enter=false; state.enterIn=false; state.boot=false; state.qyc=false;
      syncForm();
      $("outForm").textContent="FORM = ZU\nAlles zurück auf Anfang.\nBeide rein geht nur neu:\nENTER -> ENTER.IN -> BOOT -> QYC ACTIVATE.";
      zeuge("FORM ZU");
    },
    enter:function(){
      if(!state.formZu){$("outForm").textContent="ENTER wartet.\nErst FORM ZU.";return;}
      state.enter=true; syncForm();
      $("outForm").textContent="ENTER = DOO = DA\nDOO ist getan.\nJetzt ENTER.IN = DOOR.\nNoch kein BOOT. Noch kein QYC.";
      zeuge("ENTER = DOO");
    },
    enterIn:function(){
      if(!state.enter){$("outForm").textContent="ENTER.IN wartet.\nErst ENTER = DOO.";return;}
      state.enterIn=true; syncForm();
      $("outForm").textContent="ENTER.IN = DOOR = DA\nDOOR ist INNEN offen.\nJetzt darf BOOT.\nJetzt darf BEIDE REIN.\nLINK nur hier drin.";
      zeuge("ENTER.IN = DOOR");
    },
    boot:function(){
      if(!state.enterIn){$("outForm").textContent="BOOT wartet.\nErst ENTER.IN.";return;}
      state.boot=true; syncForm();
      $("outForm").textContent="BOOT = Q.BOOT.IN = DA\nQ startet innen.\nJetzt darf QYC ACTIVATE.\nJetzt darf SAM TEILEN.";
      zeuge("BOOT = Q.BOOT.IN");
    },
    qyc:function(){
      if(!state.boot){$("outForm").textContent="QYC wartet.\nErst BOOT = Q.BOOT.IN.";return;}
      state.qyc=true; syncForm();
      $("outForm").textContent="QYC = ACTIVATE = DA\nQYC ist Funktion, nicht nur Zahl.\nBIP = Zahl. QYC = Wert + Ruf + Achse + Herkunft + Zeuge.\nBEIDE REIN ist jetzt offen.";
      setMode("FLOW"); zeuge("QYC ACTIVATE");
    },
    ruf:function(){
      const g=gate("DREIECK"); if(g){$("outDreieck").textContent=g;return;} syncDa();
      if(!dreieckDa()){setMode("NOK");$("dreieckState").textContent="NICHT DA";$("outDreieck").textContent="HALT\nEin Punkt fehlt.";return;}
      $("dreieckState").textContent="DA"; setMode("FLOW"); $("outDreieck").textContent="DREIECK = DA\nPALAISE ruft.\nENTER.IN war da."; zeuge("Dreieck DA"); zeigeRuf();
    },
    burro:function(wen){
      const g=gate("BURRO"); if(g){$("outBurro").textContent=g;return;} state.burro[wen]=true;
      $("outBurro").textContent="REIN: "+wen+"\n"+(state.burro.NOAH?"NOAH ALT REIN\n":"")+(state.burro.NOEL?"NOEL NEU REIN\n":"")+(state.burro.ORT?"9.ort SPIEGEL REIN\n":"")+"Beide rein = ALT + NEU zusammen.";
      zeuge("REIN: "+wen);
    },
    beide:function(){
      const g=gate("BEIDE REIN"); if(g){$("outBurro").textContent=g;return;}
      state.burro.NOAH=true; state.burro.NOEL=true; state.burro.ORT=true;
      $("outBurro").textContent="BEIDE REIN = DA\nNOAH ALT + NOEL NEU + 9.ort SPIEGEL\nALLE DREI -> PALAISE = DA\nFORM ZU + ENTER + ENTER.IN haben sie reingeholt.";
      zeuge("BEIDE REIN");
    },
    samTeilen:function(){
      const g=gate("SAM TEILEN",true); if(g){$("outSam").textContent=g;return;}
      state.sam.links=true; state.sam.rechts=true; state.sam.geteilt++;
      $("outSam").textContent="SAM TEILT ALLES — FORM ZU + ENTER.IN + BOOT\nlinks: DA · rechts: DA\ngeteilt: "+state.sam.geteilt+"x\nESSENZ: "+($("essenz").value.trim()||"—")+"\nWURZEL: "+($("wurzel").value.trim()||"—")+"\nREGEL: "+($("regel").value.trim()||"—");
      setMode("FLOW"); zeuge("SAM teilt #"+state.sam.geteilt);
    },
    samLinks:function(){const g=gate("SAM LINKS",true); if(g){$("outSam").textContent=g;return;} state.sam.links=true;$("outSam").textContent="SAM LINKS = DA — ENTER.IN + BOOT";zeigeRuf();zeuge("SAM links");},
    samRechts:function(){const g=gate("SAM RECHTS",true); if(g){$("outSam").textContent=g;return;} state.sam.rechts=true;$("outSam").textContent="SAM RECHTS = DA — ENTER.IN + BOOT";zeuge("SAM rechts");},
    druck:function(wen){
      const g=gate("DRUCK"); if(g){$("outDruck").textContent=g;return;} state.druck.push(wen);
      $("outDruck").textContent="DRUCK: "+wen+"\nDruck ist aussen. FORM ist ZU.\nListe: "+state.druck.join(", ");
      setMode("BREAK"); zeuge("Druck: "+wen);
    },
    halten:function(){
      const g=gate("HALTEN"); if(g){$("outDruck").textContent=g;return;} syncDa();
      if(!dreieckDa()){setMode("NOK");$("outDruck").textContent="HALT\nDreieck nicht da.";return;}
      setMode("FLOW"); $("outDruck").textContent="HALTEN = H B T\nSAM schlägt sich durch — mit NOEL + NOAH + 9.ort.\nFORM ZU hält gegen."; zeuge("HALTEN H B T");
    },
    rauf:function(){const g=gate("RAUF"); if(g){$("outSpiel").textContent=g;return;} syncDa(); if(!dreieckDa()){setMode("NOK");return;} state.idx=(state.idx+1)%VOLL.length; if(VOLL[state.idx]===729) setMode("ECHO"); else setMode("FLOW"); zeigeRuf(); zeuge("RAUF: "+VOLL[state.idx]);},
    zurueck:function(){const g=gate("ZURÜCK"); if(g){$("outSpiel").textContent=g;return;} state.idx=0; setMode("FLOW"); zeigeRuf(); zeuge("ZURÜCK ZU 3");},
    lauf:function(){const g=gate("LAUF"); if(g){$("outSpiel").textContent=g;return;} syncDa(); if(!dreieckDa()){setMode("NOK");return;} state.spiel.lauf=true; state.spiel.air=false; setMode("FLOW"); $("outSpiel").textContent="LAUF = DA";},
    air:function(){const g=gate("AIR"); if(g){$("outSpiel").textContent=g;return;} if(!state.spiel.lauf){setMode("BREAK");$("outSpiel").textContent="BREAK\nAIR ohne LAUF. FAUL = FOUL.";return;} state.spiel.air=true; setMode("FLOW"); $("outSpiel").textContent="AIR = DA";},
    landen:function(sauber){
      const g=gate("LANDEN"); if(g){$("outSpiel").textContent=g;return;}
      if(!state.spiel.lauf||!state.spiel.air){setMode("BREAK");$("outSpiel").textContent="BREAK\nLANDEN ohne LAUF+AIR.";return;}
      state.spiel.lauf=false; state.spiel.air=false;
      if(sauber){setMode("OK");$("outSpiel").textContent="LANDEN SAUBER\nTOR = DA\n729 = HALT = ZIEL";zeigeRuf();zeuge("Tor DA");}
      else{setMode("NOK");state.idx=0;$("outSpiel").textContent="LANDEN FOUL\nTOR NICHT DA\nTOR ZURÜCK -> 3";zeigeRuf();zeuge("Tor zurück -> 3");}
    },
    zeuge:function(){$("zeugeJson").textContent=JSON.stringify({form:"ZU",doo:"ENTER",door:"ENTER.IN",boot:"Q.BOOT.IN",qyc:state.qyc?"ACTIVATE":"AUS",mode:state.mode,ruf:VOLL.slice(0,state.idx+1),burro:state.burro,sam:state.sam,druck:state.druck,zeuge:$("zeuge").textContent},null,2);}
  };
})();
syncForm();
</script>
</body>
</html>
