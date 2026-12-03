const $=(s,r=document)=>r.querySelector(s); const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const toast=(m)=>{const el=$('#toast');el.textContent=m;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2600)};
const setText=(s,v)=>{const el=$(s);if(el)el.textContent=v}; const setStyle=(s,p,v)=>{const el=$(s);if(el)el.style[p]=v}; const on=(s,e,cb)=>{const el=$(s);if(el)el.addEventListener(e,cb)};
// gelembung hero
(()=>{const h=$('#heroBubbles');for(let i=0;i<10;i++){const b=document.createElement('i');b.className='hero-bubble';const s=8+Math.random()*18;b.style.cssText=`width:${s}px;height:${s}px;left:${8+Math.random()*84}%;animation-delay:${-Math.random()*7}s;animation-duration:${5+Math.random()*5}s`;h.append(b)}})();

// KATALOG ALAT & BAHAN (sesuai slide)
const catalog={alat:[
{name:'Reaktor biodiesel',emoji:'⚗️',tag:'GLASSWARE',desc:'Labu reaksi tempat minyak dipanaskan dan direaksikan dengan metoksida.',note:'Periksa kaca, jangan pakai jika retak.'},
{name:'Kondensor',emoji:'🧊',tag:'GLASSWARE',desc:'Dipasang pada reaktor dan dihubungkan dengan selang untuk aliran air pendingin.',note:'Pastikan aliran air lancar dan selang terpasang kuat.'},
{name:'Pompa aquarium & selang',emoji:'🔌',tag:'INSTRUMENT',desc:'Memompa air agar mengalir ke kondensor.',note:'Hanya animasi di modul ini.'},
{name:'Hot plate magnetic stirrer',emoji:'♨️',tag:'INSTRUMENT',desc:'Memanaskan sekaligus mengaduk campuran sampai suhu 60°C.',note:'Permukaan tetap panas setelah dimatikan.'},
{name:'Corong pisah',emoji:'🔻',tag:'GLASSWARE',desc:'Memisahkan fasa atas (biodiesel) dan fasa bawah (gliserol).',note:'Perlu pelatihan dan pengawasan.'},
{name:'Termometer',emoji:'🌡️',tag:'INSTRUMENT',desc:'Mengukur suhu reaksi agar tetap di sekitar 60°C.',note:'Pilih sensor sesuai kebutuhan.'},
{name:'Gelas ukur',emoji:'📏',tag:'GLASSWARE',desc:'Mengukur volume minyak (V minyak) dan volume air pencuci.',note:'Baca meniskus sejajar mata.'},
{name:'Neraca analitik',emoji:'⚖️',tag:'INSTRUMENT',desc:'Timbangan presisi untuk menimbang bahan.',note:'Letakkan di permukaan stabil.'},
{name:'Peralatan vakum',emoji:'🌀',tag:'INSTRUMENT',desc:'Dipakai pada pengeringan vakum untuk menguapkan sisa air dari biodiesel.',note:'Periksa sambungan kaca sebelum dipakai.'}],
bahan:[
{name:'Minyak',emoji:'🛢️',tag:'BAHAN BAKU',desc:'Bahan baku yang volumenya diukur lebih dulu (V minyak).',note:'Komposisi minyak bisa bervariasi.'},
{name:'Metanol',emoji:'🧴',tag:'BAHAN KIMIA',desc:'Alkohol sederhana, reaktan transesterifikasi.',note:'Beracun dan mudah terbakar.'},
{name:'KOH',emoji:'🧪',tag:'BAHAN KIMIA',desc:'Basa kuat sebagai katalis, dilarutkan dalam metanol.',note:'Korosif, perlu personel terlatih.'},
{name:'Katalis metoksida',emoji:'⚗️',tag:'KATALIS',desc:'Campuran metanol dan KOH. Tahap 1 memakai 80%, tahap 2 memakai 20%.',note:'Tangani di lemari asam dengan APD lengkap.'},
{name:'Air hangat 50°C',emoji:'🚿',tag:'PENCUCIAN',desc:'Mencuci biodiesel 3 kali, volume 30% dari volume minyak, sampai pH 7.',note:'Kelola limbah cucian sesuai prosedur.'},
{name:'Gliserol',emoji:'🍯',tag:'PRODUK SAMPING',desc:'Fasa bawah yang dipisahkan lewat corong pisah.',note:'Pada tahap 2 jumlah gliserol lebih sedikit.'},
{name:'Biodiesel',emoji:'🌿',tag:'PRODUK',desc:'Fasa atas hasil reaksi, dicuci dan dikeringkan sampai jernih.',note:'Jernih saja belum cukup untuk menentukan mutu.'}]};
function renderCatalog(t='alat'){const g=$('#catalogGrid');g.innerHTML='';catalog[t].forEach(it=>{const c=document.createElement('button');c.className='catalog-card';c.innerHTML=`<div class="catalog-emoji">${it.emoji}</div><small>${it.tag}</small><b>${it.name}</b><p>${it.desc}</p>`;c.onclick=()=>{setText('#modalVisual',it.emoji);setText('#modalCategory',it.tag);setText('#modalTitle',it.name);setText('#modalDescription',it.desc);setText('#modalNote','✳ Catatan: '+it.note);$('#itemModal').classList.add('open')};g.append(c)})}
on('#modalClose','click',()=>$('#itemModal').classList.remove('open')); on('#itemModal','click',e=>{if(e.target===$('#itemModal'))$('#itemModal').classList.remove('open')});
$$('[data-catalog]').forEach(b=>b.addEventListener('click',()=>{$$('[data-catalog]').forEach(x=>x.classList.toggle('active',x===b));renderCatalog(b.dataset.catalog)})); renderCatalog();
on('#menuToggle','click',()=>$('#mainNav')?.classList.toggle('open'));

// K3 - Avatar Blocky
const equipped=new Set(); const ppeMap={coat:'wornCoat',gloves:'wornGloves',goggles:'wornGoggles',shoes:null,vent:'wornVent'}; const ppeLabels={coat:'Jas lab terpasang!',gloves:'Sarung tangan terpasang!',goggles:'Kacamata terpasang!',shoes:'Sepatu tertutup terpasang!',vent:'Lemari asam menyala!'};
$$('.ppe-item[data-ppe]').forEach(btn=>{btn.addEventListener('click',()=>{const k=btn.dataset.ppe;const st=$('.equip-state',btn);if(equipped.has(k)){equipped.delete(k);btn.classList.remove('equipped');st.textContent='＋'}else{equipped.add(k);btn.classList.add('equipped');st.textContent='✓'}const vid=ppeMap[k];if(vid){const v=$('#'+vid);if(v)v.style.display=equipped.has(k)?'block':'none'}$('#avatar').classList.toggle('has-shoes',equipped.has('shoes'));setText('#ppeCount',`${equipped.size}/5`);setText('#safetyPercent',`${equipped.size*20}%`);setStyle('#safetyBar','width',`${equipped.size*20}%`);setText('#avatarSpeech',equipped.has(k)?ppeLabels[k]:'Perlengkapan dilepas.');const comp=$('#safetyComplete');comp.disabled=equipped.size!==5;comp.innerHTML=equipped.size===5?'Buka simulasi →':'Lengkapi APD untuk membuka simulasi →';updatePager()})});
on('#safetyComplete','click',()=>{if(equipped.size!==5)return;$('#simLock').style.display='none';$('#simWorkspace').classList.remove('is-locked');toast('K3 lengkap! 7 tahap terbuka!');location.hash='simulasi'});

// 7 TAHAP (sesuai slide presentasi)
const stages=[
{name:'1. Persiapan Alat & Rangkaian',label:'TAHAP 1 - PERSIAPAN',liquid:22,sub:'Alat, rangkaian, ukur minyak',detail:'<b>Apa yang dilakukan:</b> Ukur volume minyak (V minyak). Siapkan reaktor biodiesel di atas hot plate stirrer dan pasang kondensor.<br><b>Rangkaian alat:</b> Kondensor dihubungkan dengan selang, dan aliran air dipompa oleh pompa aquarium.<br><b>Tips:</b> Jangan mulai kalau APD belum lengkap.'},
{name:'2. Transesterifikasi Tahap 1',label:'TAHAP 2 - TRANS 1',liquid:40,sub:'60°C, metoksida 80%, 1 jam',detail:'<b>Apa yang dilakukan:</b> Masukkan minyak ke dalam reaktor biodiesel, pasang kondensor, lalu panaskan sambil diaduk sampai suhu 60°C. Masukkan katalis metoksida (80% dari total), hitung waktu awal reaksi (trans 1).<br><b>Kondisi:</b> Pertahankan reaksi pada suhu 60°C selama 1 jam.'},
{name:'3. Pemisahan Gliserol (1)',label:'TAHAP 3 - PEMISAHAN 1',liquid:52,sub:'Corong pisah, 2 fasa',detail:'<b>Apa yang terjadi:</b> Masukkan ke dalam corong pisah, diamkan sampai terbentuk 2 fasa. Fasa atas biodiesel dan fasa bawah gliserol.<br><b>Langkah:</b> Pisahkan fasa gliserol.'},
{name:'4. Transesterifikasi Tahap 2',label:'TAHAP 4 - TRANS 2',liquid:62,sub:'60°C, metoksida 20%, 1 jam',detail:'<b>Apa yang dilakukan:</b> Fasa biodiesel dipanaskan kembali sampai suhu 60°C. Masukkan katalis metoksida (20%), hitung waktu awal reaksi (trans 2).<br><b>Kondisi:</b> Pertahankan reaksi pada suhu 60°C selama 1 jam.'},
{name:'5. Pemisahan Gliserol (2)',label:'TAHAP 5 - PEMISAHAN 2',liquid:70,sub:'Gliserol lebih sedikit',detail:'<b>Apa yang terjadi:</b> Masukkan ke dalam corong pisah, diamkan sampai terbentuk 2 fasa. Fasa atas biodiesel dan fasa bawah gliserol.<br><b>Langkah:</b> Pisahkan fasa gliserol (gliserol akan lebih sedikit dibanding pemisahan pertama).'},
{name:'6. Pencucian',label:'TAHAP 6 - PENCUCIAN',liquid:80,sub:'Air 50°C, 3 kali, pH 7',detail:'<b>Apa yang dilakukan:</b> Pencucian memakai air hangat pada suhu 50°C sampai air pencuci berwarna jernih dan pH-nya 7.<br><b>Cara:</b> Pengadukan dilakukan secara perlahan. Air cuci dipisahkan setelah terbentuk dua fasa antara biodiesel dan fasa air.<br><b>Takaran:</b> Dilakukan 3 kali, volume pencucian 30% dari volume minyak.'},
{name:'7. Pengeringan Vakum',label:'TAHAP 7 - PENGERINGAN VAKUM',liquid:88,sub:'100°C selama 30 menit',detail:'<b>Apa yang dilakukan:</b> Biodiesel yang sudah dicuci dikeringkan dengan vakum sampai biodiesel menjadi jernih.<br><b>Kondisi:</b> Biodiesel dipanaskan dalam suhu 100°C selama 30 menit.'}
];
let simIndex=0;
function updateSim(){const st=stages[simIndex];setText('#simStageName',st.name);setText('#sceneLabel',st.label);setStyle('#sceneLiquid','height',st.liquid+'%');$('#simDetail').innerHTML=st.detail;const pct=Math.round(((simIndex+1)/stages.length)*100);setText('#simPercent',pct+'%');setStyle('#simBar','width',pct+'%');const nxt=$('#simNext');nxt.innerHTML=simIndex===stages.length-1?'Selesai ✓':'Lanjutkan →';const list=$('#stageList');list.innerHTML=stages.map((it,idx)=>`<div class="stage-item ${idx===simIndex?'current':''} ${idx>simIndex?'locked':''}"><span>0${idx+1}</span><div><b>${it.name}</b><small>${it.sub}</small></div><i>${idx<simIndex?'✓':idx===simIndex?'●':'○'}</i></div>`).join('')}
on('#simNext','click',()=>{if(simIndex<stages.length-1){simIndex++;updateSim();toast('Lanjut ke '+stages[simIndex].name)}else{toast('7 tahap simulasi selesai! Lanjut ke Uji Lab.');location.hash='uji'}}); on('#simReset','click',()=>{simIndex=0;updateSim();toast('Simulasi diulang.')}); updateSim();

// UJI LAB INTERAKTIF (alur proses dari project LabMaya, tampilan BioLab)
const LS=[
{n:'Bahan 80%',i:'🫙',g:'Tambahkan 80% bahan ke dalam reaktor. Klik setiap bahan.'},
{n:'Pemanasan',i:'🌡️',g:'Panaskan campuran sampai sekitar 60°C. Atur slider suhu lalu mulai.'},
{n:'Bahan 20%',i:'🧫',g:'Tambahkan sisa 20% bahan untuk menyempurnakan reaksi.'},
{n:'Pemisahan',i:'⚗️',g:'Tunggu terbentuk 2 fasa, lalu buang gliserol lewat keran corong pisah.'},
{n:'Pencucian',i:'🚿',g:'Cuci biodiesel 3 kali dengan air hangat 50°C sampai pH 7.'},
{n:'Pengeringan',i:'💨',g:'Panaskan sekitar 100°C untuk menguapkan sisa air sampai biodiesel jernih.'}];
const BAHAN=[[['🛢️','Minyak','Masuk ke reaktor biodiesel'],['🧴','Metanol 80%','80% dari total metanol'],['🧪','Katalis KOH 80%','80% dari total KOH']],[['🧴','Sisa metanol 20%','20% sisa metanol'],['🧪','Sisa KOH 20%','20% sisa KOH']]];
const PH=[10,9,8,7];
const L0=()=>({cur:0,done:[0,0,0,0,0,0],b:[[0,0,0],[0,0]],heated:0,sep:0,wash:0,washing:0,dried:0,t:28,t2:28,busy:0,tm:[]});
let L=L0();
const clrT=()=>{L.tm.forEach(t=>{clearInterval(t);clearTimeout(t)});L.tm=[];L.busy=0};
const later=(f,ms)=>{L.tm.push(setTimeout(f,ms))};
const every=(f,ms)=>{const id=setInterval(f,ms);L.tm.push(id);return id};
const obs=m=>{$('#observation').innerHTML='<span>✳</span><p>'+m+'</p>'};
const sum=a=>a.reduce((x,y)=>x+y,0);
function thermo(t){setText('#thermoText',t+'°C');setStyle('#thermoFill','height',Math.max(5,t-20)+'%');$('#hotplate').classList.toggle('hot',t>=45)}
function stir(){const b=$('#pourBeaker');b.classList.remove('stir');void b.offsetWidth;b.classList.add('stir');setTimeout(()=>b.classList.remove('stir'),2600)}
function pour(){const f=$('#funnel');f.classList.add('pouring');setStyle('#funnelLiquid','height','70%');setTimeout(()=>setStyle('#stream','height','46px'),250);setTimeout(()=>{setStyle('#stream','height','0');setStyle('#funnelLiquid','height','0');f.classList.remove('pouring')},1500)}

function paint(){const k=L.cur;let l=6,c='rxn',g=0,t=28;
 if(k===0){l=[6,22,34,46][sum(L.b[0])];c=''}
 else if(k===1){l=46;t=L.heated?60:L.t}
 else if(k===2){l=46+sum(L.b[1])*8;t=60}
 else if(k===3){l=L.sep===3?48:62;g=L.sep===2?24:0;t=L.sep?40:60}
 else if(k===4){l=52;c=L.washing?'milk':L.wash>=3?'clear':'rxn';t=50}
 else{l=L.dried?48:52;c='clear';t=L.dried?100:L.t2}
 setStyle('#pourLiquid','height',l+'%');$('#pourLiquid').className='pour-liquid '+c;setStyle('#layerGly','height',g+'%');thermo(t);
 $('#bubbles').classList.toggle('on',t>=55);
 setText('#pourCaption','TAHAP '+(k+1)+': '+LS[k].n.toUpperCase())}

const item=(s,j)=>{const b=BAHAN[s][j],a=L.b[s][j];return `<button class="ppe-item ${a?'equipped':''}" onclick="labAdd(${s},${j})" ${a||L.busy?'disabled':''}><span class="ppe-emoji">${b[0]}</span><span><b>${b[1]}</b><small>${b[2]}</small></span><span class="equip-state">${a?'✓':'＋'}</span></button>`};
const bar=(p,id)=>`<div class="progress-track" style="margin:10px 0 4px"><div ${id?'id="'+id+'"':''} style="width:${p}%"></div></div>`;
const nextBtn=k=>L.done[k]&&k<5?`<button class="btn btn-primary btn-wide" style="margin-top:10px" onclick="labGo(${k+1})">Lanjut ke Tahap ${k+2}: ${LS[k+1].n} →</button>`:'';
function panel(){const k=L.cur;let h='';
 if(k===0||k===2){const s=k?1:0,m=BAHAN[s].length,c=sum(L.b[s]);h=`<div class="ppe-items">${BAHAN[s].map((_,j)=>item(s,j)).join('')}</div>${bar(c/m*100)}<small>${Math.round(c/m*100)}% bahan ditambahkan</small>`}
 else if(k===1){const d=L.done[1]||L.busy?'disabled':'',v=L.heated?60:L.t;
  h=`<label class="temp-box" style="display:block">🌡️ Suhu target: <span id="tVal">${v}</span>°C<input type="range" id="tSl" min="25" max="110" value="${v}" oninput="labTemp(this.value)" ${d}></label><div class="temp-msg" id="tMsg">${L.heated?'Reaksi stabil di 60°C selama 1 jam.':'Geser suhu ke sekitar 60°C (55–65°C).'}</div>${bar(L.heated?100:0,'timeFill')}<small id="timeTxt">${L.heated?60:0} / 60 menit</small><button class="btn btn-primary btn-wide" id="heatBtn" style="margin-top:10px" onclick="labHeat()" ${d}>${L.heated?'✅ Pemanasan selesai':'🔥 Mulai pemanasan'}</button>`}
 else if(k===3){const st=[['Campuran didiamkan di corong pisah',L.sep>=2],['Terbentuk 2 fasa: biodiesel (atas), gliserol (bawah)',L.sep>=2],['Gliserol dibuang lewat keran',L.sep>=3]];
  h=`<div class="lab-steplist">${st.map(s=>`<div class="${s[1]?'ok':''}">${s[1]?'✅':'⬜'} ${s[0]}</div>`).join('')}</div><div style="display:grid;gap:8px;margin-top:10px"><button class="btn btn-primary btn-wide" onclick="labSep()" ${L.sep||L.busy?'disabled':''}>${L.sep===0?'⏱️ Mulai pemisahan':L.sep===1?'⏱️ Memisahkan...':'✅ Pemisahan selesai'}</button><button class="btn btn-outline btn-wide" onclick="labDrain()" ${L.sep!==2||L.busy?'disabled':''}>🚰 Buka keran: buang gliserol</button></div>`}
 else if(k===4){h=`<div class="wash-rounds">${[1,2,3].map(i=>`<div class="${L.wash>=i?'done':''}"><b>${i}</b><small>pH ${PH[i]}</small></div>`).join('')}</div><div class="temp-msg">Air hangat 50°C, volume 30% dari volume minyak, diaduk perlahan.</div><button class="btn btn-primary btn-wide" style="margin-top:10px" onclick="labWash()" ${L.wash>=3||L.busy?'disabled':''}>${L.wash>=3?'✅ Pencucian selesai':L.washing?'⏳ Sedang mencuci...':'💧 Cuci ke-'+(L.wash+1)+' dari 3'}</button>`}
 else{const d=L.dried||L.busy?'disabled':'',v=L.dried?100:L.t2;
  h=`<label class="temp-box" style="display:block">🌡️ Suhu pengeringan: <span id="tVal">${v}</span>°C<input type="range" id="tSl" min="25" max="110" value="${v}" oninput="labTemp(this.value)" ${d}></label><div class="temp-msg" id="tMsg">${L.dried?'Air sudah menguap, biodiesel jernih.':'Naikkan suhu sampai ±100°C.'}</div><div style="display:flex;justify-content:space-between;font-size:10px;font-weight:800;margin-top:8px"><span>Kadar air</span><span id="waterPct">${L.dried?0:100}%</span></div>${bar(L.dried?0:100,'gaugeFill')}<button class="btn btn-primary btn-wide" style="margin-top:10px" onclick="labDry()" ${d}>${L.dried?'✅ Pengeringan selesai':'💨 Mulai pengeringan'}</button>${L.dried?'<div class="stage-detail">🏆 <b>Biodiesel jernih siap!</b><br>Semua tahap selesai. Ingat: jernih saja belum cukup untuk menentukan mutu.</div>':''}`}
 return h+nextBtn(k)}

function renderLab(){const nd=L.done.filter(Boolean).length,pct=Math.round(nd/6*100);
 setText('#testPercent',pct+'%');setStyle('#testBar1','width',Math.min(100,nd/3*100)+'%');setStyle('#testBar2','width',nd>3?((nd-3)/3*100)+'%':'0%');
 setText('#testProgressText','Progress Uji Lab: '+pct+'% - '+(nd===0?'Belum mulai':nd===6?'Semua tahap selesai':LS[nd-1].n+' selesai'));
 setText('#lockInfo',nd===0?'🔒 Tahap berikutnya terkunci. Selesaikan Tahap 1 dulu.':nd<6?'🔓 '+nd+' tahap selesai. Lanjut ke Tahap '+(nd+1)+': '+LS[nd].n:'✓ Semua 6 tahap Uji Lab selesai.');
 $('#labSteps').innerHTML=LS.map((s,k)=>{const lock=k>0&&!L.done[k-1];return `<button class="lab-step ${k===L.cur?'active':''} ${L.done[k]?'done':''} ${lock?'locked':''}" data-k="${k}" ${lock?'disabled':''}><span>${L.done[k]?'✓':s.i}</span>${k+1}. ${s.n}</button>`}).join('');
 setText('#testStepTitle','Tahap '+(L.cur+1)+': '+LS[L.cur].n);setText('#testStepNumber','0'+(L.cur+1));setText('#testStepDesc',LS[L.cur].g);
 $('#labPanel').innerHTML=panel();paint()}
function labGo(k){if(L.busy)return toast('Tunggu proses selesai dulu.');if(k>0&&!L.done[k-1])return toast('Selesaikan tahap sebelumnya dulu 🔒');L.cur=k;renderLab()}
function labAdd(s,j){if(L.busy||L.b[s][j])return;L.b[s][j]=1;pour();obs(BAHAN[s][j][1]+' dimasukkan ke reaktor.');
 if(L.b[s].every(Boolean)){const k=s?2:0;L.done[k]=1;obs('Semua bahan masuk. Campuran diaduk sampai merata.');toast('Tahap '+(k+1)+' selesai!');setTimeout(stir,300)}renderLab()}
function labTemp(v){v=+v;const k=L.cur;if(k===1)L.t=v;else L.t2=v;thermo(v);$('#bubbles').classList.toggle('on',v>=55);setText('#tVal',v);
 setText('#tMsg',k===1?(v<55?'Suhu rendah: reaksi lambat. Naikkan mendekati 60°C.':v<=65?'Zona reaksi (60°C), di bawah titik didih metanol (±65°C).':'Melewati titik didih metanol (±65°C): metanol menguap, berbahaya dan reaksi gagal.'):(v<100?'Belum cukup panas untuk menguapkan air. Naikkan sampai ±100°C.':'Cukup panas untuk pengeringan vakum (±100°C).'))}
function labHeat(){if(L.busy||L.done[1])return;const t=L.t;
 if(t<55)return toast('Suhu terlalu rendah! Naikkan mendekati 60°C.');if(t>65)return toast('Terlalu panas! Metanol menguap (titik didih ±65°C). Turunkan suhu.');
 L.busy=1;$('#tSl').disabled=true;const bt=$('#heatBtn');bt.disabled=true;bt.textContent='🔥 Sedang memanaskan...';obs('Campuran dipanaskan sambil diaduk, reaksi dipertahankan 1 jam (simulasi dipercepat).');stir();thermo(25);
 let cur=25,tm=0;const id=every(()=>{if(cur<t){cur=Math.min(t,cur+2);thermo(cur)}if(cur>=55)$('#bubbles').classList.add('on');tm++;setText('#timeTxt',tm+' / 60 menit');setStyle('#timeFill','width',tm/60*100+'%');
  if(tm>=60){clearInterval(id);L.busy=0;L.heated=1;L.done[1]=1;toast('Pemanasan selesai! Reaksi 60°C berjalan 1 jam.');obs('Suhu stabil 60°C, gelembung muncul tanda reaksi berlangsung.');renderLab()}},100)}
function labSep(){if(L.sep||L.busy)return;L.sep=1;L.busy=1;renderLab();stir();obs('Campuran didiamkan di corong pisah...');
 later(()=>{L.sep=2;L.busy=0;obs('Terbentuk 2 fasa: biodiesel di atas, gliserol (cokelat) di bawah. Buka keran untuk membuang gliserol.');toast('2 fasa terbentuk!');renderLab()},3000)}
function labDrain(){if(L.sep!==2||L.busy)return;L.sep=3;L.busy=1;renderLab();$('#funnel').classList.add('pouring');const sm=$('#stream');sm.style.background='#8a5a35';sm.style.height='46px';obs('Keran dibuka: gliserol mengalir keluar.');
 later(()=>{sm.style.height='0';sm.style.background='';$('#funnel').classList.remove('pouring');L.busy=0;L.done[3]=1;toast('Gliserol dibuang! Biodiesel siap dicuci.');obs('Gliserol terbuang, tersisa biodiesel (gliserol pada pemisahan ini sudah habis).');renderLab()},2200)}
function labWash(){if(L.busy||L.wash>=3)return;L.busy=1;L.washing=1;renderLab();stir();obs('Air hangat 50°C ditambahkan, diaduk perlahan. Fasa air dipisahkan setelah 2 fasa terbentuk.');
 later(()=>{L.wash++;L.washing=0;L.busy=0;if(L.wash>=3){L.done[4]=1;toast('Pencucian selesai, pH 7!')}else toast('Pencucian ke-'+L.wash+' selesai (pH '+PH[L.wash]+')');renderLab()},2600)}
function labDry(){if(L.busy||L.dried)return;if(L.t2<100)return toast('Naikkan suhu sampai ±100°C dulu.');
 L.busy=1;$('#tSl').disabled=true;obs('Biodiesel dikeringkan dengan vakum pada ±100°C (30 menit, simulasi dipercepat).');let w=100;
 const id=every(()=>{w=Math.max(0,w-2);setText('#waterPct',w+'%');const g=$('#gaugeFill');g.style.width=w+'%';g.style.background=w<=30?'linear-gradient(90deg,#efcf67,#d9a21a)':w<=60?'linear-gradient(90deg,#88aa76,#4f8a45)':'';
  if(w<=0){clearInterval(id);L.busy=0;L.dried=1;L.done[5]=1;toast('Pengeringan selesai! Semua tahap selesai.');obs('Air menguap, biodiesel menjadi jernih.');renderLab()}},60)}
on('#labSteps','click',e=>{const b=e.target.closest('.lab-step');if(b&&!b.disabled)labGo(+b.dataset.k)});
on('#testReset','click',()=>{clrT();const sm=$('#stream');sm.style.height='0';sm.style.background='';$('#funnel').classList.remove('pouring');setStyle('#funnelLiquid','height','0');$('#pourBeaker').classList.remove('stir');L=L0();renderLab();obs('Simulasi diulang. Mulai dari Tahap 1.');toast('Uji Lab diulang.')});
renderLab();

// KUIS (sesuai slide)
const questions=[
{q:'Urutan yang benar dalam pembuatan biodiesel ini adalah?',opts:['Pencucian - Trans 1 - Pemisahan - Pengeringan','Trans 1 - Pemisahan gliserol - Trans 2 - Pemisahan gliserol - Pencucian - Pengeringan vakum','Pengeringan - Trans 2 - Pencucian'],a:1,why:'Setelah tiap reaksi, gliserol dipisahkan dulu. Pencucian dan pengeringan vakum di akhir.'},
{q:'Mengapa dilakukan transesterifikasi dua tahap?',opts:['Agar lebih seru','Untuk mendapatkan rendemen biodiesel yang lebih banyak','Agar warna lebih kuning'],a:1,why:'Transesterifikasi dua tahap bertujuan mendapatkan rendemen biodiesel yang lebih banyak.'},
{q:'Bagaimana pembagian katalis metoksida pada dua tahap?',opts:['50% dan 50%','80% di tahap 1 dan 20% di tahap 2','20% di tahap 1 dan 80% di tahap 2'],a:1,why:'Tahap 1 memakai 80% dari total metanol dan KOH, sisanya 20% dipakai pada tahap 2.'},
{q:'Berapa suhu dan lama reaksi transesterifikasi per tahap?',opts:['60°C selama 1 jam','100°C selama 30 menit','25°C selama 5 menit'],a:0,why:'Reaksi dipertahankan pada suhu 60°C selama 1 jam.'},
{q:'Bagaimana pencucian biodiesel dilakukan?',opts:['Air dingin, diaduk kencang, 1 kali','Air hangat 50°C, diaduk perlahan, 3 kali (30% dari volume minyak) sampai pH 7','Tanpa air, langsung dikeringkan'],a:1,why:'Pencucian memakai air hangat 50°C, pengadukan perlahan, 3 kali, volume 30% dari volume minyak, sampai pH 7.'}];
let quizIndex=0,quizScore=0,quizAnswered=false;
function renderQuiz(){const qq=questions[quizIndex];setText('#quizCounter',`0${quizIndex+1} / 0${questions.length}`);setStyle('#quizProgress','width',((quizIndex+1)/questions.length*100)+'%');setText('#quizQuestion',qq.q);setText('#quizFeedback','');const opts=$('#quizOptions');opts.innerHTML='';const nxt=$('#quizNext');nxt.disabled=true;nxt.textContent=quizIndex===questions.length-1?'Lihat hasil':'Lanjut →';quizAnswered=false;qq.opts.forEach((op,idx)=>{const b=document.createElement('button');b.className='quiz-option';b.innerHTML=`<span>${String.fromCharCode(65+idx)}</span>${op}`;b.onclick=()=>{if(quizAnswered)return;quizAnswered=true;$$('.quiz-option').forEach((o,i)=>{o.disabled=true;if(i===qq.a)o.classList.add('correct')});if(idx===qq.a){quizScore++;setText('#quizFeedback','✓ Tepat! '+qq.why)}else{b.classList.add('wrong');setText('#quizFeedback','Belum tepat. '+qq.why)}nxt.disabled=false};opts.append(b)})}
on('#quizNext','click',()=>{if(!quizAnswered)return;if(quizIndex<questions.length-1){quizIndex++;renderQuiz()}else{$('#quizContent').classList.add('hidden');$('#quizFinish').classList.remove('hidden');setText('#quizScoreText',`Skor kamu: ${quizScore} dari ${questions.length} · ${quizScore>=4?'Hebat!':'Terus belajar ya!'}`)}});
on('#quizAgain','click',()=>{quizIndex=0;quizScore=0;quizAnswered=false;$('#quizContent').classList.remove('hidden');$('#quizFinish').classList.add('hidden');renderQuiz()}); renderQuiz();

// MUSIK LATAR (Web Audio, tanpa file)
(()=>{
  let ctx,master,timer,step=0,nextT=0,playing=false;
  const spb=60/92/2, f=n=>440*Math.pow(2,(n-69)/12);
  const mel=[72,0,76,79,77,0,76,74,72,0,79,76,74,0,72,0,69,0,72,76,74,0,72,71,67,0,71,74,72,0,0,0];
  const bass=[48,0,55,0,48,0,55,0,48,0,55,0,48,0,55,0,45,0,52,0,45,0,52,0,43,0,50,0,43,0,50,0];
  function tone(n,t,d,type,v){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f(n);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+0.05)}
  function tick(){while(nextT<ctx.currentTime+0.25){if(mel[step])tone(mel[step],nextT,spb*1.8,'triangle',0.25);if(bass[step])tone(bass[step],nextT,spb*1.9,'sine',0.3);nextT+=spb;step=(step+1)%mel.length}}
  function toggle(){
    if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=$('#musicVol').value/100*0.6;master.connect(ctx.destination)}
    if(!playing){ctx.resume();nextT=ctx.currentTime+0.1;timer=setInterval(tick,60);playing=true}
    else{clearInterval(timer);playing=false;ctx.suspend()}
    setText('#musicBtn',playing?'🔊':'🎵');setText('#musicLabel',playing?'Memutar':'Musik');
    toast(playing?'Musik dinyalakan 🎵':'Musik dimatikan');
  }
  on('#musicBtn','click',toggle);
  on('#musicVol','input',e=>{if(master)master.gain.value=e.target.value/100*0.6});
})();

// LOGIN (logika dari project LabMaya)
function enterApp(u){document.documentElement.classList.add('authed');setText('#navGreeting','👋 Halo, '+u+'!')}
try{const s=sessionStorage.getItem('labUser');if(s)enterApp(s)}catch(e){}
function doLogin(){const u=$('#username').value.trim(),p=$('#password').value.trim(),er=$('#loginError');
 if(!u||!p){er.textContent='❌ Username dan password tidak boleh kosong!';er.classList.remove('hidden');er.style.animation='none';void er.offsetWidth;er.style.animation='shake .5s ease';return}
 er.classList.add('hidden');try{sessionStorage.setItem('labUser',u)}catch(e){}enterApp(u);location.hash='home';route();window.scrollTo(0,0)}
on('#loginBtn','click',doLogin);['#username','#password'].forEach(s=>on(s,'keydown',e=>{if(e.key==='Enter')doLogin()}));
on('#logoutBtn','click',()=>{if(confirm('Apakah Anda yakin ingin keluar?')){try{sessionStorage.removeItem('labUser')}catch(e){}location.hash='home';location.reload()}});

// HALAMAN: satu tahap per halaman
const PAGES=[{l:'Beranda',s:['home']},{l:'Kenali Biodiesel',s:['pengertian','alat']},{l:'Persiapan APD',s:['k3']},{l:'Simulasi 7 Tahap',s:['simulasi']},{l:'Uji Lab',s:['uji']},{l:'Manfaat & Kuis',s:['manfaat','kuis']}];
let curPage=0;
const pageOf=id=>PAGES.findIndex(p=>p.s.includes(id));
function showPage(i,targetId){
  curPage=i;
  PAGES.forEach((p,k)=>p.s.forEach((id,n)=>{const el=document.getElementById(id);el.classList.toggle('hidden',k!==i);el.classList.toggle('first-vis',k===i&&n===0);if(k===i){el.classList.remove('pg-in');void el.offsetWidth;el.classList.add('pg-in')}}));
  $$('.nav-link').forEach(a=>a.classList.toggle('active',+a.dataset.pg===i));
  $('#mainNav')?.classList.remove('open');
  updatePager();
  const t=targetId&&document.getElementById(targetId);
  if(t&&PAGES[i].s.indexOf(targetId)>0)t.scrollIntoView();else window.scrollTo(0,0);
}
function updatePager(){
  const i=curPage,last=PAGES.length-1,back=$('#pgBack'),next=$('#pgNext');
  back.classList.toggle('hide',i===0);back.textContent=i>0?'← '+PAGES[i-1].l:'';
  const locked=i===2&&equipped.size<5;
  next.disabled=locked;
  next.textContent=locked?`Lengkapi APD dulu (${equipped.size}/5) 🔒`:i===last?'Kembali ke Beranda ↺':'Lanjut: '+PAGES[i+1].l+' →';
  $('#pgDots').innerHTML=PAGES.map((p,k)=>`<i class="${k===i?'on':k<i?'done':''}" title="${p.l}"></i>`).join('');
}
function unlockSim(){$('#simLock').style.display='none';$('#simWorkspace').classList.remove('is-locked')}
function route(){const id=location.hash.slice(1),i=pageOf(id);if(equipped.size>=5)unlockSim();if(i>=3&&equipped.size<5){toast('Lengkapi APD dulu sebelum masuk lab 🔒');location.hash='k3';return}showPage(i<0?0:i,id)}
window.addEventListener('hashchange',route);
on('#pgBack','click',()=>{location.hash=PAGES[curPage-1].s[0]});
on('#pgNext','click',()=>{if(curPage===2){$('#safetyComplete').click();return}if(curPage===PAGES.length-1){location.hash='home';return}location.hash=PAGES[curPage+1].s[0]});
route();
