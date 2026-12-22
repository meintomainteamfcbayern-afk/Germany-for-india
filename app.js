/* Deutsch for India - app.js */
var $=function(s){return document.querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))};
var K='dfi_v2',S=null,cur=0,Q=null,tm=0;
var mas=function(){return'<img src="oskar.png" alt="Oskar" onerror="this.outerHTML=OSK">'};
var T={A1:[300,125,'A1',1,'Beginner (A1)'],A2:[600,250,'A2',2,'Intermediate (A2)'],B:[1200,400,'B1',3,'Advanced (B1/B2)']},TC=['#ffe3d3','#e3ecff','#e6f7ee','#fdeacb','#efe3f7','#dff4f8'];
var NAV=[['Home','home'],['Lessons','book'],['Activities','grid'],['Review','cards'],['You','user']];
var IC={home:'<path d="M3 11l9-8 9 8M5 9.5V20h5v-6h4v6h5V9.5"/>',book:'<path d="M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14"/>',grid:'<rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/>',cards:'<rect x="3" y="8" width="18" height="12" rx="2.5"/><path d="M6 5h12M8.5 2h7"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.5 3.5-7 8-7s8 2.5 8 7z"/>'};
function ic(n){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+IC[n]+'</svg>'}
function load(){try{S=JSON.parse(localStorage.getItem(K))}catch(e){S=null}}
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
function day(o){var d=new Date(Date.now()-(o||0)*864e5);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function roll(){if(!S.td||S.td.d!==day())S.td={d:day(),w:0,s:0,i:0,l:0,a:0}}
function stk(){return S.last===day()||S.last===day(1)?S.streak:0}
function act(){roll();if(S.last!==day()){S.streak=S.last===day(1)?S.streak+1:1;S.last=day();S.nd++}S.best=Math.max(S.best,S.streak)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function shuf(a){return a.map(function(x){return[Math.random(),x]}).sort(function(p,q){return p[0]-q[0]}).map(function(p){return p[1]})}
function fm(s){return s<3600?Math.floor(s/60)+'m':(s/3600).toFixed(1)+'h'}
function greet(){var h=new Date().getHours();return h<11?'Guten Morgen':h<17?'Guten Tag':'Guten Abend'}
function nk(){return Object.keys(S.known).length}
function trH(c){var m=S.mode;return m==='en'?'<b>'+esc(c[1])+'</b>':m==='hi'?'<b>'+c[2]+'</b>':'<b>'+c[3]+'</b><small>'+esc(c[1])+'</small>'}
function toast(m){var t=$('#ts');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove('on')},2400)}
function sheet(t,h){$('#st').textContent=t;$('#sb').innerHTML=h;$('#sh').classList.add('on')}
function say(m,c){var f=$('#fb');f.className=m?'on fb-'+(c||'i'):'';f.innerHTML=m||''}
function tgt(t){return t.split('– ').pop()}
/* ---------- audio (speechSynthesis) ---------- */
function speak(t,slow){try{var s=window.speechSynthesis;if(!s||!window.SpeechSynthesisUtterance){say('🔇 Audio is not supported in this browser or webview. Open the app in Chrome (for example from your GitHub Pages link) to hear German.','b');return}
s.cancel();var u=new SpeechSynthesisUtterance(tgt(t));u.lang='de-DE';u.rate=slow?.5:.85;
var v=(s.getVoices()||[]).filter(function(x){return/^de/i.test(x.lang)})[0];if(v)u.voice=v;
u.onstart=function(){say('🔊 Playing…','i')};u.onend=function(){say('')};
u.onerror=function(){say('Could not play audio. Install a German voice in Android Settings → Text-to-speech.','b')};s.speak(u)}catch(e){say('Audio is unavailable on this device.','b')}}
/* ---------- flashcard player ---------- */
function play(title,cards,kind,id,ear){if(!cards.length){toast('Nothing to practise yet');return}roll();Q={t:title,c:cards,i:0,k:kind,id:id,ear:!!ear,ok:1};$('#pl').classList.add('on');clearInterval(tm);tm=setInterval(function(){S.ts++;S.td.s++},1000);draw()}
function opts(c){return shuf([c[0]].concat(shuf(vis().filter(function(e){return e.c[0]!==c[0]})).slice(0,2).map(function(e){return e.c[0]})))}
function draw(){var c=Q.c[Q.i],n=Q.c.length,nx=$('#nx'),b=$('#bd');$('#pc').textContent='Card '+(Q.i+1)+' of '+n;$('#pb').style.width=(Q.i/n*100)+'%';$('#pt').textContent=Q.t;
Q.ok=!Q.ear;nx.disabled=!!Q.ear;nx.textContent=Q.i===n-1?'Finish ✓':'Next Word ➔';$('#pr').innerHTML=trH(c);$('#pr').style.display=Q.ear?'none':'block';
b.innerHTML=brk(tgt(c[0]),c[4]);b.style.display=Q.ear?'none':'block';say('');$('#mic').disabled=false;
if(Q.ear){$('#pd').textContent='🎧';$('#pch').innerHTML=opts(c).map(function(o){return'<button class="ch" data-a="pick" data-v="'+esc(o)+'">'+esc(o)+'</button>'}).join('');setTimeout(function(){speak(c[0])},350)}
else{$('#pd').textContent=c[0];$('#pch').innerHTML=''}}
function stop(){clearInterval(tm);$('#pl').classList.remove('on');try{window.speechSynthesis.cancel()}catch(e){}try{if(DFI.rc)DFI.rc.abort()}catch(e){}save();render()}
function fin(){var n=Q.c.length,k=Q.k;if(k==='les'){S.ns=(S.ns||0)+1;S.td.l=1;if(/^bt/.test(Q.id))S.bt[+Q.id.slice(2)]=1}else{S.td.a=1;S.ap[k]=100}stop();sheet('🎉 Sehr gut!','<p>You finished <b>'+esc(Q.t)+'</b> ('+n+' cards). Come back tomorrow to keep your streak alive!</p><button class="btn" data-a="cls">Continue</button>')}
/* ---------- curriculum: filtered by the learner's goal and level ---------- */
function tier(){return T[S.lvl][3]}
function vis(){return DFI.V.filter(function(e){return(e.g==='*'||e.g===S.goal)&&e.l<=tier()})}
function lpool(id){return vis().filter(function(e){return e.t===id})}
function kn(e){return S.known[e.c[0]]}
function kc(){return vis().map(function(e){return e.c}).concat(DFI.NUM).filter(function(c){return S.known[c[0]]})}
function levels(){return DFI.L.map(function(lv,i){var ls=lv[1].filter(function(x){return!x[3]||x[3]===S.goal}).map(function(x){return{id:x[0],n:x[1],e:x[2],lv:i}});ls.push({id:'bt'+i,n:'Breakthrough Lesson',e:'💡',bt:1,lv:i});return{t:lv[0],l:ls}})}
function allL(){var a=[];levels().forEach(function(v){v.l.forEach(function(l){if(!l.bt)a.push(l)})});return a}
function findL(id){var r;levels().forEach(function(v){v.l.forEach(function(l){if(l.id===id)r=l})});return r}
function lst(l){if(l.bt)return{k:S.bt[l.lv]?1:0,n:1,dn:!!S.bt[l.lv]};var p=lpool(l.id),k=p.filter(kn).length;return{k:k,n:p.length,dn:p.length>0&&k===p.length}}
function curLes(){var a=allL();return a.filter(function(l){return!lst(l).dn})[0]||a[0]}
function nd(){return allL().filter(function(l){return lst(l).dn}).length}
function sess(l){var p;if(l.bt){p=[];levels()[l.lv].l.forEach(function(x){if(!x.bt)p=p.concat(lpool(x.id))});p=shuf(p).sort(function(a,b){return(!!kn(b))-(!!kn(a))})}
else{p=lpool(l.id);p=p.filter(function(e){return!kn(e)}).sort(function(a,b){return b.l-a.l}).concat(shuf(p.filter(kn)))}
return p.slice(0,8).map(function(e){return e.c})}
var A={tab:function(v){cur=+v;render()},
les:function(id){var l=findL(id);if(l)play(l.n,sess(l),'les',id)},
act:function(k){var d=S.ns||0;if(k==='num'&&d<1)return toast('🔒 Complete 1 lesson to unlock Zahlen');if(k==='ear'&&d<2)return toast('🔒 Complete 2 lessons to unlock Ear Training');
var v=vis().map(function(e){return e.c}),m={snd:['Sounds & Phonics',DFI.SND],voc:['Vocabulary Builder',shuf(v).sort(function(a,b){return(!!S.known[a[0]])-(!!S.known[b[0]])}).slice(0,12)],num:['Zahlen',DFI.NUM],ear:['Ear Training',shuf(v).slice(0,8)]}[k];play(m[0],m[1],k,k,k==='ear')},
rev:function(){play('Review',shuf(kc()).slice(0,15),'rev','rev')},
next:function(){var c=Q.c[Q.i];if(!Q.ok)return;if(Q.k!=='snd'&&!S.known[c[0]]){S.known[c[0]]=1;S.td.w++}act();Q.i++;save();if(Q.i>=Q.c.length)fin();else draw()},
pick:function(v,t){var c=Q.c[Q.i];if(v===c[0]){t.classList.add('ok');Q.ok=1;$('#nx').disabled=false;$('#pr').style.display='block';$('#bd').style.display='block';$('#pd').textContent=c[0]}else{t.classList.add('bad');t.disabled=true}},
exit:function(){if(Q&&Q.k!=='les'&&Q.k!=='rev')S.ap[Q.k]=Math.max(S.ap[Q.k]||0,Math.round(Q.i/Q.c.length*100));stop()},
listen:function(){speak(Q.c[Q.i][0])},slow:function(){speak(Q.c[Q.i][0],1)},mic:function(){mic()},cls:function(){$('#sh').classList.remove('on')},
ins:function(){roll();S.td.i=1;save();sheet('💡 Fluency Insight','<p>'+TIPS[new Date().getDate()%TIPS.length]+'</p><button class="btn" data-a="cls">Got it</button>');render()},
bell:function(){toast('🔔 No new notifications')},fr:function(){toast('👥 Friends are coming soon')},
prof:function(){var n=nk(),s=[['Set your name',1],['Complete your first lesson',nd()>0],['Learn 10 words',n>=10],['Reach a 2-day streak',stk()>=2]];sheet('Finish your profile','<p>'+s.map(function(x){return(x[1]?'✅ ':'⬜ ')+x[0]}).join('<br>')+'</p><button class="btn" data-a="cls">Close</button>')},
bank:function(){var w=kc();sheet('🧠 Word Bank',w.length?'<div class="chs">'+w.map(function(c){return'<span>'+esc(c[0])+'</span>'}).join('')+'</div>':'<p>No words yet. Finish a lesson card to add your first word.</p>')},
set:function(){sheet('⚙️ Settings','<p>Explanation language</p><div class="chs">'+[['hing','Hinglish'],['en','English'],['hi','Hindi']].map(function(m){return'<span class="'+(S.mode===m[0]?'sel':'')+'" data-a="mode" data-v="'+m[0]+'">'+m[1]+'</span>'}).join('')+'</div><button class="btn ghost" data-a="reset">Reset all progress</button>')},
mode:function(v){S.mode=v;save();A.set()},
reset:function(){if(confirm('Reset all progress and start again?')){try{localStorage.removeItem(K)}catch(e){}location.reload()}},
start:function(){var n=$('#fn').value.trim(),m=$('#fm').value,l=$('#fl').value,g=$('#fg').value,e=$('#er');
if(n.length<2){e.textContent='Please enter your name (at least 2 letters).';$('#fn').focus();return}
if(!m||!l||!g){e.textContent='Please choose a learning mode, level and goal.';return}
S={name:n,mode:m,lvl:l,goal:g,goalT:$('#fg').options[$('#fg').selectedIndex].text,since:new Date().toISOString(),known:{},ap:{},bt:{},ns:0,streak:0,best:0,last:'',nd:0,ts:0,td:null};roll();save();enter()}};
/* ---------- screens ---------- */
function goal(k,i,t,a,v,f){return'<div class="gc'+(S.td[k]?' dn':'')+(f?' hl':'')+'" data-a="'+a+'" data-v="'+v+'">'+(f?'<em>✨ START HERE</em>':'')+'<i class="gi x'+k+'">'+i+'</i><b>'+t+'</b><u>›</u></div>'}
function rHome(){var c=curLes(),f=['i','l','a'].filter(function(k){return!S.td[k]})[0],g=3-['i','l','a'].filter(function(k){return!S.td[k]}).length;
return'<div class="gr"><div><small>'+greet()+',</small><h2>'+esc(S.name)+'</h2></div><div class="av">'+mas()+'</div></div><h3 class="sec">🚩 Daily Goals <small>'+g+'/3 done</small></h3><div class="tl">'+goal('i','💡','Read Fluency Insights','ins','',f==='i')+goal('l','📖','Complete a Lesson','les',c.id,f==='l')+goal('a','🧩','Do an Activity','tab',2,f==='a')+'</div>'+
'<div class="cur" data-a="les" data-v="'+c.id+'"><div><span class="cb">🔖 CURRENT LESSON</span><h3>'+c.n+'</h3><p>Start Learning ➔</p></div><div class="cth">'+c.e+'</div></div>'+
'<div class="card ex" data-a="tab" data-v="2"><div class="exh"><i class="pz">🧩</i><div><b>Explore Activities</b><small>Practice vocabulary, numbers &amp; more</small></div><u>›</u></div><div class="chs"><span data-a="act" data-v="num">Numbers</span><span data-a="act" data-v="snd">Sounds</span><span data-a="act" data-v="ear">Ear training</span></div></div>'}
function rLes(){var c=curLes(),h='<div class="chs" style="margin:0 4px 4px"><span class="sel">🎯 '+esc(S.goalT)+'</span><span class="sel">'+T[S.lvl][4]+'</span></div>';
levels().forEach(function(lv,i){var d=lv.l.filter(function(l){return lst(l).dn}).length,p=Math.round(d/lv.l.length*100);
h+='<h2 class="lh">Level '+(i+1)+'</h2><p class="ls">'+lv.t+'</p><div class="lp"><div class="bar"><i style="width:'+p+'%"></i></div><small>'+p+'%</small></div><div class="rows">'+lv.l.map(function(l,j){var s=lst(l);
return'<div class="ro'+(l.id===c.id?' now':'')+(l.bt?' bt':'')+'" data-a="les" data-v="'+l.id+'"><i class="th" style="background:'+TC[(i+j)%6]+'">'+l.e+'</i><div class="rt"><b>'+l.n+'</b><span class="pl'+(s.dn?' ok':'')+'">'+(s.dn?'✓ Completed':l.bt?'Review · 8 cards':s.k+'/'+s.n+' words')+'</span></div><u>›</u></div>'}).join('')+'</div>'});return h}
function acRow(k,i,bg,t,s,tc,lock,need){var p=S.ap[k]||0;return'<div class="card ac'+(lock?' lk':'')+'" data-a="act" data-v="'+k+'"><i class="ai" style="background:'+bg+'">'+(lock?'🔒':i)+'</i><div class="am"><b>'+t+'</b><small>'+(lock?need:s)+'</small><div class="ab"><div class="bar"><i style="width:'+p+'%;background:'+tc+'"></i></div><span style="color:'+tc+'">'+p+'%</span></div></div><span class="tg" style="background:'+(lock?'#e6e6ea':tc)+';color:'+(lock?'#999':'#fff')+'">'+(lock?'LOCKED':p?'OPEN':'NEW')+'</span></div>'}
function rAct(){var d=S.ns||0;return'<div class="ban"><small>✨ PERSONALIZED FOR YOU</small><h3>Start your journey with Sounds</h3><p>The perfect place to begin learning German</p></div>'+
acRow('snd','🔊','#dff4f8','Learn German Sounds &amp; Phonics','Master ä, ö, ü, ß, ch and more','#2aa3c2')+acRow('voc','📖','#ffe3d3','Vocabulary Builder',vis().length+' words in your path · built for 1000+','#ff6b5e')+
acRow('num','🔢','#efe3f7','Count in German / Zahlen','Zahlen 1 to 12','#8e44ad',d<1,'Complete 1 lesson to unlock')+acRow('ear','🎧','#ffe9dc','Ear Training &amp; Dictation','Listen and pick the word you hear','#ff6600',d<2,'Complete 2 lessons to unlock')}
function rRev(){var w=kc();
if(!w.length)return'<div class="card em"><i class="big">🗂️</i><h3>Nothing to review yet</h3><p>Words you learn appear here for practice. To get started:</p><ol><li><b>1</b>Open any lesson</li><li><b>2</b>Tap Next Word on each card</li><li><b>3</b>Come back to Review</li></ol><button class="btn" data-a="tab" data-v="1">Go to Lessons ➔</button></div>';
return'<div class="card em"><i class="big">🧠</i><h3>'+w.length+' words ready</h3><p>Quick review of the vocabulary you have learned (up to 15 cards). Say each word with the mic!</p><button class="btn" data-a="rev">Start Review ➔</button></div><div class="chs" style="margin-top:16px">'+w.slice(-12).map(function(c){return'<span>'+esc(c[0])+'</span>'}).join('')+'</div>'}
function rYou(){var t=T[S.lvl],n=nk(),pc=25+(nd()>0?25:0)+(n>=10?25:0)+(stk()>=2?25:0),hr=S.ts/3600,B=[['🌱','First Steps',nd()>=1],['📚','10 Words',n>=10],['🔥','3-day Streak',S.best>=3],['⭐','5 Lessons',nd()>=5]];
return'<div class="pf"><div class="av" style="width:96px;height:96px">'+mas()+'</div><div><h2>'+esc(S.name)+'</h2><small>Learning since '+new Date(S.since).toLocaleString('en',{month:'long',year:'numeric'})+'</small><small>🎯 '+esc(S.goalT)+'</small><div class="fo"><span><b>0</b>Followers</span><span><b>0</b>Following</span></div><button class="af" data-a="fr">👤 Add Friends</button></div></div>'+
'<div class="two"><div><i class="ci" style="background:#efe3f7">📖</i><b>'+nd()+'</b><small>Lessons Done</small></div><div><i class="ci" style="background:#fff1de">🔥</i><b>'+stk()+' days</b><small>Current Streak</small></div></div>'+
'<div class="card fp" data-a="prof"><div class="ring" style="background:conic-gradient(var(--o) '+pc+'%,#e5e5ea 0)"><span>'+pc+'%</span></div><div><b>Finish your profile</b><small>Just a few steps left!</small></div><u>›</u></div>'+
'<div class="card sc"><h3>📅 Today\'s Activity</h3><div class="st2"><div><b>'+S.td.w+'</b><small>New Words</small></div><div><b>'+fm(S.td.s)+'</b><small>Time Spent</small></div></div></div>'+
'<div class="card sc"><h3>📈 All-Time Stats</h3><div class="wk" data-a="bank"><i class="ci" style="background:#ece3f8;margin:0">🧠</i><div><b>'+n+'</b><small>Words Known</small><em>View Word Bank</em></div><u>›</u></div><div class="tri"><div><b>'+fm(S.ts)+'</b><small>Total Time</small></div><div><b>'+fm(S.nd?Math.round(S.ts/S.nd):0)+'</b><small>Daily Average</small></div><div><b>'+S.best+' days</b><small>Best Streak</small></div></div></div>'+
'<div class="card sc"><h3>🎯 Progress to '+t[2]+'</h3><div class="pr2"><span>Vocabulary Progress</span><span>'+n+' / '+t[0]+' words</span></div><div class="bar"><i style="width:'+Math.min(100,n/t[0]*100)+'%"></i></div><div class="pr2"><span>Study Hours</span><span>'+hr.toFixed(1)+' / '+t[1]+' hours</span></div><div class="bar"><i style="width:'+Math.min(100,hr/t[1]*100)+'%"></i></div></div>'+
'<div class="card sc"><h3>🏆 Achievements</h3><div class="bgs">'+B.map(function(b){return'<div class="bg'+(b[2]?' on':'')+'"><i>'+(b[2]?b[0]:'🔒')+'</i><small>'+(b[2]?b[1]:'???')+'</small></div>'}).join('')+'</div></div>'+
'<div class="card sc"><h3>👥 Challenges</h3><div class="chal"><span class="live">LIVE</span><b>❄️ Hurry before it gets cold!</b><small>Complete as many lessons as you can.</small><p>Your lessons so far: '+nd()+'</p></div></div>'}
function render(){var f='<span class="fl'+(stk()?'':' off')+'">🔥 '+stk()+'</span>',H=[['<button class="rb" data-a="ins">💡</button>','Home',f+'<button class="rb" data-a="bell">🔔</button>'],['','Lessons',f],['','Activities',f],['','Review',f],['','You','<button class="rb" data-a="set">⚙️</button>']][cur];
$('#hl').innerHTML=H[0];$('#ht').textContent=H[1];$('#hr').innerHTML=H[2];
$('#nav').innerHTML=NAV.map(function(n,i){return'<button class="'+(i===cur?'on':'')+'" data-a="tab" data-v="'+i+'">'+ic(n[1])+'<span>'+n[0]+'</span></button>'}).join('');
$$('.view').forEach(function(v,i){v.classList.toggle('on',i===cur)});var v=$('#v'+cur),y=v.scrollTop;v.innerHTML=[rHome,rLes,rAct,rRev,rYou][cur]();v.scrollTop=y}
function enter(){roll();S.ap=S.ap||{};S.bt=S.bt||{};S.ns=S.ns||0;$('#ob').classList.remove('on');$('#app').classList.add('on');cur=0;render()}
DFI.go=function(){document.documentElement.className='ok';load();document.addEventListener('click',function(e){var t=e.target.closest('[data-a]');if(t&&A[t.dataset.a])A[t.dataset.a](t.dataset.v,t)});
if(S&&S.name)enter();else $('#ob').classList.add('on');try{window.speechSynthesis.getVoices()}catch(e){}};
DFI.p.app=1;
