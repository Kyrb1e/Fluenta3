// v138: Inggris A1. Soal kosakata (tetap ada di menu Kosakata) diganti soal aturan, di indeks yang sama.
// Tiap baris: jenis (U ubah, K koreksi, T tulis) ~ soal ~ jawaban(|alternatif) ~ alasan
(() => {
  const D = {
    en1: `U~He works here. → negatif~He does not work here|He doesn't work here~does not + verba dasar.
U~They play chess. → ganti subjek dengan “she”~She plays chess~Orang ketiga tunggal: verba + s.
K~She go to school.~She goes to school~go → goes.
K~Does he likes tea?~Does he like tea~Setelah does, verba dasar.
T~Dia (laki-laki) tinggal di Bandung.~He lives in Bandung~He + lives.
T~Apakah dia (perempuan) bekerja di sini?~Does she work here~Does + subjek + verba dasar.`,
    en7: `K~I have a apple.~I have an apple~an sebelum bunyi vokal.
K~He is an teacher.~He is a teacher~a sebelum bunyi konsonan.
K~We waited a hour.~We waited an hour~h pada hour tidak dibaca.
T~Itu sebuah payung.~It is an umbrella|It's an umbrella|That is an umbrella|That's an umbrella~umbrella diawali bunyi vokal.
T~Dia (perempuan) seorang dokter.~She is a doctor|She's a doctor~Profesi tunggal memakai a.
U~They are students. → tunggal, subjek “he”~He is a student|He's a student~Benda tunggal butuh artikel.`,
    en19: `U~She reads a book. → sedang berlangsung~She is reading a book|She's reading a book~is + verba-ing.
U~They are working. → negatif~They are not working|They aren't working|They're not working~not setelah are.
U~He is sleeping. → pertanyaan~Is he sleeping~is pindah ke depan.
K~I am write a letter.~I am writing a letter|I'm writing a letter~am + verba-ing.
K~We running now.~We are running now|We're running now~Butuh are.
T~Saya sedang memasak.~I am cooking|I'm cooking~am + cooking.`,
    en42: `U~He is tired. → negatif~He is not tired|He isn't tired|He's not tired~not setelah is.
U~You are ready. → pertanyaan~Are you ready~are di depan.
K~They is happy.~They are happy|They're happy~they + are.
K~I hungry.~I am hungry|I'm hungry~Kalimat butuh be.
T~Kami di rumah.~We are at home|We're at home|We are home|We're home~we + are.
T~Apakah dia (perempuan) seorang guru?~Is she a teacher~Is di depan.`,
    en43: `U~one bus → two ___ (tulis frasa lengkap)~two buses~Akhiran s: tambah es.
U~one city → three ___ (tulis frasa lengkap)~three cities~y setelah konsonan → ies.
K~I have two childs.~I have two children~Jamak tak beraturan.
K~There are five mans.~There are five men~man → men.
T~Saya punya tiga kotak.~I have three boxes~box + es.
T~Dua perempuan itu guru.~The two women are teachers~woman → women.`,
    en44: `U~the bag of Rina → pakai ’s~Rina's bag~Nama + ’s.
U~This book belongs to me. → pakai “my”~This is my book~my + benda.
K~She loves his own mother. (maksudnya ibunya sendiri)~She loves her own mother|She loves her mother~she → her.
K~They wash they hands.~They wash their hands~they → their.
T~Namanya (laki-laki) Budi.~His name is Budi~his untuk laki-laki.
T~Ini rumah kami.~This is our house|This is our home~our = milik kami.`,
    en45: `U~She lives in Solo. → tanyakan tempatnya~Where does she live~Where + does + subjek + verba.
U~They start at eight. → tanyakan waktunya~What time do they start|When do they start~do untuk they.
K~Where you are from?~Where are you from~be sebelum subjek.
K~What does he wants?~What does he want~Setelah does, verba dasar.
T~Siapa namamu?~What is your name|What's your name~What + is.
T~Kapan kamu belajar?~When do you study~When + do.`,
    en46: `U~There is a book. → dua buku~There are two books~are untuk jamak.
U~There is a bank here. → pertanyaan~Is there a bank here~Is di depan there.
K~There is three cats.~There are three cats~Jamak: there are.
K~There are a chair.~There is a chair|There's a chair~Tunggal: there is.
T~Ada sebuah meja di kamar.~There is a table in the room|There's a table in the room|There is a table in the bedroom~there is + a.
T~Tidak ada kursi. (chairs)~There are no chairs|There are not any chairs|There aren't any chairs~there are no + jamak.`,
    en47: `T~Bukunya di atas meja.~The book is on the table~on = di atas, menempel.
T~Kucing itu di bawah kursi.~The cat is under the chair~under = di bawah.
T~Kuncinya di dalam tas.~The key is in the bag~in = di dalam.
K~The shop is next of the bank.~The shop is next to the bank~next to.
K~She is in front the door.~She is in front of the door~in front of.
U~The bag is on the box. → tanyakan posisinya~Where is the bag~Where + is.`,
    en48: `T~Sekarang pukul tujuh tepat.~It is seven o'clock|It's seven o'clock~o'clock untuk jam tepat.
T~Pukul berapa sekarang?~What time is it~What time + is it.
U~09.30 → pakai “half past”~half past nine~30 menit lewat.
U~10.45 → pakai “quarter to”~quarter to eleven|a quarter to eleven~15 menit menuju jam berikutnya.
K~I wake up in six.~I wake up at six~Jam memakai at.
K~It is past half two.~It is half past two|It's half past two~half past + jam.`,
    en49: `U~I get up early. → subjek “she”~She gets up early~get → gets.
U~He takes a bath. → negatif~He does not take a bath|He doesn't take a bath~does not + take.
K~She always is late.~She is always late|She's always late~Adverb setelah be.
K~I go usually by bus.~I usually go by bus~Adverb sebelum verba utama.
T~Saya sarapan pukul enam.~I have breakfast at six|I eat breakfast at six~at + jam.
T~Dia (laki-laki) tidak pernah terlambat.~He is never late|He's never late~never setelah be.`,
    en50: `K~I want a rice.~I want some rice|I want rice~rice tidak bisa dihitung.
K~There are some milk.~There is some milk|There's some milk~Tak terhitung: is.
U~I have some bread. → negatif~I do not have any bread|I don't have any bread|I have no bread~Negatif memakai any.
U~I want coffee. → tawaran sopan “Would you like…”~Would you like some coffee|Would you like coffee~Tawaran sopan.
T~Saya minta segelas air. (I would like …)~I would like a glass of water|I'd like a glass of water~a glass of.
T~Apakah ada telur? (eggs)~Are there any eggs~any dalam pertanyaan.`,
    en51: `T~Berapa harga baju ini? (shirt)~How much is this shirt~How much + is.
T~Saya ingin membeli tas. (I want …)~I want to buy a bag~want to + verba.
U~How much is the shoe? → jamak~How much are the shoes~are untuk jamak.
U~I want this. → lebih sopan dengan “would like”~I would like this|I'd like this~would like lebih sopan.
K~How much cost it?~How much does it cost~does + subjek + cost.
K~This shoes are cheap.~These shoes are cheap~Jamak: these.`,
    en52: `T~Dapurnya kecil.~The kitchen is small~The + benda + is + sifat.
T~Ibu saya ada di kamar mandi.~My mother is in the bathroom|My mom is in the bathroom~in + ruangan.
T~Ada dua kamar tidur.~There are two bedrooms~there are + jamak.
K~I am in home.~I am at home|I'm at home~at home.
K~The house have a garden.~The house has a garden~Tunggal: has.
U~The room is clean. → pertanyaan~Is the room clean~is di depan.`,
    en53: `K~I like swim.~I like swimming|I like to swim~like + -ing atau to.
K~She enjoys to cook.~She enjoys cooking~enjoy + -ing.
U~He likes running. → negatif~He does not like running|He doesn't like running~does not like.
U~You like music. → pertanyaan~Do you like music~Do di depan.
T~Saya tidak suka kopi.~I do not like coffee|I don't like coffee~do not like.
T~Apa yang kamu suka?~What do you like~What + do.`
  };
  const re = /^(Dengarkan, lalu pilih arti|Pilih kata|Ketik kata|Apa arti|Mana yang berarti)/,
    J = { U: 'Ubah kalimat: ', K: 'Perbaiki kalimat: ', T: 'Tulis dalam bahasa Inggris: ' };
  for (const [id, t] of Object.entries(D)) {
    const r = RULES.find((x) => x[0] === id);
    if (!r) continue;
    const b = t.split('\n');
    r[8].forEach((q, i) => {
      if (b.length && re.test(q[0])) {
        const [j, s, a, w] = b.shift().split('~');
        r[8][i] = [J[j] + s, a, '', w];
      }
    });
  }
  // Sesi khusus: n=-1 supaya tidak ikut menghitung sesi pelajaran yang selesai.
  window.mulaiAturan = () => {
    const q = cur[8]
      .filter((x) => Object.values(J).some((j) => x[0].startsWith(j)))
      .map((x) => ({ t: x[0], a: x[1].split('|')[0], alt: x[1].split('|') }));
    N = { id: cur[0], n: -1, q, total: q.length, selesai: 0, salah: 0, combo: 0, isi: [] };
    render();
  };
  const lama = V.lesson;
  V.lesson = () => {
    const h = lama();
    if (!D[cur[0]] || !open(cur)) return h;
    if (N && N.id === cur[0])
      return N.n < 0
        ? h.replace(' · undefined', ' · Latihan aturan').replace('Sesi 0 selesai.', 'Latihan aturan selesai.')
        : h;
    return h.replace(
      '</h1>',
      '</h1><button class="item" onclick="mulaiAturan()">Latihan aturan<br><small>Ubah, perbaiki, dan tulis kalimat</small></button>'
    );
  };
})();
