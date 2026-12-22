/* Deutsch for India - data.js */
/* ---------- pronunciation breakdown (works for any new word you add) ---------- */
var VM={ie:'ee',ei:'ai',ai:'ai',ey:'ai',ay:'ai',eu:'oy',äu:'oy',au:'ow',aa:'ah',ee:'ay',oo:'oh'},SW='in an um mit bis das was es ab ob von bin hin man dem den im am ist und ich mich dich sich'.split(' ');
function syl(w){var t=[],m,re=/(ie|ei|ai|ey|ay|eu|äu|au|aa|ee|oo|[aeiouyäöü])|(sch|ch|ck|ng|ph|th|tz|qu|ß|[a-z])/g,vi=[],b=[0],k;
while((m=re.exec(w)))t.push({v:!!m[1],s:m[0]});
t.forEach(function(x,i){if(x.v)vi.push(i)});if(vi.length<2)return[w];
for(k=0;k<vi.length-1;k++){var a=vi[k],z=vi[k+1],n=z-a-1,cut=n?z-1:z,on=n?t[z-1].s:'';if(n>1&&t[z-2].s==='s'&&/^[tp]$/.test(on)){cut=z-2;on='s'+on}
while(cut-1>a&&/^(sch[rlmnwpt]|[bdfgkpt]r|[bfgkp]l|str|spr)$/.test(t[cut-1].s+on)){cut--;on=t[cut].s+on}b.push(cut)}
b.push(t.length);return b.slice(0,-1).map(function(s,i){return t.slice(s,b[i+1]).map(function(x){return x.s}).join('')})}
function stress(w,s){var n=s.length,m;if(n<2)return 0;
m=w.match(/^(ver|zer|ent|emp)/);if(m&&s[0]===m[1])return 1;
m=w.match(/^(be|ge|er)/);if(m&&n>2&&s[0]===m[1])return 1;
if(/ieren$/.test(w))return n-2;if(/(ität|ion)$/.test(w))return n-1;return 0}
function rs(s,nx,fi,last,n,st,pv){var o=s;
o=o.replace(/chs/g,'X').replace(/tsch/g,'&').replace(/sch/g,'#').replace(/ch/g,'%').replace(/ck/g,'k').replace(/ph/g,'F').replace(/th/g,'t').replace(/tz/g,'T').replace(/qu/g,'Q').replace(/ß|ss/g,'S').replace(/pf/g,'P');
if(fi)o=o.replace(/^sp/,'#p').replace(/^st/,'#t');
if(pv.slice(-1)!=='s')o=o.replace(/^s(?=[aeiouyäöü])/,'Z');
o=o.replace(/z/g,'T').replace(/w/g,'V').replace(/v/g,'F').replace(/j/g,'Y').replace(/x/g,'X');
if(/[aeiouyäöü]$/.test(pv))o=o.replace(/^h/,'');
var dh=/[aeiouyäöü]h/.test(o)||(/^h/.test(nx)&&/[aeiouyäöü]$/.test(s));o=o.replace(/([aeiouyäöü])h/g,'$1');
var ig=last&&/i[g%#]$/.test(o);if(last)o=o.replace(/ig$/,'i%');
if(last||/^[^aeiouyäöü]/.test(nx))o=o.replace(/b$/,'p').replace(/d$/,'t').replace(/([^n])g$/,'$1k');
if(last&&n>1)o=o.replace(/er$/,'@');
var tc=(o.match(/[^aeiouyäöü]+$/)||[''])[0].length,sh=!dh&&(tc>=2||((tc||/^s[tp]/.test(nx))&&/^[^aeiouyäöü]/.test(nx))||SW.indexOf(s)>-1||/X$/.test(o)||ig);
o=o.replace(/ie|ei|ai|ey|ay|eu|äu|au|aa|ee|oo|[aeiouyäöü]/g,function(x){
if(VM[x])return VM[x];
if(x==='e'&&!st&&!dh&&n>1&&/^[^aeiouyäöü]*e[lnrmst]?$/.test(o)&&(tc||last||(fi&&/^[bg]e$/.test(s))))return tc?'e':'uh';
return{a:'ah',e:sh?'e':'ay',i:sh?'i':'ee',o:sh?'o':'oh',u:'oo',ä:sh?'e':'ay',ö:'ur',ü:'ew',y:'ew'}[x]});
return o.replace(/&/g,'ch').replace(/#/g,'sh').replace(/%/g,'kh').replace(/T/g,'ts').replace(/Q/g,'kv').replace(/P/g,'pf').replace(/@/g,'uh').replace(/S/g,'s').replace(/Z/g,'z').replace(/F/g,'f').replace(/V/g,'v').replace(/Y/g,'y').replace(/X/g,'ks').replace(/([bdfgklmnprstvz])\1/g,'$1')}
function pron(w){var l=w.toLowerCase().replace(/[^a-zäöüß]/g,''),raw=w.replace(/[^A-Za-zÄÖÜäöüß]/g,''),p=0;if(!l)return[];var s=syl(l),st=stress(l,s);
return s.map(function(x,i){var r=rs(x,s[i+1]||'',i===0||(i===1&&/^(ver|zer|ent|emp|be|ge|er|um|an|auf|aus|ab|ein|mit|vor|zu|nach|bei)$/.test(s[0])),i===s.length-1,s.length,i===st,s[i-1]||''),h=i===st&&s.length>1,o={l:raw.slice(p,p+x.length),r:h?r.toUpperCase():r,st:h};p+=x.length;return o})}
var TP=[[/sch/,'sch = “sh”'],[/(^|[^s])ch/,'ch = soft or rough “kh”, from the throat'],[/ü/,'ü = say “ee” with rounded lips'],[/ö/,'ö = say “ay” with rounded lips'],[/ä/,'ä = like “e” in “bed”'],[/ß/,'ß = sharp “ss”'],[/z/,'z = “ts”'],[/w/,'w = “v”'],[/v/,'v = “f”'],[/ei/,'ei = “ai” (like “eye”)'],[/ie/,'ie = long “ee”'],[/eu|äu/,'eu = “oy”'],[/pf/,'pf = “p” and “f” together'],[/(^| )s[pt]/,'sp / st at the start = “shp / sht”'],[/r/,'r = soft, from the throat']];
function brk(t,ov){var ws=t.split(/\s+/).filter(Boolean),h='<h4>PRONUNCIATION BREAKDOWN</h4><div class="sy">',sy=[],om={};
if(ov)ov.split(';').forEach(function(x){var q=x.split('=');if(q[1])om[q[0].trim().toLowerCase()]=q[1].trim()});
ws.forEach(function(w,k){var ow=om[w.toLowerCase().replace(/[^a-zäöüß]/g,'')],p=pron(w),o=ow?ow.split('-'):0;
if(o&&o.length===p.length)p.forEach(function(x,i){x.r=o[i];x.st=p.length>1&&/[A-Z]/.test(o[i])});else if(ow)p=[{l:w,r:ow,st:0}];
p.forEach(function(x){h+='<span'+(x.st?' class="st"':'')+'><b>'+esc(x.l)+'</b><i>'+esc(x.r)+'</i></span>'});
sy.push(p.map(function(x){return x.r}).join('-'));if(k<ws.length-1)h+='<em></em>'});
var lc=t.toLowerCase(),tp=TP.filter(function(x){return x[0].test(lc)}).slice(0,3).map(function(x){return x[1]});
return h+'</div><div class="say">Say it: <b>'+esc(sy.join(' '))+'</b></div>'+(tp.length?'<div class="tp">💡 '+tp.join(' · ')+'</div>':'')}
var TIPS=['Learn every noun with its article: der Tisch, die Lampe, das Buch. The article is part of the word!','In a German main clause the verb always sits in 2nd position: Ich lerne heute Deutsch.','Good news for Hindi speakers: in German subordinate clauses the verb goes last, just like in Hindi.','Pronunciation hack: German w sounds like English v, and German v often sounds like f (Vater).','All German nouns start with a capital letter: Haus, Freund, Stadt.'];
/* ---------- microphone (speech recognition) ---------- */
function norm(s){return s.toLowerCase().replace(/ß/g,'ss').replace(/[^a-zäöü0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
function lev(a,b){var m=[],i,j;for(i=0;i<=a.length;i++)m[i]=[i];for(j=1;j<=b.length;j++)m[0][j]=j;for(i=1;i<=a.length;i++)for(j=1;j<=b.length;j++)m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return m[a.length][b.length]}
function sim(a,b){a=norm(a);b=norm(b);var L=Math.max(a.length,b.length);return L?1-lev(a,b)/L:0}
function mic(){var R=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!R){say('🎙️ Speaking practice is not supported in this browser or webview. Open the app in Chrome (for example from your GitHub Pages link) to use the microphone.','b');return}
var c=Q.c[Q.i],t=tgt(c[0]);try{if(DFI.rc)DFI.rc.abort()}catch(e){}
var r=new R();DFI.rc=r;r.lang='de-DE';r.interimResults=false;r.maxAlternatives=3;
r.onstart=function(){say('🎙️ Listening… say: <b>'+esc(t)+'</b>','w');$('#mic').disabled=true};
r.onresult=function(e){var best=0,h='';[].forEach.call(e.results[0],function(a){var x=sim(a.transcript,t);if(Q.k==='num'&&norm(a.transcript)===norm(c[1]))x=1;if(x>=best){best=x;h=a.transcript}});
var p=Math.round(best*100);say('I heard: “'+esc(h)+'”<br>'+(best>=.9?'✅ Great, that matches ('+p+'%)':best>=.65?'👍 Close ('+p+'%). Try again, a little slower':'🔁 Try again ('+p+'%). Listen first, then say it'),best>=.9?'g':best>=.65?'w':'b')};
r.onerror=function(e){var m={'not-allowed':'Microphone permission was denied. Allow the microphone for this site, then try again.','service-not-allowed':'This browser blocks speech recognition. Try Chrome.','no-speech':'I did not hear anything. Tap the mic and speak right away.','audio-capture':'No microphone was found.','network':'Speech recognition needs an internet connection.'}[e.error]||'Speech recognition error: '+e.error;say('⚠️ '+m,'b')};
r.onend=function(){$('#mic').disabled=false};
try{r.start()}catch(x){say('Could not start the microphone. Please try again.','b')}}
/* ===== VOCABULARY =====
Add words with:  D(topicId, goal, level, ["German|English|Hindi|Hinglish|optional"]);
5th field (optional) fixes tricky words: Word=pronunciation;Word2=pronunciation  (CAPITALS = stressed syllable)
goal:  '*' = everyone, 's' = Study & Visa, 't' = Travel & Survival, 'd' = Daily Conversation
level: 1 = Beginner A1, 2 = Intermediate A2, 3 = Advanced B1/B2
Each German phrase must appear only once. */
DFI.L=[['Your first conversation',[['greet','Greetings and farewells','👋'],['basic','Having a basic conversation','💬'],['mood','Asking about mood','😊'],['intro','Introducing yourself','🤝']]],
['Sharing personal information',[['name','Sharing your name and age','🎂'],['country','Sharing your home country','🌏'],['job','Sharing your job or studies','🎓']]],
['Asking general questions',[['word','Asking for a German word','🔤'],['uni','University enrollment & forms','📝','s'],['way','Finding your way','🧭','t'],['shop','Shopping and prices','🛒','d']]],
['Daily routines',[['morn','Morning and midday routines','☕'],['eve','Afternoon and evening routines','🍽️'],['wknd','Your weekend plans','🥂'],['campus','Campus life','🏫','s'],['hotel','Hotel and restaurant','🏨','t'],['home','Home and family','🏠','d']]],
['Time and schedules',[['time','Asking about time','⌚'],['agenda','Sharing your daily agenda','📅'],['exam','Deadlines and timetables','⏰','s'],['train','Trains and tickets','🚆','t'],['plans','Making plans','🤗','d']]]];
D('greet','*',1,["Hallo|Hello|नमस्ते|Namaste","Guten Morgen|Good morning|सुप्रभात|Suprabhat","Guten Tag|Good day (hello)|नमस्कार|Namaskar","Guten Abend|Good evening|शुभ संध्या|Shubh sandhya","Tschüss|Bye|अलविदा|Alvida","Auf Wiedersehen|Goodbye (formal)|फिर मिलेंगे|Phir milenge"]);
D('greet','*',2,["Schönen Tag noch!|Have a nice day!|आपका दिन शुभ हो!|Aapka din shubh ho!"]);
D('greet','*',3,["Mit freundlichen Grüßen|Kind regards (formal)|सादर|Saadar"]);
D('basic','*',1,["Ja|Yes|हाँ|Haan","Nein|No|नहीं|Nahin","Danke|Thank you|धन्यवाद|Dhanyavaad","Entschuldigung|Excuse me / Sorry|माफ़ कीजिए|Maaf kijiye","Ich verstehe nicht|I don't understand|मुझे समझ नहीं आया|Mujhe samajh nahin aaya"]);
D('basic','*',2,["Kein Problem|No problem|कोई बात नहीं|Koi baat nahin|Problem=proh-BLAYM"]);
D('mood','*',1,["Wie geht's?|How are you?|आप कैसे हैं?|Aap kaise hain?","Mir geht es gut|I am fine|मैं ठीक हूँ|Main theek hoon","Und dir?|And you?|और आप?|Aur aap?"]);
D('mood','*',2,["Ich bin müde|I am tired|मैं थका हुआ हूँ|Main thaka hua hoon"]);
D('intro','*',1,["Ich heiße Ravi|My name is Ravi|मेरा नाम रवि है|Mera naam Ravi hai|Ravi=RAH-vee","Wie heißt du?|What's your name?|आपका नाम क्या है?|Aapka naam kya hai?","Freut mich|Nice to meet you|आपसे मिलकर खुशी हुई|Aapse milkar khushi hui","Ich komme aus Indien|I come from India|मैं भारत से हूँ|Main Bharat se hoon"]);
D('name','*',1,["Wie alt bist du?|How old are you?|आपकी उम्र क्या है?|Aapki umar kya hai?","Ich bin zwanzig Jahre alt|I am twenty years old|मेरी उम्र बीस साल है|Meri umar bees saal hai","Wie schreibt man das?|How do you spell that?|यह कैसे लिखते हैं?|Yeh kaise likhte hain?"]);
D('country','*',1,["Indien|India|भारत|Bharat","Ich wohne in Delhi|I live in Delhi|मैं दिल्ली में रहता हूँ|Main Delhi mein rehta hoon","Ich lerne Deutsch|I am learning German|मैं जर्मन सीख रहा हूँ|Main German seekh raha hoon"]);
D('country','*',2,["Ich spreche ein bisschen Deutsch|I speak a little German|मैं थोड़ी जर्मन बोलता हूँ|Main thodi German bolta hoon"]);
D('job','*',1,["Ich bin Student|I am a student|मैं छात्र हूँ|Main chhaatra hoon|Student=shtoo-DENT","Was machen Sie beruflich?|What do you do for work?|आप क्या काम करते हैं?|Aap kya kaam karte hain?"]);
D('job','s',1,["Ich studiere Informatik|I study computer science|मैं कंप्यूटर साइंस पढ़ता हूँ|Main computer science padhta hoon|studiere=shtoo-DEE-ruh;Informatik=in-for-MAH-tik"]);
D('job','t',1,["Ich bin Tourist|I am a tourist|मैं पर्यटक हूँ|Main paryatak hoon|Tourist=too-RIST"]);
D('job','d',1,["Ich arbeite als Ingenieur|I work as an engineer|मैं इंजीनियर हूँ|Main engineer hoon|Ingenieur=in-zhen-YUR"]);
D('job','s',3,["Ich bewerbe mich um ein Stipendium|I am applying for a scholarship|मैं छात्रवृत्ति के लिए आवेदन कर रहा हूँ|Main chhaatravritti ke liye aavedan kar raha hoon|Stipendium=shti-PEN-dee-oom"]);
D('word','*',1,["Was bedeutet das?|What does that mean?|इसका क्या मतलब है?|Iska kya matlab hai?","Langsamer, bitte|Slower, please|धीरे बोलिए|Dheere boliye","Sprechen Sie Englisch?|Do you speak English?|क्या आप अंग्रेज़ी बोलते हैं?|Kya aap English bolte hain?"]);
D('word','*',2,["Was ist das auf Deutsch?|What is that in German?|यह जर्मन में क्या है?|Yeh German mein kya hai?"]);
D('uni','s',1,["die Anmeldung|registration|पंजीकरण|Panjikaran","das Formular|form|फ़ॉर्म|Form|Formular=for-moo-LAHR","die Immatrikulation|university enrollment|विश्वविद्यालय में दाखिला|University mein daakhila|Immatrikulation=im-ma-tree-koo-la-TSYOHN","das Visum|visa|वीज़ा|Visa|Visum=VEE-zoom","der Reisepass|passport|पासपोर्ट|Passport"]);
D('uni','s',2,["Ich möchte mich einschreiben|I would like to enroll|मैं दाखिला लेना चाहता हूँ|Main daakhila lena chahta hoon"]);
D('way','t',1,["Wo ist der Bahnhof?|Where is the train station?|रेलवे स्टेशन कहाँ है?|Railway station kahan hai?","links|left|बाएँ|Baayein","rechts|right|दाएँ|Daayein","geradeaus|straight ahead|सीधे|Seedhe|geradeaus=guh-rah-duh-OWS"]);
D('way','t',2,["Wie komme ich zum Flughafen?|How do I get to the airport?|मैं हवाई अड्डे तक कैसे पहुँचूँ?|Main hawai adde tak kaise pahunchoon?"]);
D('shop','d',1,["Was kostet das?|How much is this?|यह कितने का है?|Yeh kitne ka hai?","Das ist zu teuer|That is too expensive|यह बहुत महंगा है|Yeh bahut mehnga hai","Ich möchte Brot|I would like bread|मुझे रोटी चाहिए|Mujhe roti chahiye","Wo ist der Supermarkt?|Where is the supermarket?|सुपरमार्केट कहाँ है?|Supermarket kahan hai?"]);
D('shop','d',2,["Kann ich mit Karte bezahlen?|Can I pay by card?|क्या मैं कार्ड से भुगतान कर सकता हूँ?|Kya main card se bhugtaan kar sakta hoon?"]);
D('morn','*',1,["Ich stehe um sieben Uhr auf|I get up at seven o'clock|मैं सात बजे उठता हूँ|Main saat baje uthta hoon","Ich gehe zur Uni|I go to university|मैं विश्वविद्यालय जाता हूँ|Main university jaata hoon","Ich trinke Kaffee|I drink coffee|मैं कॉफ़ी पीता हूँ|Main coffee peeta hoon"]);
D('morn','*',3,["Normalerweise stehe ich früh auf|Usually I get up early|आमतौर पर मैं जल्दी उठता हूँ|Aamtaur par main jaldi uthta hoon|Normalerweise=nor-mah-luh-VAI-zuh"]);
D('eve','*',1,["Ich koche das Abendessen|I cook dinner|मैं रात का खाना बनाता हूँ|Main raat ka khaana banata hoon|Abendessen=AH-bent-es-sen","Ich sehe fern|I watch TV|मैं टीवी देखता हूँ|Main TV dekhta hoon","Ich gehe um zehn Uhr schlafen|I go to sleep at ten|मैं दस बजे सोता हूँ|Main das baje sota hoon"]);
D('wknd','*',1,["Ich treffe Freunde|I meet friends|मैं दोस्तों से मिलता हूँ|Main doston se milta hoon","Ich gehe ins Kino|I go to the cinema|मैं सिनेमा जाता हूँ|Main cinema jaata hoon","Was machst du am Samstag?|What are you doing on Saturday?|आप शनिवार को क्या करेंगे?|Aap Shanivaar ko kya karenge?"]);
D('campus','s',1,["die Vorlesung|lecture|व्याख्यान|Vyakhyaan","die Bibliothek|library|पुस्तकालय|Pustakalay|Bibliothek=bee-blee-oh-TAYK","die Prüfung|exam|परीक्षा|Pareeksha"]);
D('hotel','t',1,["Ich habe reserviert|I have a reservation|मैंने बुकिंग की है|Maine booking ki hai|reserviert=ray-zer-VEERT","Ein Tisch für zwei|A table for two|दो लोगों के लिए एक मेज़|Do logon ke liye ek mez","Die Rechnung, bitte|The bill, please|बिल दीजिए|Bill dijiye"]);
D('home','d',1,["das Haus|house|घर|Ghar","die Familie|family|परिवार|Parivaar|Familie=fah-MEE-lyuh","das Essen|food|खाना|Khaana"]);
D('time','*',1,["Wie spät ist es?|What time is it?|कितने बजे हैं?|Kitne baje hain?","Es ist drei Uhr|It is three o'clock|तीन बजे हैं|Teen baje hain","halb vier|half past three|साढ़े तीन|Saadhe teen"]);
D('time','*',3,["Wir treffen uns um Punkt halb acht|We meet at exactly half past seven|हम ठीक साढ़े सात बजे मिलते हैं|Hum theek saadhe saat baje milte hain"]);
D('agenda','*',1,["heute|today|आज|Aaj","morgen|tomorrow|कल (आने वाला)|Kal (aane wala)","Ich habe einen Termin|I have an appointment|मेरी अपॉइंटमेंट है|Meri appointment hai|Termin=ter-MEEN"]);
D('agenda','*',2,["Nächste Woche habe ich zwei Termine|Next week I have two appointments|अगले हफ़्ते मेरी दो अपॉइंटमेंट हैं|Agle hafte meri do appointment hain|Termine=ter-MEE-nuh"]);
D('exam','s',1,["die Frist|deadline|समय-सीमा|Samay-seema","der Stundenplan|timetable|समय-सारणी|Samay-saarni","die Sprechstunde|office hour|मिलने का समय|Milne ka samay|Sprechstunde=SHPREKH-shtoon-duh"]);
D('train','t',1,["die Fahrkarte|ticket|टिकट|Ticket","das Gleis|platform|प्लेटफ़ॉर्म|Platform","Der Zug hat Verspätung|The train is delayed|ट्रेन लेट है|Train late hai"]);
D('train','t',3,["Muss ich umsteigen?|Do I have to change trains?|क्या मुझे ट्रेन बदलनी होगी?|Kya mujhe train badalni hogi?"]);
D('plans','d',1,["die Einladung|invitation|निमंत्रण|Nimantran","Hast du Zeit?|Do you have time?|क्या तुम्हारे पास समय है?|Kya tumhare paas samay hai?","Ich komme gleich|I'll be right there|मैं अभी आता हूँ|Main abhi aata hoon"]);
D('plans','d',3,["Leider kann ich nicht kommen|Unfortunately I can't come|माफ़ करना, मैं नहीं आ पाऊँगा|Maaf karna, main nahin aa paunga"]);
DFI.SND='ä – Äpfel|Like "e" in "bed" (apples)|"ए" जैसा (सेब)|"e" jaisa (seb);ö – schön|"e" with rounded lips (beautiful)|"ए" होंठ गोल करके (सुंदर)|"e" honth gol karke (sundar);ü – Tür|"ee" with rounded lips (door)|"ई" होंठ गोल करके (दरवाज़ा)|"ee" honth gol karke (darwaza);ß – Straße|Sharp "ss" (street)|तेज़ "स्स" (सड़क)|tez "ss" (sadak);ch – ich|Soft hiss, like "sh" (I)|हल्की "श"-सी आवाज़ (मैं)|halki "sh" jaisi awaaz (main);sch – Schule|Like "sh" (school)|"श" जैसा (स्कूल)|"sh" jaisa (school);w – Wasser|Sounds like "v" (water)|"व" जैसा (पानी)|"v" jaisa (paani);z – Zeit|Sounds like "ts" (time)|"ट्स" जैसा (समय)|"ts" jaisa (samay)'.split(';').map(function(s){return s.split('|')});
var NG='eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf'.split(' '),NH='एक दो तीन चार पाँच छह सात आठ नौ दस ग्यारह बारह'.split(' '),NR='ek do teen chaar paanch chhah saat aath nau das gyaarah baarah'.split(' ');
DFI.NUM=NG.map(function(g,i){return[g,''+(i+1),NH[i]+' ('+(i+1)+')',NR[i]+' ('+(i+1)+')']});
DFI.p.data=1;
