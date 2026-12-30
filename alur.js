// Progres belajar: tersimpan selama tab masih terbuka.
let maju={langkah:0,game:[]};
try{maju=JSON.parse(sessionStorage.getItem('dkf'))||maju}catch(e){}
const simpan=()=>{try{sessionStorage.setItem('dkf',JSON.stringify(maju))}catch(e){}};
const selesai=n=>{if(maju.langkah<n){maju.langkah=n;simpan()}};
const urutan=['tujuan','materi','cerpen','games','asesmen'];
const bagian=k=>/^(m:|u:)/.test(k)?1:/^p\d/.test(k)?3:k.startsWith('q:')?4:urutan.indexOf(k);
const terbuka=k=>bagian(k)<=maju.langkah&&(!/^p[2-4]$/.test(k)||maju.game.includes(+k[1]-1));

delete halaman.gerbang;
halaman.sampul=()=>g('bab',360,128,400)+g('judul',366,200,500)+g('mulai',366,515,430,'menu','Mulai')+g('buku',940,110,640);
let hal=0;
halaman.cerpen=()=>{const judul=['Kompas Emas di Loteng Tua','Misteri Lentera di Jembatan Batu','Sepatu Baru untuk Langit'];
return `<img class="penuh" src="aset/cerpen_${hal+1}.jpg" alt="Cerpen ${judul[hal]}">`+
`<button class="biru nb" style="left:110px;bottom:4px" ${hal?'data-hal="-1"':'data-ke="menu"'}>← Kembali</button><button class="biru nb" style="right:110px;bottom:4px" ${hal<2?'data-hal="1"':'data-ke="p1"'}>${hal<2?'Selanjutnya →':'Bermain Game →'}</button>`};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.hal){hal+=+b.dataset.hal;bunyi(600);buka('cerpen',true)}
else if(b.dataset.ke=='cerpen'&&buka.kini=='menu')hal=0},true);
halaman.games=()=>`<h1>Games Seru</h1>`+Object.entries(permainan).map(([k,v])=>`<div><button class="biru" data-ke="${k}" ${terbuka(k)?'':'disabled'}>${terbuka(k)?'':'🔒 '}${v[0]}</button></div>`).join('');

// dicatat sebelum halaman berpindah
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const dari=buka.kini,ke=b.dataset.ke;
if(dari=='tujuan'&&ke=='materi')selesai(1);
if(dari=='m:E'&&ke=='menu')selesai(2);
if(dari=='cerpen'&&ke=='p1')selesai(3);
if(dari=='p4'&&ke=='asesmen'&&maju.game.includes(4))selesai(4);
if(dari=='asesmen'&&b.querySelector('img[alt="Selesai"]'))selesai(5)},true);

function navGame(k){const n=+k[1],ok=maju.game.includes(n);
L.querySelector('#navgame')?.remove();
L.insertAdjacentHTML('beforeend',`<div id="navgame"><button class="biru nb" style="left:8px;bottom:6px" data-ke="${n==1?'cerpen':'p'+(n-1)}">← Kembali</button><button class="biru nb" style="right:8px;bottom:6px" data-ke="${n==4?'asesmen':'p'+(n+1)}" ${ok?'':'disabled'}>${ok?'Lanjut →':'🔒 Lanjut'}</button></div>`)}
// game dianggap selesai saat pesan berhasil muncul
new MutationObserver(()=>{const k=buka.kini;if(!/^p\d/.test(k))return;
const n=+k[1],beres=/Selesai!|Nyambung!|Tepat!|tersambung/.test(el('pesan')?.textContent||'');
if(beres&&!maju.game.includes(n)){maju.game.push(n);simpan();navGame(k)}
else if(!el('navgame'))navGame(k)}).observe(L,{childList:true,subtree:true});

function tandaiMenu(){urutan.forEach((k,i)=>{const b=L.querySelector(`[data-ke="${k}"]`);
if(i>maju.langkah){b.classList.add('kunci');b.setAttribute('aria-disabled','true');b.title='Selesaikan bagian sebelumnya dulu';b.insertAdjacentHTML('beforeend','<span class="tanda">🔒</span>')}
else if(i<maju.langkah)b.insertAdjacentHTML('beforeend','<span class="tanda ok">✅</span>')})}

const bukaAlur=buka;buka=(k,m)=>{if(!terbuka(k)){bunyi(200);return}
bukaAlur(k,m);
if(k=='menu')tandaiMenu();
if(k=='cerpen')L.className='';
if(/^p\d/.test(k))navGame(k);
const polos=/^(cerpen|p\d)$/.test(k);$('#suara').hidden=k=='cerpen';if(polos)$('#kembali').hidden=true};
buka('sampul',true);
