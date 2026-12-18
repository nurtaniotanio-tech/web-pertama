let pertama=true,lastKey=null;
function naik(){if(pertama){pertama=false;return}document.querySelector(".app").scrollIntoView({behavior:"smooth",block:"start"})}
/* animasi & gulir hanya saat langkah berganti (bukan saat memilih tanggal / jam) */
function anim(m){const k=s.welcome?"w":s.step;if(k===lastKey)return;lastKey=k;m.classList.remove("enter");void m.offsetWidth;m.classList.add("enter");naik()}
/* hanya tanggal yang sesuai hari praktik dokter (Senin-Jumat atau Sabtu) */
function bolehHari(d){const sab=/^Sabtu/.test(d.h),r=[];for(let n=1;r.length<5&&n<=21;n++){const g=hari(n).getDay();if(sab?g===6:(g>=1&&g<=5))r.push(n)}return r}
const BAGIAN=[
 {id:"kepala",n:"Kepala dan Saraf",i:"🧠",k:"Sakit kepala, pusing"},
 {id:"mata",n:"Mata",i:"👁️",k:"Penglihatan, mata merah"},
 {id:"tht",n:"Telinga, Hidung, Tenggorokan",i:"👂",k:"Batuk, pilek, telinga"},
 {id:"gigi",n:"Gigi dan Mulut",i:"🦷",k:"Sakit gigi, gusi"},
 {id:"dada",n:"Jantung dan Dada",i:"❤️",k:"Nyeri dada, sesak"},
 {id:"perut",n:"Perut dan Pencernaan",i:"🍽️",k:"Mual, nyeri perut"},
 {id:"kulit",n:"Kulit",i:"🧴",k:"Gatal, ruam, jerawat"},
 {id:"tulang",n:"Tulang dan Sendi",i:"🦴",k:"Nyeri sendi, patah"}
];
const D=(n,s,h,j)=>({n,s,h,j});
const JAM_PAGI=["08:00","09:00","10:00","11:00"],JAM_SORE=["13:00","14:00","15:00","16:00"];
const DOKTER={
 kepala:[D("dr. Nurtanio, Sp.N","Spesialis Saraf","Senin – Jumat, 08.00 – 12.00",JAM_PAGI),D("dr. Riziq, Sp.N","Spesialis Saraf","Senin – Jumat, 13.00 – 17.00",JAM_SORE)],
 mata:[D("dr. Nurtanio, Sp.M","Spesialis Mata","Senin – Jumat, 08.00 – 12.00",JAM_PAGI)],
 tht:[D("dr. Nurtanio, Sp.THT","Spesialis THT","Senin – Jumat, 08.00 – 12.00",JAM_PAGI),D("dr. Fardad, Sp.THT","Spesialis THT","Senin – Jumat, 13.00 – 17.00",JAM_SORE),D("dr. Syabil, Sp.THT","Spesialis THT","Sabtu, 08.00 – 12.00",JAM_PAGI)],
 gigi:[D("drg. Samanta","Dokter Gigi","Senin – Jumat, 08.00 – 12.00",JAM_PAGI),D("drg. Riziq, Sp.KG","Spesialis Konservasi Gigi","Senin – Jumat, 13.00 – 17.00",JAM_SORE)],
 dada:[D("dr. Fardad, Sp.JP","Spesialis Jantung","Senin – Jumat, 08.00 – 12.00",JAM_PAGI)],
 perut:[D("dr. Riziq, Sp.PD","Spesialis Penyakit Dalam","Senin – Jumat, 08.00 – 12.00",JAM_PAGI),D("dr. Dwi, Sp.PD","Spesialis Penyakit Dalam","Senin – Jumat, 13.00 – 17.00",JAM_SORE)],
 kulit:[D("dr. Nurtanio, Sp.KK","Spesialis Kulit","Senin – Jumat, 13.00 – 17.00",JAM_SORE),D("dr. Riziq, Sp.KK","Spesialis Kulit","Senin – Jumat, 08.00 – 12.00",JAM_PAGI)],
 tulang:[D("dr. Syabil, Sp.OT","Spesialis Ortopedi","Senin – Jumat, 08.00 – 12.00",JAM_PAGI),D("dr. Dwi, Sp.OT","Spesialis Ortopedi","Senin – Jumat, 13.00 – 17.00",JAM_SORE)]
};
const NAMA=["Pilih bagian tubuh","Pilih dokter","Pilih waktu","Isi data pasien","Booking berhasil"];
const baru=()=>({welcome:true,step:0,bagian:null,dok:null,hari:1,jam:null,kode:"",nama:"",nik:"",hp:"",bayar:"Umum",err:{}});
let s=baru();
const ikon=i=>/\.(png|jpe?g|webp|avif|gif|svg)$/i.test(i)?`<img class="ico" src="${i}" alt="">`:i;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function ambil(){s.nama=document.getElementById("nama").value.trim();s.nik=document.getElementById("nik").value.trim();s.hp=document.getElementById("hp").value.trim();s.bayar=document.getElementById("bayar").value}
function valid(){s.err={};if(s.nama.length<3)s.err.nama="Isi nama lengkap, minimal 3 huruf.";if(!/^\d{16}$/.test(s.nik))s.err.nik="NIK harus 16 angka.";if(!/^08\d{8,11}$/.test(s.hp))s.err.hp="Nomor HP diawali 08 dan berisi 10 sampai 13 angka.";return Object.keys(s.err).length===0}
const hari=n=>{const d=new Date();d.setDate(d.getDate()+n);return d};
const pendek=d=>d.toLocaleDateString("id-ID",{weekday:"short",day:"numeric",month:"short"});
const panjang=d=>d.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
const row=(a,b)=>`<div class="row"><span>${a}</span><b>${b}</b></div>`;
const penuh=(di,hr,ji)=>(di+hr+ji)%5===0;

function render(){
  document.getElementById("steps").innerHTML=NAMA.map((_,i)=>`<span class="${i<=s.step?"on":""}"></span>`).join("");
  document.getElementById("stepname").textContent=s.step<4?`Langkah ${s.step+1} dari 4: ${NAMA[s.step]}`:"Selesai";
  const m=document.getElementById("main"),f=document.getElementById("foot");
  let h="";
  if(s.welcome){
    document.getElementById("steps").innerHTML="";document.getElementById("stepname").textContent="";
    m.innerHTML=`<div class="hero"><div class="logo" aria-hidden="true"><img src="foto/logo.png" alt=""></div><h1>Selamat datang di Booking Dokter Rumah Sakit</h1><p class="sub">Buat janji dengan dokter tanpa antre di loket. Cukup empat langkah.</p></div>
    <ol class="how"><li><b>1</b>Pilih bagian tubuh yang ingin diobati</li><li><b>2</b>Pilih dokter dan lihat jam praktiknya</li><li><b>3</b>Pilih tanggal dan jam konsultasi</li><li><b>4</b>Isi data pasien lalu booking</li></ol>
    <p class="note">--.</p>`;
    f.innerHTML=`<button class="btn" id="mulai">Mulai booking</button>`;f.style.display="flex";anim(m);return;
  }
  if(s.step===0){
    h=`<h1>Bagian mana yang ingin diobati?</h1><p class="sub">Pilih bagian tubuh yang bermasalah.</p><div class="grid">`+
      BAGIAN.map(b=>`<button class="part" data-b="${b.id}"><span>${ikon(b.i)}</span><b>${b.n}</b><small>${b.k}</small></button>`).join("")+`</div>`;
  }else if(s.step===1){
    const L=DOKTER[s.bagian],b=BAGIAN.find(x=>x.id===s.bagian);
    h=`<h1>${b.n}</h1><div class="count">${L.length} dokter tersedia</div><div class="list">`+
      L.map((d,i)=>`<button class="card" data-d="${i}"><b>${d.n}</b><small>${d.s}</small><div class="jam">🕒 ${d.h}</div></button>`).join("")+`</div>`;
  }else if(s.step===2){
    const di=DOKTER[s.bagian].indexOf(s.dok);
    h=`<h1>Pilih waktu konsultasi</h1><p class="sub">${s.dok.n}<br>Jam praktik: ${s.dok.h}</p><h2>Tanggal</h2><div class="chips">`+
      bolehHari(s.dok).map(n=>`<button class="chip ${s.hari===n?"sel":""}" data-h="${n}">${pendek(hari(n))}</button>`).join("")+
      `</div><h2>Jam (yang dicoret sudah penuh)</h2><div class="chips">`+
      s.dok.j.map((j,ji)=>`<button class="chip" data-j="${j}" ${penuh(di,s.hari,ji)?"disabled":""}>${j}</button>`).join("")+`</div>`;
  }else if(s.step===3){
    h=`<h1>Isi data pasien</h1><div class="sum">${row("Dokter",s.dok.n)}${row("Jadwal",pendek(hari(s.hari))+", "+s.jam+" WIB")}</div>
    <label for="nama">Nama lengkap</label><input id="nama" value="${esc(s.nama)}" autocomplete="name"><p class="err">${s.err.nama||""}</p>
    <label for="nik">NIK (16 angka)</label><input id="nik" inputmode="numeric" maxlength="16" value="${esc(s.nik)}"><p class="err">${s.err.nik||""}</p>
    <label for="hp">Nomor HP</label><input id="hp" inputmode="tel" placeholder="08xxxxxxxxxx" value="${esc(s.hp)}"><p class="err">${s.err.hp||""}</p>
    <label for="bayar">Cara pembayaran</label><select id="bayar">${["Umum","BPJS","Asuransi swasta"].map(b=>`<option ${s.bayar===b?"selected":""}>${b}</option>`).join("")}</select>`;
  }else{
    h=`<div class="done"><div class="check" aria-hidden="true">✓</div><h1>Booking berhasil</h1><p class="sub">Tunjukkan kode ini di loket pendaftaran.</p>
    <div class="code">${s.kode}</div><div class="sum">${row("Bagian",BAGIAN.find(x=>x.id===s.bagian).n)}${row("Dokter",s.dok.n)}${row("Tanggal",panjang(hari(s.hari)))}${row("Jam",s.jam+" WIB")}${row("Pasien",esc(s.nama))}${row("Pembayaran",s.bayar)}</div>
    <p class="note">Datang 15 menit sebelum jadwal dan bawa KTP${s.bayar==="BPJS"?" serta kartu BPJS":""}.</p></div>`;
  }
  m.innerHTML=h;
  const bk=`<button class="btn ghost" id="back">Kembali</button>`;
  f.innerHTML=s.step===4?`<button class="btn" id="again">Booking lagi</button>`:(s.step===3?bk+`<button class="btn" id="kirim">Booking sekarang</button>`:(s.step>0?bk:""));
  f.style.display=f.innerHTML?"flex":"none";
  anim(m);
}
document.addEventListener("click",e=>{
  const t=e.target.closest("button");if(!t)return;
  if(t.id==="mulai"){s.welcome=false;render()}
  else if(t.dataset.b){s.bagian=t.dataset.b;s.step=1;render()}
  else if(t.dataset.d){s.dok=DOKTER[s.bagian][t.dataset.d];s.hari=bolehHari(s.dok)[0];s.step=2;render()}
  else if(t.dataset.h){s.hari=+t.dataset.h;render()}
  else if(t.dataset.j){s.jam=t.dataset.j;s.step=3;render()}
  else if(t.id==="back"){if(s.step===3)ambil();s.step--;render()}
  else if(t.id==="kirim"){ambil();if(!valid()){render();return}s.kode="BK-"+Math.random().toString(36).slice(2,6).toUpperCase()+"-"+Math.floor(100+Math.random()*900);s.step=4;render()}
  else if(t.id==="again"){s=baru();render()}
});
render();