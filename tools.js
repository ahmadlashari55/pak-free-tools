/* Pak Free Tools — shared helpers + English-Urdu dictionary + Roman Urdu map.
   All processing is in the browser. Translation API is only called for the
   English-to-Urdu tool; everything else works fully offline. */
function copyText(id, btn){
  var el = document.getElementById(id);
  var text = el ? (el.value !== undefined ? el.value : el.innerText) : "";
  if(!text || !text.trim()){ showToast("Pehle kuch likhein / result aane dein"); return; }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(function(){ showToast("Copy ho gaya!"); }).catch(function(){ fallbackCopy(text); });
  } else fallbackCopy(text);
}
function fallbackCopy(text){
  var ta=document.createElement("textarea"); ta.value=text; document.body.appendChild(ta);
  ta.select(); try{ document.execCommand("copy"); showToast("Copy ho gaya!"); }catch(e){ showToast("Copy nahi hua, text select karke copy karein"); }
  document.body.removeChild(ta);
}
function showToast(msg){
  var t=document.getElementById("toast"); if(!t){ t=document.createElement("div"); t.id="toast"; t.className="toast"; document.body.appendChild(t); }
  t.textContent=msg; t.style.display="block"; setTimeout(function(){ t.style.display="none"; },2200);
}

/* ---- English -> Urdu dictionary: 240+ common words (word, Urdu, Roman hint) ---- */
var EN_UR = {
"hello":"سلام","hi":"سلام","salam":"سلام","good":"اچھا","morning":"صبح","afternoon":"دوپہر","evening":"شام","night":"رات",
"thank you":"شکریہ","thanks":"شکریہ","please":"براہ کرم","sorry":"معاف کیجیے","welcome":"خوش آمدید","yes":"جی ہاں","no":"نہیں",
"love":"محبت","friend":"دوست","friendship":"دوستی","family":"خاندان","mother":"ماں","father":"باپ","brother":"بھائی","sister":"بہن",
"son":"بیٹا","daughter":"بیٹی","child":"بچہ","children":"بچے","man":"آدمی","woman":"عورت","boy":"لڑکا","girl":"لڑکی","people":"لوگ",
"water":"پانی","food":"کھانا","rice":"چاول","bread":"روٹی","tea":"چائے","milk":"دودھ","sugar":"چینی","salt":"نمک",
"house":"گھر","home":"گھر","school":"اسکول","teacher":"استاد","student":"طالب علم","book":"کتاب","pen":"قلم","paper":"کاغذ",
"money":"پیسہ","work":"کام","job":"نوکری","time":"وقت","today":"آج","tomorrow":"کل","yesterday":"کل","now":"اب","later":"بعد میں",
"happy":"خوش","sad":"اداس","beautiful":"خوبصورت","good morning":"صبح بخیر","good night":"شب بخیر","how are you":"آپ کیسے ہیں",
"i":"میں","you":"آپ","he":"وہ","she":"وہ","we":"ہم","they":"وہ","my":"میرا","your":"آپ کا","his":"اس کا","her":"اس کی","our":"ہمارا",
"and":"اور","or":"یا","but":"لیکن","with":"ساتھ","without":"بغیر","for":"کے لیے","from":"سے","to":"کو","in":"میں","on":"پر","of":"کا",
"is":"ہے","are":"ہیں","am":"ہوں","was":"تھا","were":"تھے","will":"ہوگا","can":"سکتا ہے","do":"کرو","go":"جاؤ","come":"آؤ",
"eat":"کھاؤ","drink":"پیو","sleep":"سوؤ","wake":"جاگو","read":"پڑھو","write":"لکھو","listen":"سنو","speak":"بولو","see":"دیکھو",
"help":"مدد","life":"زندگی","world":"دنیا","country":"ملک","pakistan":"پاکستان","city":"شہر","village":"گاؤں","road":"سڑک",
"car":"گاڑی","bus":"بس","train":"ٹرین","phone":"فون","mobile":"موبائل","computer":"کمپیوٹر","internet":"انٹرنیٹ","website":"ویب سائٹ",
"health":"صحت","doctor":"ڈاکٹر","hospital":"ہسپتال","medicine":"دوا","sick":"بیمار","pain":"درد","heart":"دل","mind":"دماغ",
"god":"اللہ","allah":"اللہ","prayer":"نماز","mosque":"مسجد","quran":"قرآن","islam":"اسلام","muslim":"مسلمان","ramadan":"رمضان",
"peace":"امن","hope":"امید","faith":"ایمان","truth":"سچ","lie":"جھوٹ","right":"صحیح","wrong":"غلط","big":"بڑا","small":"چھوٹا",
"new":"نیا","old":"پرانا","hot":"گرم","cold":"ٹھنڈا","fast":"تیز","slow":"آہستہ","easy":"آسان","hard":"مشکل","strong":"مضبوط",
"day":"دن","week":"ہفتہ","month":"مہینہ","year":"سال","hour":"گھنٹہ","minute":"منٹ","second":"سیکنڈ",
"january":"جنوری","february":"فروری","march":"مارچ","april":"اپریل","may":"مئی","june":"جون","july":"جولائی","august":"اگست","september":"ستمبر","october":"اکتوبر","november":"نومبر","december":"دسمبر",
"monday":"پیر","tuesday":"منگل","wednesday":"بدھ","thursday":"جمعرات","friday":"جمعہ","saturday":"ہفتہ","sunday":"اتوار",
"one":"ایک","two":"دو","three":"تین","four":"چار","five":"پانچ","six":"چھ","seven":"سات","eight":"آٹھ","nine":"نو","ten":"دس",
"red":"لال","blue":"نیلا","green":"سبز","yellow":"پیلا","white":"سفید","black":"کالا","orange":"نارنجی","pink":"گلابی",
"sun":"سورج","moon":"چاند","star":"ستارہ","sky":"آسمان","earth":"زمین","sea":"سمندر","river":"دریا","mountain":"پہاڑ","tree":"درخت","flower":"پھول",
"bird":"پرندہ","cat":"بلی","dog":"کتا","fish":"مچھلی","horse":"گھوڑا","cow":"گائے","goat":"بکری","chicken":"مرغی",
"market":"بازار","shop":"دکان","price":"قیمت","cheap":"سستا","expensive":"مہنگا","buy":"خریدو","sell":"بیچو","free":"مفت",
"learn":"سیکھو","study":"پڑھائی","exam":"امتحان","result":"نتیجہ","pass":"پاس","fail":"فیل","success":"کامیابی","dream":"خواب",
"problem":"مسئلہ","solution":"حل","question":"سوال","answer":"جواب","name":"نام","age":"عمر","address":"پتہ","email":"ای میل",
"morning star":"صبح کا ستارہ","good luck":"نیک تمنائیں","congratulations":"مبارک ہو","eid mubarak":"عید مبارک","happy birthday":"سالگرہ مبارک",
"i love you":"میں تم سے محبت کرتا ہوں","how are you doing":"آپ کیسے ہیں","what is your name":"آپ کا نام کیا ہے","where are you from":"آپ کہاں سے ہیں",
"i am fine":"میں ٹھیک ہوں","thank you very much":"آپ کا بہت شکریہ","see you later":"بعد میں ملتے ہیں","take care":"اپنا خیال رکھیں",
"weather":"موسم","rain":"بارش","snow":"برف","wind":"ہوا","summer":"گرمی","winter":"سردی","spring":"بہار","autumn":"خزاں",
"kitchen":"باورچی خانہ","room":"کمرہ","door":"دروازہ","window":"کھڑکی","table":"میز","chair":"کرسی","bed":"بستر","bathroom":"غسل خانہ",
"clothes":"کپڑے","shoes":"جوتے","shirt":"قمیض","pants":"پتلون","hat":"ٹوپی","glasses":"عینک","watch":"گھڑی","key":"چابی",
"music":"موسیقی","song":"گانا","dance":"رقص","movie":"فلم","game":"کھیل","football":"فٹ بال","cricket":"کرکٹ","hockey":"ہاکی",
"knowledge":"علم","wisdom":"حکمت","patience":"صبر","kindness":"مہربانی","honesty":"ایمانداری","respect":"عزت","freedom":"آزادی","justice":"انصاف"
};
var EN_UR_ROMAN = {
"hello":"salam","hi":"salam","salam":"salam","good":"acha","morning":"subah","night":"raat","thank you":"shukriya","thank you very much":"aap ka bohat shukriya","thanks":"shukriya",
"please":"barah-e-karam","sorry":"maaf kijiye","welcome":"khush aamdeed","yes":"jee haan","no":"nahi","love":"mohabbat",
"friend":"dost","family":"khandan","mother":"maa","father":"baap","brother":"bhai","sister":"behen","water":"paani","food":"khana",
"house":"ghar","home":"ghar","school":"school","teacher":"ustad","student":"talib-e-ilm","book":"kitab","money":"paisa","work":"kaam",
"time":"waqt","today":"aaj","tomorrow":"kal","happy":"khush","sad":"udaas","beautiful":"khubsurat","good morning":"subah bakhair",
"good night":"shab bakhair","how are you":"aap kaise hain","life":"zindagi","world":"duniya","pakistan":"Pakistan","city":"shehar",
"health":"sehat","doctor":"doctor","god":"Allah","allah":"Allah","prayer":"namaz","mosque":"masjid","peace":"aman","hope":"umeed",
"day":"din","week":"hafta","month":"mahina","year":"saal","one":"aik","two":"do","three":"teen","red":"laal","green":"sabz",
"sun":"suraj","moon":"chaand","star":"sitara","sky":"aasman","tree":"darakht","flower":"phool","market":"bazaar","free":"muft"
};
/* Offline dictionary translate: tries longest phrases first, then single words.
   Phrases are replaced with a placeholder token (no spaces inside) before splitting. */
function dictionaryTranslate(text){
  var lower = " " + text.toLowerCase().replace(/[^a-z\s']/g," ").replace(/\s+/g," ").trim() + " ";
  var phrases = Object.keys(EN_UR).filter(function(k){ return k.indexOf(" ")>-1; }).sort(function(a,b){ return b.length-a.length; });
  var placeholders = {};
  phrases.forEach(function(p, i){
    var token = "\u0001P" + i + "\u0001";
    if(lower.indexOf(" "+p+" ")>-1){ lower = lower.split(" "+p+" ").join(" " + token + " "); placeholders[token]=EN_UR[p]; }
  });
  var parts = lower.trim().split(/\s+/).map(function(w){
    if(placeholders[w]) return placeholders[w];
    return EN_UR[w] || w;
  });
  return parts.join(" ");
}
function romanHintFor(text){
  var lower = text.toLowerCase().replace(/[^a-z\s']/g," ").replace(/\s+/g," ").trim();
  if(EN_UR_ROMAN[lower]) return EN_UR_ROMAN[lower];
  // longest phrases first, then single words
  var phrases = Object.keys(EN_UR_ROMAN).filter(function(k){ return k.indexOf(" ")>-1; }).sort(function(a,b){ return b.length-a.length; });
  var out = " " + lower + " ";
  var placeholders = {};
  phrases.forEach(function(p, i){
    var token = " P" + i + " ";
    if(out.indexOf(" "+p+" ")>-1){ out = out.split(" "+p+" ").join(token); placeholders["P"+i]=EN_UR_ROMAN[p]; }
  });
  return out.trim().split(/\s+/).map(function(w){ return placeholders[w] || EN_UR_ROMAN[w] || ""; }).filter(Boolean).join(" ");
}

/* ---- Roman Urdu -> Urdu ---- */
var ROMAN_WORDS = {
"salam":"سلام","assalam":"اسلام","alaikum":"علیکم","waalaikum":"وعلیکم","shukriya":"شکریہ","shukran":"شکریہ",
"mohabbat":"محبت","pyaar":"پیار","pyar":"پیار","dil":"دل","jaan":"جان","zindagi":"زندگی","dost":"دوست","dosti":"دوستی",
"khush":"خوش","khushi":"خوشی","udaas":"اداس","acha":"اچھا","acha":"اچھا","bura":"برا","sundar":"سندر","khubsurat":"خوبصورت",
"ghar":"گھر","paani":"پانی","khana":"کھانا","subah":"صبح","shaam":"شام","raat":"رات","din":"دن","aaj":"آج","kal":"کل","ab":"اب",
"maa":"ماں","baap":"باپ","bhai":"بھائی","behen":"بہن","beta":"بیٹا","beti":"بیٹی","bacha":"بچہ","larka":"لڑکا","larki":"لڑکی",
"allah":"اللہ","namaz":"نماز","masjid":"مسجد","quran":"قرآن","islam":"اسلام","muslim":"مسلمان","ramadan":"رمضان","eid":"عید",
"mubarak":"مبارک","sabr":"صبر","dua":"دعا","aman":"امن","umeed":"امید","imaan":"ایمان","sach":"سچ","jhoot":"جھوٹ",
"pakistan":"پاکستان","shehar":"شہر","gaaon":"گاؤں","bazaar":"بازار","dokan":"دکان","paisa":"پیسہ","kaam":"کام","waqt":"وقت",
"kitab":"کتاب","school":"اسکول","ustad":"استاد","doctor":"ڈاکٹر","sehat":"صحت","mohammad":"محمد","ahmad":"احمد","raza":"رضا",
"mein":"میں","tum":"تم","aap":"آپ","hum":"ہم","woh":"وہ","yeh":"یہ","mera":"میرا","meri":"میری","tera":"تیرا","teri":"تیری",
"aur":"اور","ya":"یا","lekin":"لیکن","saath":"ساتھ","baghair":"بغیر","se":"سے","ko":"کو","me":"میں","par":"پر","ka":"کا","ki":"کی","ke":"کے",
"hai":"ہے","hain":"ہیں","hoon":"ہوں","tha":"تھا","hoga":"ہوگا","karo":"کرو","jao":"جاؤ","aao":"آؤ","khao":"کھاؤ","peeyo":"پیو",
"sun":"سورج","chaand":"چاند","sitara":"ستارہ","aasman":"آسمان","zameen":"زمین","samandar":"سمندر","darya":"دریا","darakht":"درخت","phool":"پھول",
"laal":"لال","neela":"نیلا","sabz":"سبز","peela":"پیلا","safed":"سفید","kala":"کالا","bada":"بڑا","chota":"چھوٹا","naya":"نیا","purana":"پرانا",
"garam":"گرم","thanda":"ٹھنڈا","tez":"تیز","aasan":"آسان","mushkil":"مشکل","mazboot":"مضبوط","aik":"ایک","do":"دو","teen":"تین","chaar":"چار","paanch":"پانچ",
"kaisa":"کیسا","kahan":"کہاں","kab":"کب","kyun":"کیوں","kya":"کیا","kaun":"کون","kidhar":"کدھر","kaise":"کیسے","kaisa":"کیسا",
"shab":"شب","bakhair":"بخیر","bakhair":"بخیر","mashallah":"ماشاءاللہ","inshallah":"انشاءاللہ","alhamdulillah":"الحمدللہ","jazakallah":"جزاک اللہ",
"khuda":"خدا","hafiz":"حافظ","allah hafiz":"اللہ حافظ","khuda hafiz":"خدا حافظ","janab":"جناب","sahab":"صاحب","bhaijaan":"بھائی جان",
"chaye":"چائے","doodh":"دودھ","cheeni":"چینی","roti":"روٹی","chawal":"چاول","gosht":"گوشت","sabzi":"سبزی","phal":"پھل",
"gaari":"گاڑی","sadak":"سڑک","phone":"فون","mobile":"موبائل","computer":"کمپیوٹر","internet":"انٹرنیٹ","muhabbat":"محبت"
};
var ROMAN_LETTERS = { /* letter-by-letter fallback, approximate phonetic */
"a":"ا","b":"ب","c":"ک","d":"د","e":"ے","f":"ف","g":"گ","h":"ہ","i":"ی","j":"ج","k":"ک","l":"ل","m":"م","n":"ن","o":"و","p":"پ","q":"ق","r":"ر","s":"س","t":"ت","u":"و","v":"و","w":"و","x":"کس","y":"ی","z":"ز",
"ch":"چ","sh":"ش","gh":"غ","kh":"خ","th":"تھ","ph":"پھ","bh":"بھ","dh":"دھ","zh":"ژ","aa":"آ","ee":"ی","oo":"و","ai":"ے","au":"و","ay":"ے"
};
function romanToUrduWord(w){
  var lower=w.toLowerCase();
  if(ROMAN_WORDS[lower]) return ROMAN_WORDS[lower];
  var out="", i=0;
  while(i<lower.length){
    var two=lower.slice(i,i+2);
    if(ROMAN_LETTERS[two]){ out+=ROMAN_LETTERS[two]; i+=2; continue; }
    var one=lower[i];
    out+=ROMAN_LETTERS[one]||one; i++;
  }
  return out;
}
function romanToUrdu(text){
  return text.split(/(\s+)/).map(function(tok){
    if(/^\s+$/.test(tok)) return tok;
    var m=tok.match(/^([^A-Za-z]*)([A-Za-z]+)([^A-Za-z]*)$/);
    if(!m) return tok;
    return m[1]+romanToUrduWord(m[2])+m[3];
  }).join("");
}

/* ---- Shared pure calculators (also used by the new tool pages) ----
   Rates verified 29 Nov 2026. Bijli: NEPRA S.R.O. 279(I)/2026, 12 Feb 2026,
   "GoP applicable" residential table (NOT the higher NEPRA-determined rates).
   FFCA Rs 2.86 (S.R.O. 2353(I)/2026, 8 Dec 2026) aur QTA Rs 1.1948
   (S.R.O. 2356(I)/2026, 9 Dec 2026) Dec 2026–Feb 2027 bills par; lifeline exempt.
   Salary tax: FBR Tax Year 2026-27 slabs. All functions are pure so they can
   be tested with node; they touch no DOM. */
function pftRs(n){ return "Rs " + Math.round(n).toLocaleString("en-PK"); }
function pftBytes(n){ if(n<1024) return n+" B"; if(n<1048576) return (n/1024).toFixed(1)+" KB"; return (n/1048576).toFixed(2)+" MB"; }

var PFT_BIJLI_UNPROTECTED=[
 {max:100, rate:22.44, fixed:275},{max:200, rate:28.91, fixed:300},
 {max:300, rate:33.10, fixed:350},{max:400, rate:36.46, fixed:400},
 {max:500, rate:38.95, fixed:500},{max:600, rate:40.22, fixed:675},
 {max:700, rate:41.85, fixed:675},{max:Infinity, rate:47.20, fixed:675}];
function pftBijliCore(units, cat, kw, fca, qta, fc, nonFiler, dutyRate){
  units=Math.max(0, Math.floor(+units||0)); kw=Math.max(0,+kw||0);
  fca=+fca||0; qta=+qta||0; fc=+fc||0;
  /* Electricity duty provincial hai: K-Electric domestic 1.5% (ke.com.pk tariff page);
     Punjab DISCOs par domestic duty collection Jul 2025 se band report hui hai.
     dutyRate na diya jaye to purana behaviour (1.5%) barqarar rehta hai. */
  dutyRate=(dutyRate===undefined||dutyRate===null)?0.015:Math.max(0,+dutyRate||0);
  var warning="";
  if(cat==="protected" && units>200){ warning="Protected sirf 200 units tak hota hai (pichle 6 mahine me har mahine 200 ya kam). "+units+" units par aap unprotected hissab me aate hain."; cat="unprotected"; }
  if(cat==="lifeline" && units>100){ warning="Lifeline sirf 100 units tak hota hai. "+units+" units par aap unprotected hissab me aate hain."; cat="unprotected"; }
  var energy=0, fixedPerKw=0, breakdown=[];
  if(cat==="protected"){
    var first=Math.min(units,100), rest=units-first;
    energy=first*10.54+rest*13.01; fixedPerKw=units<=100?200:300;
    breakdown.push({label:"Pehle 100 units @ Rs 10.54",units:first,rate:10.54,amount:first*10.54});
    if(rest>0) breakdown.push({label:"101–200 units @ Rs 13.01",units:rest,rate:13.01,amount:rest*13.01});
  } else if(cat==="lifeline"){
    var rate=units<=50?3.95:7.74; energy=units*rate; fixedPerKw=0;
    breakdown.push({label:units+" units @ Rs "+rate.toFixed(2)+" (lifeline)",units:units,rate:rate,amount:energy});
  } else {
    var slab=PFT_BIJLI_UNPROTECTED[PFT_BIJLI_UNPROTECTED.length-1];
    for(var i=0;i<PFT_BIJLI_UNPROTECTED.length;i++){ if(units<=PFT_BIJLI_UNPROTECTED[i].max){ slab=PFT_BIJLI_UNPROTECTED[i]; break; } }
    energy=units*slab.rate; fixedPerKw=slab.fixed;
    breakdown.push({label:units+" units @ Rs "+slab.rate.toFixed(2)+" (unprotected — aik hi slab)",units:units,rate:slab.rate,amount:energy});
  }
  var fixed=fixedPerKw*kw;
  /* Lifeline consumers par FFCA, QTA aur FC surcharge nahi lagta
     (FFCA S.R.O. 2353(I)/2026 aur QTA S.R.O. 2356(I)/2026 ki exemptions) */
  var exempt=(cat==="lifeline");
  var fcaAmt=exempt?0:fca*units, qtaAmt=exempt?0:qta*units, fcAmt=exempt?0:fc*units;
  var subtotal=energy+fixed+fcaAmt+qtaAmt+fcAmt;
  var duty=dutyRate*energy, gst=0.18*subtotal, preTax=subtotal+duty+gst;
  var incomeTax=(nonFiler && preTax>=25000)?0.075*preTax:0;
  var total=preTax+incomeTax;
  return {units:units, cat:cat, kw:kw, energy:energy, fixedCharge:fixed, fixedPerKw:fixedPerKw,
    fcaAmt:fcaAmt, qtaAmt:qtaAmt, fcAmt:fcAmt, subtotal:subtotal, duty:duty, dutyRate:dutyRate, gst:gst,
    preTax:preTax, incomeTax:incomeTax, total:total, perUnit:units?total/units:0,
    breakdown:breakdown, warning:warning};
}
function pftBijli(units, cat, kw, fca, qta, fc, nonFiler, dutyRate){
  var r=pftBijliCore(units, cat, kw, fca, qta, fc, nonFiler, dutyRate);
  var next=pftBijliCore(units+1, cat, kw, fca, qta, fc, nonFiler, dutyRate);
  r.marginal=next.total-r.total; r.nextTotal=next.total;
  return r;
}

var PFT_TAX_SLABS=[
 {upto:600000, rate:0},{upto:1200000, rate:0.01},{upto:2200000, rate:0.11},
 {upto:3200000, rate:0.20},{upto:4100000, rate:0.25},{upto:5600000, rate:0.29},
 {upto:7000000, rate:0.32},{upto:Infinity, rate:0.35}];
function pftSalaryTax(annual){
  annual=Math.max(0,+annual||0); var slabs=[], prev=0, tax=0;
  for(var i=0;i<PFT_TAX_SLABS.length;i++){
    var s=PFT_TAX_SLABS[i], portion=Math.min(annual,s.upto)-prev;
    if(portion>0){ var t=portion*s.rate; slabs.push({from:prev,to:s.upto,portion:portion,rate:s.rate,tax:t}); tax+=t; }
    prev=s.upto; if(annual<=s.upto) break;
  }
  return {annual:annual, tax:tax, monthlyTax:tax/12, netAnnual:annual-tax,
    netMonthly:(annual-tax)/12, effective:annual?tax/annual*100:0, slabs:slabs};
}

function pftMarks(obtained, total){
  obtained=+obtained||0; total=+total||0;
  var pct=total>0?obtained/total*100:0;
  var grade = pct>=80?"A+":pct>=70?"A":pct>=60?"B":pct>=50?"C":pct>=40?"D":pct>=33?"E":"Fail";
  var division = pct>=60?"1st Division":pct>=45?"2nd Division":pct>=33?"3rd Division":"Fail";
  var nextBound = pct>=80?null:pct>=70?80:pct>=60?70:pct>=50?60:pct>=40?50:pct>=33?40:33;
  var needed = nextBound===null?0:Math.max(0, Math.ceil(total*nextBound/100-obtained));
  return {pct:pct, grade:grade, division:division, nextBound:nextBound, needed:needed};
}

var PFT_GRADE_POINTS={"A":4.0,"A-":3.7,"B+":3.3,"B":3.0,"B-":2.7,"C+":2.3,"C":2.0,"C-":1.7,"D+":1.3,"D":1.0,"F":0};
function pftCgpa(courses){
  var pts=0, cr=0;
  courses.forEach(function(c){ var p=PFT_GRADE_POINTS[c.grade]; if(p===undefined) p=0; var ch=Math.max(0,+c.credits||0); pts+=p*ch; cr+=ch; });
  var gpa=cr?pts/cr:0;
  var cls = gpa>=3.5?"Distinction / Dean's List level":gpa>=3.0?"Very Good":gpa>=2.5?"Good":gpa>=2.0?"Satisfactory":"Below 2.0 — probation risk";
  return {gpa:gpa, credits:cr, points:pts, classification:cls};
}

function pftWaNumber(raw){
  var d=(raw||"").replace(/\D/g,"");
  if(d.indexOf("00")===0) d=d.slice(2);
  if(d.charAt(0)==="0") d="92"+d.slice(1);
  else if(d.indexOf("92")!==0) d="92"+d;
  return d;
}
function pftWaLink(raw, msg){
  var d=pftWaNumber(raw);
  var url="https://wa.me/"+d+(msg?("?text="+encodeURIComponent(msg)):"");
  return {digits:d, valid:/^92\d{10}$/.test(d), url:url};
}

function pftAge(dobStr, onStr){
  var dob=new Date(dobStr+"T00:00:00"), on=onStr?new Date(onStr+"T00:00:00"):new Date();
  if(isNaN(dob.getTime())||isNaN(on.getTime())||on<dob) return null;
  var y=on.getFullYear()-dob.getFullYear(), m=on.getMonth()-dob.getMonth(), d=on.getDate()-dob.getDate();
  if(d<0){ m--; var prev=new Date(on.getFullYear(), on.getMonth(), 0); d+=prev.getDate(); }
  if(m<0){ y--; m+=12; }
  var totalDays=Math.floor((on-dob)/86400000);
  var nextB=new Date(on.getFullYear(), dob.getMonth(), dob.getDate());
  if(nextB<on) nextB=new Date(on.getFullYear()+1, dob.getMonth(), dob.getDate());
  var daysToB=Math.ceil((nextB-on)/86400000);
  return {years:y, months:m, days:d, totalDays:totalDays, daysToBirthday:daysToB, nextBirthday:nextB};
}

function pftCase(t, mode){
  t=t||"";
  if(mode==="upper") return t.toUpperCase();
  if(mode==="lower") return t.toLowerCase();
  if(mode==="title") return t.toLowerCase().replace(/\b[a-z]+/g, function(w){ return w.charAt(0).toUpperCase()+w.slice(1); });
  if(mode==="sentence") return t.toLowerCase().replace(/(^\s*[a-z]|[.!?]\s+[a-z])/g, function(m){ return m.toUpperCase(); });
  if(mode==="capitalized") return t.toLowerCase().replace(/(^|\s)[a-z]/g, function(m){ return m.toUpperCase(); });
  return t;
}

var PFT_SQFT={marla:272.25, kanal:5445, sqft:1, sqyd:9, acre:43560, murabba:1089000, sqm:10.7639};
function pftArea(v, from){
  var sqft=(+v||0)*(PFT_SQFT[from]||1), out={};
  for(var k in PFT_SQFT) out[k]=sqft/PFT_SQFT[k];
  return out;
}

var PFT_ONES=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"];
var PFT_TENS=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];
function pftTwoDigits(x){
  if(x<20) return PFT_ONES[x];
  var t=Math.floor(x/10), o=x%10;
  return PFT_TENS[t]+(o?"-"+PFT_ONES[o]:"");
}
function pftThreeDigits(x){
  var h=Math.floor(x/100), r=x%100;
  return (h?PFT_ONES[h]+" Hundred":"")+(h&&r?" ":"")+(r?pftTwoDigits(r):"");
}
function pftNumWords(n){
  n=Math.floor(Math.abs(+n||0));
  if(n===0) return "Zero";
  var crore=Math.floor(n/10000000), rem=n%10000000;
  var lakh=Math.floor(rem/100000); rem=rem%100000;
  var thousand=Math.floor(rem/1000), rest=rem%1000;
  var parts=[];
  if(crore) parts.push(pftThreeDigits(crore)+" Crore");
  if(lakh) parts.push(pftTwoDigits(lakh)+" Lakh");
  if(thousand) parts.push(pftTwoDigits(thousand)+" Thousand");
  if(rest) parts.push(pftThreeDigits(rest));
  return parts.join(" ");
}

/* ---- Shared image compression engine (binary-search quality, then downscale) ---- */
function pftLoadImage(file){
  return new Promise(function(res, rej){
    var url=URL.createObjectURL(file), img=new Image();
    img.onload=function(){ res({img:img, url:url}); };
    img.onerror=function(){ rej(new Error("Image load nahi hui")); };
    img.src=url;
  });
}
function pftEncode(img, w, h, fmt, q){
  return new Promise(function(res){
    var c=document.createElement("canvas"); c.width=w; c.height=h;
    c.getContext("2d").drawImage(img,0,0,w,h);
    c.toBlob(function(b){ res(b); }, fmt, q);
  });
}
async function pftCompressToTarget(file, targetBytes, opts){
  opts=opts||{};
  var loaded=await pftLoadImage(file), img=loaded.img;
  var w=img.naturalWidth, h=img.naturalHeight, orig=file.size;
  if(opts.maxWidth && w>opts.maxWidth){ var s=opts.maxWidth/w; w=Math.round(w*s); h=Math.round(h*s); }
  if(opts.maxHeight && h>opts.maxHeight){ var s2=opts.maxHeight/h; w=Math.round(w*s2); h=Math.round(h*s2); }
  var fmt=opts.format||(file.type==="image/png"?"image/png":"image/jpeg");
  var lo=5, hi=95, best=null;
  for(var i=0;i<8;i++){
    var mid=Math.round((lo+hi)/2);
    var b=await pftEncode(img,w,h,fmt,mid/100);
    if(!b) break;
    if(b.size<=targetBytes){ best={blob:b,quality:mid,width:w,height:h}; lo=mid+1; } else hi=mid-1;
    if(lo>hi) break;
  }
  var scale=1;
  while((!best || best.blob.size>targetBytes) && scale>0.3){
    scale*=0.85;
    var nw=Math.max(1,Math.round(w*scale)), nh=Math.max(1,Math.round(h*scale));
    var b2=await pftEncode(img,nw,nh,fmt,0.85);
    if(!b2) break;
    best={blob:b2,quality:85,width:nw,height:nh};
    if(b2.size<=targetBytes) break;
  }
  if(!best){ var fb=await pftEncode(img,w,h,fmt,0.05); best={blob:fb,quality:5,width:w,height:h}; }
  return {blob:best.blob, quality:best.quality, width:best.width, height:best.height,
    size:best.blob.size, originalSize:orig, savedPct:orig?Math.max(0,(orig-best.blob.size)/orig*100):0};
}
if(typeof module!=="undefined" && module.exports){
  module.exports={pftBijli:pftBijli, pftBijliCore:pftBijliCore, pftSalaryTax:pftSalaryTax,
    pftMarks:pftMarks, pftCgpa:pftCgpa, pftWaLink:pftWaLink, pftWaNumber:pftWaNumber,
    pftAge:pftAge, pftCase:pftCase, pftArea:pftArea, pftNumWords:pftNumWords,
    pftBytes:pftBytes, pftRs:pftRs};
}
