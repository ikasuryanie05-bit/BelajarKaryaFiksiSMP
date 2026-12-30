const img=n=>`aset/g_${n}.png`,lapis=(...n)=>n.map(x=>`<img class="penuh" src="${img(x)}" alt="">`).join('');
const kotakA=(x,y,w,h,id,isi='',cls='',label=id)=>`<button class="a ${cls}" id="${id}" aria-label="${label}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">${isi}</button>`;
const gbr=n=>`<img src="${img(n)}" alt="">`,el=id=>document.getElementById(id);
let skala=1,pilihan=null;
const pesan=t=>el('pesan').innerHTML=t;
// Seret kartu ke sasaran, atau ketuk kartu lalu ketuk sasaran.
function seret(k,taruh){let s;
k.onpointerdown=e=>{s=[e.clientX,e.clientY];k.setPointerCapture(e.pointerId);k.style.zIndex=5};
k.onpointermove=e=>{if(s)k.style.translate=`${(e.clientX-s[0])/skala}px ${(e.clientY-s[1])/skala}px`};
k.onpointerup=e=>{if(!s)return;const jauh=Math.hypot(e.clientX-s[0],e.clientY-s[1])>8;s=null;k.style.translate='';k.style.zIndex='';
if(jauh){k.style.pointerEvents='none';const t=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-sasaran]');k.style.pointerEvents='';if(t)taruh(k,t)}
else pilih(k,taruh)};
k.onclick=e=>{if(e.detail==0)pilih(k,taruh)}}
function pilih(k,taruh){pilihan?.[0].classList.remove('dipilih');pilihan=[k,taruh];k.classList.add('dipilih')}
function sasaran(t){t.dataset.sasaran=1;t.onclick=()=>{if(pilihan){const [k,f]=pilihan;pilihan=null;k.classList.remove('dipilih');f(k,t)}}}
const goyang=e=>{e.classList.remove('goyang');void e.offsetWidth;e.classList.add('goyang');bunyi(200)};

function portal(){const data=[['Pohon tua di tengah hutan itu bisa berbicara saat bulan purnama tiba.',0,'Pohon tidak bisa berbicara; ini imajinasi.'],['Air mendidih pada suhu 100 °C di permukaan laut.',1,'Ini fakta yang bisa diuji.'],['Seekor kancil membujuk buaya agar berbaris menjadi jembatan.',0,'Hewan berdialog menandakan cerita rekaan.'],['Indonesia memproklamasikan kemerdekaan pada 17 Agustus 1945.',1,'Ada tanggal dan peristiwa nyata.'],['Sepatu ajaib itu membawa Rani terbang melewati awan.',0,'Ada keajaiban yang dikhayalkan.'],['Kelelawar adalah mamalia yang dapat terbang.',1,'Ini informasi ilmiah.']];let i=0,f=0,n=0;
const tampil=()=>{L.innerHTML=lapis('pbg','fiksi','nyata','pjudul')+kotakA(75,230,320,460,'g0','','','Gerbang Fiksi')+kotakA(950,230,320,460,'g1','','','Gerbang Nyata')+(i<data.length?kotakA(532,215,282,390,'k',data[i][0],'kartu',data[i][0]):'')+`<div class="pesan" id="pesan" style="top:650px"></div>`;
pesan(i<data.length?`Rak Fiksi: ${f} buku · Rak Nonfiksi: ${n} buku`:`Selesai! Semua kartu tersimpan: ${f} fiksi, ${n} nonfiksi. ${tombol('Main lagi','p1')}`);
[0,1].forEach(j=>sasaran(el('g'+j)));if(i<data.length)seret(el('k'),(k,t)=>{const d=data[i];if(t.id=='g'+d[1]){d[1]?n++:f++;i++;bunyi(880);tampil();if(i<data.length)pesan('Benar! '+d[2])}else{goyang(t);pesan('Belum tepat. Petunjuk: '+d[2])}})};tampil()}

const unsurKartu={badai:[2,'badai datang'],pasar:[1,'di Pasar Malam'],gotong:[3,'semua bergotong royong hingga selamat'],ksatria:[0,'Seorang ksatria yang ceroboh'],lari:[3,'ia memilih melarikan diri'],nelayan:[0,'Seorang nelayan pemberani'],peta:[2,'peta pentingnya hilang'],pantai:[1,'di pantai saat senja']};
function rakit(){const isi=[];L.innerHTML=lapis('ujudul','uslot','urak')+[210,438,674,914].map((x,i)=>kotakA(x,212,200,135,'s'+i,'','',['Tokoh','Latar','Konflik','Penyelesaian'][i])).join('')+Object.keys(unsurKartu).map((n,i)=>kotakA(262+i%4*212,405+(i>>2)*145,190,135,n,gbr(n))).join('')+kotakA(1120,470,120,160,'uji','','','Uji Logika')+`<div class="pesan" id="pesan" style="top:348px"></div>`;
for(let i=0;i<4;i++)sasaran(el('s'+i));
const cerita=()=>isi.filter(Boolean).length<4?'':`${unsurKartu[isi[0]][1]} berada ${unsurKartu[isi[1]][1]}. Tiba-tiba ${unsurKartu[isi[2]][1]}. Akhirnya, ${unsurKartu[isi[3]][1]}.`;
Object.keys(unsurKartu).forEach(n=>seret(el(n),(k,t)=>{const s=+t.id[1];if(unsurKartu[n][0]!=s){goyang(t);return pesan('Kartu itu bukan untuk slot ini.')}isi[s]=n;t.innerHTML=gbr(n);bunyi(600);pesan(cerita())}));
el('uji').onclick=()=>{if(!cerita())return pesan('Lengkapi keempat slot dulu.');const m=isi[2]=='badai'&&isi[1]=='pasar'?'Belum nyambung: badai yang mengancam pelayaran lebih cocok berlatar pantai.':isi[3]=='lari'?'Belum padu: melarikan diri belum menyelesaikan konflik.':'Nyambung! Latar, konflik, dan penyelesaian saling mendukung.';pesan(cerita()+'<br><b>'+m+'</b>')}}

function detektor(){const watak=['Tenang','Pemalas','Cermat','Sombong','Acuh Tak Acuh'];
const gb=(n,x,y,w,h)=>`<img class="a" src="aset/dt_${n}.png" style="left:${x}px;top:${y}px;width:${w}px${h?`;height:${h}px`:''}" alt="">`;
L.innerHTML=lapis('djudul')+gb('mesin',750,215,440)+gb('bulat',1070,200,185)+gb('baki',222,575,900,150)
+`<div class="a" style="left:830px;top:515px;width:300px;font:22px Georgia">Tokoh: Arga</div><div style="position:absolute;left:130px;top:240px;width:520px;font:24px/1.7 Georgia,serif;text-align:left">Saat semua panik karena kunci gudang hilang, Arga memilih duduk diam di beranda. Ia tak berkata sepatah kata pun sampai akhirnya semua pergi, lalu baru ia bangkit memeriksa celah jendela.</div>`
+watak.map((w,i)=>`<button class="a" id="b${i}" style="left:${267+i*170}px;top:520px;width:130px;height:170px;cursor:grab" aria-label="Lencana ${w}"><img src="aset/dt_b${i}.png" alt=""></button>`).join('')
+kotakA(1070,200,185,185,'tempel','','','Tempel lencana')+`<div class="pesan" id="pesan" style="top:465px;left:390px">Baca ceritanya, lalu geser lencana ke lingkaran.</div>`;
sasaran(el('tempel'));
watak.forEach((w,i)=>seret(el('b'+i),(b,t)=>{if(i!=0&&i!=2){goyang(t);return pesan('Belum cocok. Perhatikan lagi apa yang Arga lakukan.')}
t.innerHTML=`<img src="aset/dt_b${i}.png" alt="${w}" style="box-sizing:border-box;padding:14px;background:#fff6df;border-radius:50%">`;bunyi(880);
pesan(i==0?'Tepat! Arga tenang: ia tetap diam saat semua panik.':'Tepat! Arga cermat: ia memeriksa celah jendela.')}))}

function jembatan(){let isi=[],skor=0;const teks=['Bima menyiapkan jaring','Awan gelap mulai datang','Badai menerjang perahu','Warga menyambut di dermaga'],sx=[277,488,700,915];
L.innerHTML=lapis('jbg','jjembatan','jjudul')+`<img class="a" src="${img('rak')}" style="left:225px;top:525px;width:895px;height:225px" alt="">`+sx.map((x,i)=>kotakA(x,220,172,138,'s'+i,'','',['Pengenalan','Konflik','Klimaks','Penyelesaian'][i])).join('')+[2,3,0,1].map((n,i)=>kotakA(285+i*205,562,160,172,'a'+n,gbr('a'+n),'',teks[n])).join('')+`<div class="pesan" id="pesan" style="top:470px">Letakkan adegan sesuai urutan alur.</div>`;
for(let i=0;i<4;i++)sasaran(el('s'+i));
[0,1,2,3].forEach(n=>seret(el('a'+n),(k,t)=>{const s=+t.id[1];if(isi[s]!=null)el('a'+isi[s]).hidden=false;isi[s]=n;t.innerHTML=gbr('a'+n);k.hidden=true;bunyi(600);if(isi.filter(v=>v!=null).length<4)return;
if(isi.every((v,i)=>v==i)){skor=100;bunyi(980);pesan(`Jembatan tersambung! Skor ${skor}. ${tombol('Main lagi','p4')}`);L.insertAdjacentHTML('beforeend',`<img class="a jalan" id="bima" src="${img('bima')}" style="left:120px;top:330px;height:130px" alt="">`);const b=el('bima');setTimeout(()=>b.style.left='1150px',100)}
else{goyang(L);pesan(`⚡ Jembatan retak! Urutannya belum tepat. ${tombol('Coba lagi','p4')}`)}}))}

const permainan={p1:['Pilah Portal: Fiksi atau Nyata?',portal],p2:['Pembangun Cerita',rakit],p3:['Mesin Detektor Sifat Tokoh',detektor],p4:['Susun Jembatan Alur',jembatan]};
halaman.games=()=>`<h1>Games Seru</h1>`+Object.entries(permainan).map(([k,v])=>`<div>${tombol(v[0],k)}</div>`).join('');
for(const k in permainan){halaman[k]=()=>'';}
const bukaDasar=buka;buka=(k,m)=>{pilihan=null;bukaDasar(k,m);$('#panggung').classList.toggle('main',k in permainan);if(k in permainan)permainan[k][1]()};
const ukur=()=>skala=Math.min(innerWidth/1344,innerHeight/756);addEventListener('resize',ukur);ukur();
