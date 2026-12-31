// v142: pendalaman A1 Inggris. [bisa, pola, bacaan, arti, tanya, jawaban, pengecoh]
const A1INTI = {
en1:['menceritakan kebiasaan orang lain','He works.|He does not work.|Does he work?','Rina is a nurse. She works at night. She sleeps in the morning. She does not drink coffee.','Rina perawat. Ia bekerja malam, tidur pagi, dan tidak minum kopi.','When does Rina sleep?','In the morning','At night'],
en7:['menyebut benda dan pekerjaan','a book, an egg|It is not a pen.|Is it an apple?','I have a bag. In it there is a book, an apple and an umbrella.','Di tasku ada buku, apel, dan payung.','What fruit is in the bag?','An apple','A banana'],
en19:['mengatakan yang sedang terjadi','I am reading.|I am not reading.|Are you reading?','It is seven o’clock. Dad is cooking. My sister is taking a bath. I am setting the table.','Pukul tujuh. Ayah memasak, adik mandi, saya menata meja.','Who is cooking?','Dad','The sister'],
en42:['memperkenalkan diri','I am Ali.|She is not tired.|Are they here?','Hello, I am Dewi. I am twenty. I am from Ponorogo. My friends are students.','Saya Dewi, 20 tahun, dari Ponorogo. Teman saya pelajar.','How old is Dewi?','Twenty','Twelve'],
en43:['menghitung benda','one box, two boxes|one city, two cities|one child, two children','We have two cats, three chairs and five boxes. The children play with the boxes.','Ada dua kucing, tiga kursi, lima kotak. Anak-anak bermain kotak.','How many boxes are there?','Five','Three'],
en44:['mengatakan milik siapa','my, your, his, her, our, their|This is not my key.|Is that Budi’s bike?','This is my friend Sari. Her bag is red. Her brother’s bag is blue.','Tas Sari merah, tas kakaknya biru.','What colour is Sari’s bag?','Red','Blue'],
en45:['bertanya informasi dasar','What is your name?|Where do you live?|How old are you?','“Where do you live?” “I live in Madiun.” “Who do you live with?” “With my parents.”','Percakapan tentang tempat tinggal dan teman serumah.','Where does the speaker live?','In Madiun','In Malang'],
en46:['menjelaskan isi ruangan','There is a bed.|There are two chairs.|Is there a fan?','There is a bed in my room. There are two windows. There is not a television.','Di kamarku ada tempat tidur dan dua jendela, tanpa televisi.','How many windows are there?','Two','One'],
en47:['menunjukkan letak benda','in, on, under|next to, behind|between A and B','My phone is on the table. My shoes are under the chair. The cat is behind the door.','Ponsel di meja, sepatu di bawah kursi, kucing di balik pintu.','Where are the shoes?','Under the chair','On the table'],
en48:['menanyakan dan menyebut jam','It is six o’clock.|half past six|a quarter to seven','School starts at seven. I leave home at half past six. It ends at two.','Sekolah mulai pukul 7, saya berangkat 6.30, selesai pukul 2.','When do I leave home?','At 6.30','At 7.30'],
en49:['menceritakan satu hari','I always get up early.|I usually walk.|I never skip breakfast.','I get up at five. I pray, then I help my mother. I usually go to school by bike.','Bangun pukul 5, berdoa, membantu ibu, biasanya bersepeda ke sekolah.','How do I go to school?','By bike','By bus'],
en50:['memesan makanan','I would like rice, please.|Some water, but no ice.|Do you have any soup?','“Can I help you?” “I would like fried rice and tea, please.” “Hot or cold?” “Hot, please.”','Memesan nasi goreng dan teh panas.','What tea does the customer want?','Hot','Cold'],
en51:['berbelanja dan menanyakan harga','How much is this?|How much are these?|I will take it.','“How much is this shirt?” “It is fifty thousand rupiah.” “OK, I will take two.”','Kemeja Rp50.000, pembeli mengambil dua.','How much do two shirts cost?','100,000 rupiah','50,000 rupiah'],
en52:['menggambarkan rumah','The house is small.|It has three rooms.|Does it have a garden?','Our house is small but clean. It has two bedrooms, a kitchen and a little garden.','Rumah kami kecil tapi bersih, dua kamar tidur, dapur, taman kecil.','How many bedrooms are there?','Two','Three'],
en53:['mengatakan suka dan tidak suka','I like swimming.|I do not like milk.|Do you like music?','Bima likes football and drawing. He does not like fish. His sister loves it.','Bima suka bola dan menggambar, tidak suka ikan; kakaknya suka sekali.','Who loves fish?','His sister','Bima']
};
const a1Pelajaran = V.lesson;
V.lesson = () => {
  const h = a1Pelajaran(), d = A1INTI[cur[0]];
  if (!d || !open(cur) || (N && N.id === cur[0])) return h;
  const [bisa, pola, teks, arti, tanya, ya, bukan] = d,
    opsi = cur[0].slice(2) % 2 ? [ya, bukan] : [bukan, ya];
  return h + `<div class="box"><b>Target A1: ${bisa}</b><p>Pola:<br>${pola.split('|').map(tx).join('<br>')}</p><p>${tx(teks)}<br><small>${arti}</small></p><button onclick="say(A1INTI[cur[0]][2])">Dengarkan</button><p>${tx(tanya)}</p><div class="row">${opsi.map((o) => `<button onclick="this.parentNode.nextElementSibling.textContent='${o === ya ? 'Benar.' : 'Belum tepat, baca lagi.'}'">${tx(o)}</button>`).join('')}</div><p></p></div>`;
};
