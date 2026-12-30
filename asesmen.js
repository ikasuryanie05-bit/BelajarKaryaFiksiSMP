// [label, kutipan, label2, kutipan2, pertanyaan, [pilihan], indeks benar]
const asesmen=[
['Kutipan 1','“Setiap musim hujan, Sungai Cikapundung meluap berdasarkan catatan BMKG.”','Kutipan 2','“Setiap musim hujan, penunggu sungai membuka pintu air gaibnya.”','Manakah perbandingan paling tepat antara kedua kutipan tersebut?',['Kutipan 1 fiksi, Kutipan 2 nonfiksi','Kutipan 1 fakta, Kutipan 2 imajinasi','Keduanya karya nonfiksi','Kutipan 2 lebih akurat secara ilmiah'],1],
['Kutipan','“Saat warga panik menyalahkan penjaga pintu air, Sena diam di sudut balai desa. Ia mencocokkan catatan jam hujan dengan tinggi air, lalu berkata, “Pintu air dibuka pukul 03.00 karena tanggul hampir jebol.”','','','Simpulan paling tepat mengenai watak Sena adalah…',['Acuh tak acuh saat warga berdebat','Sombong karena merasa paling pintar','Cermat dan objektif berdasarkan bukti','Penakut karena enggan membantah warga'],2],
['Cuplikan Alur','(1) Raka menemukan kunci kuningan di saku jaket ayahnya. (2) Ia membuka gudang belakang tanpa izin. (3) Di dalam gudang, ia menemukan surat tua tentang alasan ayahnya pindah. (4) Keesokan harinya, sikap Raka kepada ayahnya menjadi lebih hangat.','','','Jika peristiwa (3) dihapus, dampak paling logis terhadap alur adalah…',['Cerita tetap utuh tanpa perubahan','Perubahan sikap Raka kehilangan sebab-akibat','Konflik cerita semakin menegangkan','Bagian (1) tidak lagi jadi pengenalan latar'],1],
['Ulasan X','“Novel ini sangat bagus dan seru sekali. Semua tokohnya keren.”','Ulasan Y','“Alur awalnya lambat, tetapi konflik di bab empat mengikat emosi pembaca.”','Mengapa Ulasan Y dinilai lebih berkualitas sebagai resensi karya fiksi?',['Karena memakai istilah sastra rumit','Karena menilai kelebihan dan kekurangan secara objektif','Karena tidak memuji penulis berlebihan','Karena cocok untuk pembaca dewasa'],1],
['Akhir Cerita','“Sepanjang cerita, Tara adalah pelari pemalu yang ragu tampil. Namun, pada paragraf terakhir ia tiba-tiba memimpin stadion dan menjadi juara dunia tanpa berlatih keras.”','','','Kelemahan utama dalam penyelesaian cerita tersebut adalah…',['Latar tempat berpindah terlalu cepat','Perubahan watak terjadi tiba-tiba tanpa proses logis','Jumlah tokoh pendukung terlalu sedikit','Bahasa cerita terlalu kaku bagi remaja'],1],
['Analisis Tokoh','“Dima menyembunyikan kompas kakek tanpa izin lalu membawanya ke bukit saat hujan.”','','','Sikap paling tepat menilai tindakan Dima berdasarkan cerita adalah…',['Wajar karena semua anak punya rasa penasaran','Tidak tepat karena merusak kepercayaan dan berisiko hilang','Benar karena ia ingin menemukan jalan rahasia','Baik selama kompasnya dikembalikan nanti'],1],
['Nilai Cerita','“Dalam Misteri Lentera di Jembatan Batu, Pak Ardi tidak pernah meminta bayaran meski menyalakan lentera setiap senja.”','','','Cara terbaik menyampaikan nilai keteladanan itu tanpa nasihat langsung adalah…',['Menulis kalimat ‘kita harus menolong’ di akhir','Membiarkan tokoh lain memuji Pak Ardi sepanjang halaman','Menunjukkan tindakan tulus Pak Ardi lewat adegan dan dialog','Menambahkan daftar pesan moral di bawah judul cerita'],2],
['Evaluasi Konflik','Bandingkan konflik alam (badai di laut) dengan konflik batin (takut mengakui kesalahan kepada sahabat).','','','Mengapa konflik batin sering terasa lebih dekat bagi pembaca SMP?',['Karena latar ceritanya selalu berada di sekolah','Karena dekat dengan pengalaman perasaan remaja sehari-hari','Karena konflik batin tidak membutuhkan penyelesaian','Karena konflik alam hanya cocok untuk dongeng'],1]];

function mulaiAsesmen(){let i=0;const jawab=[];
// urutan pilihan diacak sekali tiap percobaan
const urut=asesmen.map(s=>s[5].map((_,j)=>j).sort(()=>Math.random()-.5));
const kartu=(l,t,c)=>`<div class="as-k ${c}"><b>${l}</b><p>${t}</p></div>`;
const tampil=()=>{const [l,t,l2,t2,q,p]=asesmen[i],akhir=i==asesmen.length-1;
L.innerHTML=`<div class="as"><div class="as-no">Soal<br>${i+1} / ${asesmen.length}</div>${kartu(l,t,l2?'kiri':'')}${l2?kartu(l2,t2,'kanan'):''}<p class="as-t">${q}</p>`+urut[i].map((j,n)=>`<button class="as-o" style="top:${409+n*63}px" data-j="${j}" aria-pressed="false"><b>${'ABCD'[n]}.</b> ${p[j]}</button>`).join('')+`<button class="as-n" disabled><img src="aset/as_${akhir?'selesai':'lanjut'}.png" alt="${akhir?'Selesai':'Selanjutnya'}"></button></div>`;
const n=L.querySelector('.as-n'),o=L.querySelectorAll('.as-o');
o.forEach(b=>b.onclick=()=>{jawab[i]=+b.dataset.j;o.forEach(x=>x.setAttribute('aria-pressed',x==b));n.disabled=false;bunyi(600)});
n.onclick=()=>{i++;akhir?hasil():tampil()}};
const hasil=()=>{selesai(5);tampilHasil(asesmen.map((q,k)=>({huruf:'ABCD'[urut[k].indexOf(jawab[k])],ok:jawab[k]==q[6]})))};
isiIdentitas(tampil)}

halaman.asesmen=()=>'';
const bukaAsesmen=buka;buka=(k,m)=>{bukaAsesmen(k,m);$('#panggung').classList.toggle('ases',k=='asesmen');if(k=='asesmen'){L.className='';mulaiAsesmen()}};
