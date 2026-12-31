// Mock-up format ujian (bukan acuan resmi): gaya IELTS & TOEFL (Inggris), Goethe-Zertifikat & TestDaF (Jerman),
// Tes Kemahiran Bahasa Arab gaya ALPT (Arab).
// Catatan jujur: ini BUKAN salinan soal resmi tahun-tahun sebelumnya. Soal IELTS, TOEFL, Goethe-Zertifikat,
// dan TestDaF berhak cipta milik penyelenggaranya dan tidak boleh disalin maupun dikutip di sini.
// Soal di bawah ini dibuat orisinal oleh Fluenta, meniru format, gaya, dan topik yang lazim muncul pada
// ujian-ujian tersebut belakangan ini. Skor yang dihasilkan hanyalah perkiraan latihan, bukan skor resmi.
const UJIAN_MOCK = {
  en: {
    brand: [
      ['ielts', 'IELTS'],
      ['toefl', 'TOEFL']
    ],
    kriteria: {
      tulis: 'Kriteria latihan Fluenta: menjawab tugas, pengorganisasian, kosakata, dan tata bahasa.',
      bicara: 'Kriteria latihan Fluenta: kelancaran dan koherensi, kosakata, tata bahasa, dan pelafalan.'
    },
    deskripsiTulis: [
      '0 - Tidak menjawab tugas atau hanya beberapa kata.',
      '1 - Ide sangat terbatas, organisasi sulit diikuti, banyak kesalahan.',
      '2 - Tugas dijawab sebagian, pengembangan ide kurang, kesalahan cukup sering.',
      '3 - Tugas dijawab dengan baik, paragraf tersusun, kesalahan jarang mengganggu makna.',
      '4 - Tugas dijawab lengkap, ide berkembang dengan contoh, bahasa akurat dan variatif.'
    ],
    deskripsiBicara: [
      '0 - Tidak menjawab.',
      '1 - Banyak jeda, jawaban sangat pendek.',
      '2 - Cukup lancar meski sering berhenti, sebagian pertanyaan dijawab.',
      '3 - Lancar, kosakata cukup beragam, hampir semua bagian dijawab dengan alasan.',
      '4 - Lancar dan koheren, kosakata luas, tata bahasa dan pelafalan jelas.'
    ],
    membaca: [
      {
        judul: 'Vertical Farming',
        teks: 'In many large cities, the land available for growing food is shrinking while the population keeps rising. Vertical farming offers one answer to this problem. Instead of planting crops across wide fields, growers stack them in layers inside buildings, warehouses, or even shipping containers, using artificial light and carefully controlled water and nutrients. Because the environment is closed, crops can be grown all year round regardless of the weather outside, and pesticides are rarely needed.\nSupporters argue that vertical farms use far less water than traditional agriculture, since the water that drains from one layer can be collected and reused for the layer below. They also point out that growing food close to the cities where it will be eaten cuts down on the fuel used for transport.\nCritics, however, note that the electricity needed to power the lights is considerable, and that vertical farms are so far best suited to leafy vegetables and herbs rather than staple crops such as wheat or rice.\nWhether vertical farming can be scaled up enough to feed entire cities remains an open question, but pilot projects in several countries are already supplying supermarkets with locally grown greens.',
        soal: [
          {
            t: 'Paragraph A: which heading fits best?',
            tipe: 'judul',
            o: [
              'Growing crops in stacked layers indoors',
              'Saving water and shortening food journeys',
              'The energy cost and limits on which crops can grow',
              'Early results from trial projects',
              'Why traditional farms are losing land',
              'The history of greenhouse farming'
            ],
            a: 'Growing crops in stacked layers indoors',
            alasan: 'Paragraf A membahas gagasan yang sesuai dengan judul ini.'
          },
          {
            t: 'Paragraph B: which heading fits best?',
            tipe: 'judul',
            o: [
              'Growing crops in stacked layers indoors',
              'Saving water and shortening food journeys',
              'The energy cost and limits on which crops can grow',
              'Early results from trial projects',
              'Why traditional farms are losing land',
              'The history of greenhouse farming'
            ],
            a: 'Saving water and shortening food journeys',
            alasan: 'Paragraf B membahas gagasan yang sesuai dengan judul ini.'
          },
          {
            t: 'Paragraph C: which heading fits best?',
            tipe: 'judul',
            o: [
              'Growing crops in stacked layers indoors',
              'Saving water and shortening food journeys',
              'The energy cost and limits on which crops can grow',
              'Early results from trial projects',
              'Why traditional farms are losing land',
              'The history of greenhouse farming'
            ],
            a: 'The energy cost and limits on which crops can grow',
            alasan: 'Paragraf C membahas gagasan yang sesuai dengan judul ini.'
          },
          {
            t: 'Paragraph D: which heading fits best?',
            tipe: 'judul',
            o: [
              'Growing crops in stacked layers indoors',
              'Saving water and shortening food journeys',
              'The energy cost and limits on which crops can grow',
              'Early results from trial projects',
              'Why traditional farms are losing land',
              'The history of greenhouse farming'
            ],
            a: 'Early results from trial projects',
            alasan: 'Paragraf D membahas gagasan yang sesuai dengan judul ini.'
          },
          {
            tipe: 'cocok',
            t: 'Which paragraph mentions the crops that vertical farming currently suits best?',
            a: 'C',
            o: ['A', 'B', 'C', 'D'],
            alasan: 'Paragraf C menyebut sayuran daun dan herba paling cocok.'
          },
          {
            tipe: 'cocok',
            t: 'Which paragraph explains how growers arrange crops?',
            a: 'A',
            o: ['A', 'B', 'C', 'D'],
            alasan: 'Paragraf A menyebut tanaman ditumpuk berlapis di dalam bangunan atau kontainer.'
          },
          {
            tipe: 'cocok',
            t: 'Which paragraph says that pilot projects already supply supermarkets?',
            a: 'D',
            o: ['A', 'B', 'C', 'D'],
            alasan: 'Paragraf D menyebut proyek percontohan sudah memasok supermarket.'
          },
          {
            tipe: 'isi',
            t: 'Pesticides are rarely needed in vertical farms because the environment is ____.',
            a: 'closed',
            alasan: 'Teks menghubungkan lingkungan tertutup dengan jarangnya pestisida dibutuhkan.',
            terima: ['enclosed']
          },
          {
            tipe: 'tfng',
            t: 'Growing food close to cities can reduce the fuel needed for transport.',
            a: 'T',
            alasan: 'Pendukung menyebut transportasi memakai lebih sedikit bahan bakar.'
          },
          {
            tipe: 'isi',
            t: 'Critics say the electricity needed for the lights is ____.',
            a: 'considerable',
            alasan: 'Kritik menyebut listrik untuk lampu jumlahnya cukup besar.',
            terima: ['significant', 'large', 'substantial']
          },
          {
            tipe: 'tfng',
            t: 'Vertical farms use more water than traditional agriculture.',
            a: 'F',
            alasan: 'Pendukung berpendapat pertanian vertikal jauh lebih hemat air.'
          },
          {
            tipe: 'isi',
            t: 'Vertical farming is currently best suited to leafy vegetables and ____.',
            a: 'herbs',
            alasan: 'Teks menyebut sayuran daun dan herba.',
            terima: ['herb']
          },
          {
            tipe: 'tfng',
            t: 'Most vertical farms are located on the outskirts of cities.',
            a: 'NG',
            alasan: 'Teks tidak membahas lokasi pertanian vertikal terhadap pinggiran kota.'
          }
        ]
      },
      {
        judul: 'Bike-Sharing in Cities',
        teks: 'Bike-sharing schemes first appeared in Europe in the 1960s, when a few cities left bicycles in public spaces for anyone to use free of charge. Most of those early programmes failed, because bicycles were stolen or damaged and nobody was responsible for them. Modern systems solved this problem with docking stations, electronic locks, and smartphone apps that track every bike. Users now pay a small fee for each trip, and the bicycles must be returned to a station.\nResearchers who study these systems report that they work best in dense neighbourhoods, where short trips are common. Many riders use them to reach a train station or to complete the last few kilometres of a journey. However, the schemes can struggle in hilly areas or in cities where stations are spaced far apart. Some operators have responded by adding electric bicycles, which make hills easier but cost more to maintain.\nPlanners also stress that bike-sharing is only one part of a wider transport system. Without safe cycle lanes, riders may avoid the bicycles altogether, and a shortage of bicycles at peak hours can frustrate users who depend on them.',
        soal: [
          {
            tipe: 'cocok',
            t: 'Which paragraph explains why the earliest programmes failed?',
            a: 'A',
            o: ['A', 'B', 'C'],
            alasan: 'Paragraf A menyebut sepeda sering dicuri atau rusak.'
          },
          {
            t: 'What do modern systems use to keep track of bicycles?',
            o: [
              'Smartphone apps and electronic locks',
              'Paper registration cards',
              'Satellite phones',
              'Printed maps of the city'
            ],
            a: 'Smartphone apps and electronic locks',
            alasan: 'Sistem modern memakai aplikasi ponsel dan kunci elektronik.'
          },
          {
            tipe: 'cocok',
            t: 'Which paragraph says where bike-sharing works best?',
            a: 'B',
            o: ['A', 'B', 'C'],
            alasan: 'Paragraf B menyebut lingkungan padat dengan perjalanan pendek.'
          },
          {
            t: 'What is one common use of bike-sharing mentioned in the text?',
            o: [
              'Reaching a train station',
              'Carrying heavy goods',
              'Racing in competitions',
              'Replacing all private cars'
            ],
            a: 'Reaching a train station',
            alasan: 'Teks menyebut pengguna memakainya untuk mencapai stasiun kereta.'
          },
          {
            tipe: 'cocok',
            t: 'Which paragraph says bike-sharing is only one part of a wider transport system?',
            a: 'C',
            o: ['A', 'B', 'C'],
            alasan: 'Paragraf C menyebut berbagi sepeda hanya bagian dari sistem transportasi.'
          },
          {
            t: 'Why have some operators added electric bicycles?',
            o: [
              'To make hills easier to climb',
              'To lower the fare for riders',
              'To remove the need for stations',
              'To replace all smartphone apps'
            ],
            a: 'To make hills easier to climb',
            alasan: 'Sepeda listrik membuat tanjakan lebih mudah, meski biayanya lebih tinggi.'
          },
          {
            tipe: 'tfng',
            t: 'Riders may avoid bike-sharing if there are no safe cycle lanes.',
            a: 'T',
            alasan: 'Teks menyebut pengendara bisa menghindari sepeda tanpa jalur aman.'
          },
          {
            tipe: 'isi',
            t: 'A shortage of bicycles at ____ hours can frustrate users.',
            a: 'peak',
            alasan: 'Teks menyebut kekurangan sepeda pada jam sibuk.',
            terima: ['rush']
          },
          {
            tipe: 'tfng',
            t: 'Docking stations are not used in modern bike-sharing systems.',
            a: 'F',
            alasan: 'Teks menyebut stasiun dok dipakai sistem modern.'
          },
          {
            t: 'What is the main idea of the passage?',
            o: [
              'Bike-sharing has grown into a useful option that depends on wider planning',
              'Bicycles are cheaper than cars in every city',
              'Electric bicycles will replace all other bicycles',
              'Public transport is no longer needed in cities'
            ],
            a: 'Bike-sharing has grown into a useful option that depends on wider planning',
            alasan:
              'Gagasan utamanya: sistem ini berkembang menjadi pilihan yang berguna, tetapi bergantung pada perencanaan yang lebih luas.'
          },
          {
            tipe: 'isi',
            t: 'The earliest programmes left bicycles in public spaces free of ____.',
            a: 'charge',
            alasan: 'Program awal meninggalkan sepeda gratis di ruang publik.'
          },
          {
            tipe: 'tfng',
            t: 'Users must return the bicycle to a station after each trip.',
            a: 'T',
            alasan: 'Teks menyebut sepeda harus dikembalikan ke stasiun.'
          },
          {
            tipe: 'tfng',
            t: 'Bike-sharing will replace public transport entirely.',
            a: 'F',
            alasan: 'Perencana menyebut sistem ini hanya bagian dari transportasi yang lebih luas.'
          }
        ]
      },
      {
        judul: 'Sleep and Memory',
        teks: 'For many years, sleep was considered a time when the brain simply rested. Recent research suggests that the brain is very active during sleep, particularly when it processes what we learned during the day. Scientists believe that certain sleep stages help move information from short-term storage into longer-term memory.\nIn one well-known type of experiment, volunteers learned a list of word pairs before going to bed. Those who slept after learning remembered more pairs the next morning than volunteers who stayed awake for the same period. Researchers concluded that sleep does more than protect memories from being forgotten; it actively strengthens them.\nSleep does not help everyone equally, however. Teenagers, for example, often need more sleep than adults, yet many of them sleep less because of early school start times and late-night screen use. Doctors also warn that people who sleep only a few hours a night may have trouble concentrating and may find it harder to learn new skills.\nThe advice from sleep specialists is simple. Going to bed at roughly the same time each night, keeping bedrooms dark and quiet, and avoiding bright screens in the hour before sleep can all improve the quality of rest.',
        soal: [
          {
            t: 'What was sleep traditionally thought to do?',
            o: [
              'Allow the brain to rest',
              'Improve physical strength only',
              'Stop memories from forming',
              'Speed up digestion'
            ],
            a: 'Allow the brain to rest',
            alasan: 'Teks menyebut tidur dulu dianggap waktu ketika otak sekadar beristirahat.'
          },
          {
            t: 'What do recent studies suggest the brain does during sleep?',
            o: [
              'Processes what was learned during the day',
              'Stops all activity',
              'Controls only breathing',
              'Forgets recent events'
            ],
            a: 'Processes what was learned during the day',
            alasan: 'Penelitian terbaru menunjukkan otak sangat aktif memproses pelajaran hari itu.'
          },
          {
            tipe: 'cocok',
            t: 'Which paragraph describes the word-pair experiment?',
            a: 'B',
            o: ['A', 'B', 'C', 'D'],
            alasan: 'Paragraf B membahas eksperimen pasangan kata.'
          },
          {
            t: 'What did researchers conclude about sleep and memory?',
            o: [
              'Sleep actively strengthens memories',
              'Sleep has no effect on memory',
              'Sleep helps only children',
              'Sleep causes forgetting'
            ],
            a: 'Sleep actively strengthens memories',
            alasan: 'Peneliti menyimpulkan tidur memperkuat ingatan, bukan sekadar melindunginya.'
          },
          {
            tipe: 'cocok',
            t: 'Which paragraph mentions teenagers and their sleep?',
            a: 'C',
            o: ['A', 'B', 'C', 'D'],
            alasan: 'Paragraf C membahas remaja dan kebiasaan tidur mereka.'
          },
          {
            tipe: 'cocok',
            t: 'Which paragraph mentions the risks of sleeping only a few hours?',
            a: 'C',
            o: ['A', 'B', 'C', 'D'],
            alasan: 'Paragraf C menyebut risiko kurang tidur.'
          },
          {
            tipe: 'tfng',
            t: 'Specialists advise going to bed at roughly the same time each night.',
            a: 'T',
            alasan: 'Saran tidur menyebut jam tidur yang kurang lebih sama.'
          },
          {
            tipe: 'isi',
            t: 'The word-pair experiment suggests that sleep helps people remember ____ information.',
            a: 'new',
            alasan: 'Eksperimen menunjukkan tidur membantu mengingat informasi baru.',
            terima: ['fresh']
          },
          {
            tipe: 'tfng',
            t: 'Teenagers generally sleep more than adults.',
            a: 'F',
            alasan: 'Teks menyebut remaja sering butuh lebih banyak tidur, tetapi sering kurang.'
          },
          {
            tipe: 'isi',
            t: 'Sleep plays an active role in learning and ____.',
            a: 'memory',
            alasan: 'Gagasan utama menyebut tidur berperan dalam belajar dan mengingat.',
            terima: ['memories']
          },
          {
            tipe: 'tfng',
            t: 'Sleeping only a few hours a night causes weight gain.',
            a: 'NG',
            alasan: 'Teks tidak membahas kenaikan berat badan.'
          },
          {
            tipe: 'isi',
            t: 'Many teenagers sleep less because of late-night ____ use.',
            a: 'screen',
            alasan: 'Teks menyebut penggunaan layar hingga larut malam.',
            terima: ['screens']
          },
          {
            tipe: 'tfng',
            t: 'Bright screens should be avoided in the hour before sleep.',
            a: 'T',
            alasan: 'Saran tidur menyebut layar terang sebaiknya dihindari.'
          },
          {
            t: "What is the writer's attitude toward the idea that sleep is only rest?",
            o: [
              'It is outdated, because the brain is active during sleep',
              'It is fully supported by recent research',
              'It is a view shared only by children',
              'It is a view the writer never mentions'
            ],
            a: 'It is outdated, because the brain is active during sleep',
            alasan: 'Penulis menganggap pandangan lama itu tidak sesuai dengan penelitian terbaru.'
          }
        ]
      }
    ],
    menyimak: [
      {
        judul: 'Library Orientation',
        skrip:
          'Good morning, everyone, and welcome to the university library. Before you start studying here, let me explain a few things. First, your student card also works as your library card, so please bring it every time you visit. Second, you can borrow up to eight books for three weeks, and you can renew them online twice if nobody else has requested them. Third, the quiet study area is on the third floor, while group discussion rooms are on the second floor and must be booked in advance through the library website. Finally, if you return a book late, there is a small fine per day, but the fine is waived during the first week of each semester.',
        soal: [
          {
            t: 'What also works as a library card?',
            o: ['The student card', 'A passport', 'A separate library ID', 'An email address'],
            a: 'The student card',
            alasan: 'Disebutkan kartu mahasiswa berfungsi sekaligus sebagai kartu perpustakaan.'
          },
          {
            t: 'How many books can a student borrow at once?',
            o: ['Eight', 'Three', 'Twenty-one', 'Two'],
            a: 'Eight',
            alasan: 'Teks menyebut dapat meminjam hingga delapan buku.'
          },
          {
            t: 'Where is the quiet study area located?',
            o: ['The third floor', 'The second floor', 'The ground floor', 'The basement'],
            a: 'The third floor',
            alasan: 'Area belajar tenang disebutkan berada di lantai tiga.'
          },
          {
            t: 'How must group discussion rooms be reserved?',
            o: [
              'Through the library website in advance',
              'By calling the librarian',
              'By simply walking in',
              'They cannot be reserved'
            ],
            a: 'Through the library website in advance',
            alasan: 'Disebutkan ruang diskusi harus dipesan lewat situs web perpustakaan.'
          },
          {
            t: 'When is the late-return fine waived?',
            o: ['During the first week of each semester', 'Every Friday', 'During final exams', 'Never'],
            a: 'During the first week of each semester',
            alasan: 'Denda dihapuskan pada minggu pertama tiap semester.'
          },
          {
            tipe: 'isi',
            t: 'Students can borrow books for ____ weeks.',
            a: 'three',
            alasan: 'Pembicara menyebut tiga minggu.',
            terima: ['3']
          },
          {
            tipe: 'isi',
            t: 'Books can be renewed online ____ times.',
            a: 'twice',
            alasan: 'Buku bisa diperpanjang dua kali secara daring.',
            terima: ['2', 'two times']
          },
          {
            tipe: 'isi',
            t: 'The late-return fine is charged per ____.',
            a: 'day',
            alasan: 'Denda kecil dikenakan per hari.'
          },
          {
            tipe: 'isi',
            t: 'Group discussion rooms are on the ____ floor.',
            a: 'second',
            alasan: 'Ruang diskusi berada di lantai dua.',
            terima: ['2nd']
          },
          {
            t: 'Label the plan (text version, north at the top): second floor, group discussion rooms; third floor, the ____ study area.',
            a: 'quiet',
            terima: ['quiet', 'quiet study area'],
            tipe: 'isi',
            alasan: 'The script says the quiet study area is on the third floor.'
          }
        ]
      },
      {
        judul: 'Route Change Notice',
        skrip:
          'Attention, passengers on route twelve. Due to roadworks on Station Road, buses will no longer stop at the Central Market stop until the end of the month. Instead, they will stop at the Park Gate stop, which is two hundred metres further north. Buses will leave from the Park Gate stop every fifteen minutes between seven and nine in the morning. Please allow a few extra minutes for your journey, and check the timetable on the city transport website for updates. We apologise for the inconvenience.',
        soal: [
          {
            t: 'Why have buses changed their stop?',
            o: [
              'Roadworks on Station Road',
              'A new shopping centre opened',
              'A bus broke down',
              'The timetable was printed incorrectly'
            ],
            a: 'Roadworks on Station Road',
            alasan: 'Pengumuman menyebut perbaikan jalan di Station Road.'
          },
          {
            t: 'Where will buses stop instead of Central Market?',
            o: [
              'At Park Gate, two hundred metres further north',
              'At the railway station',
              'At the university',
              'At the airport'
            ],
            a: 'At Park Gate, two hundred metres further north',
            alasan: 'Halte pengganti adalah Park Gate, 200 meter lebih ke utara.'
          },
          {
            t: 'How often do buses leave between seven and nine in the morning?',
            o: ['Every fifteen minutes', 'Every five minutes', 'Every hour', 'Every thirty minutes'],
            a: 'Every fifteen minutes',
            alasan: 'Disebutkan bus berangkat setiap lima belas menit pada jam tersebut.'
          },
          {
            t: 'What should passengers allow?',
            o: [
              'Extra time for the journey',
              'A cheaper fare',
              'A different ticket',
              'A bicycle ride to the stop'
            ],
            a: 'Extra time for the journey',
            alasan: 'Penumpang diminta menyediakan waktu tambahan.'
          },
          {
            t: 'Where can passengers find updates?',
            o: [
              'On the city transport website',
              'From the bus driver at home',
              'In the local newspaper only',
              'By calling the mayor'
            ],
            a: 'On the city transport website',
            alasan: 'Pengumuman menyebut situs transportasi kota untuk pembaruan.'
          },
          {
            tipe: 'isi',
            t: 'Buses will avoid the Central Market stop until the end of the ____.',
            a: 'month',
            alasan: 'Pengumuman menyebut akhir bulan.'
          },
          {
            tipe: 'isi',
            t: 'The new stop is called ____.',
            a: 'Park Gate',
            alasan: 'Halte pengganti bernama Park Gate.',
            terima: ['park gate']
          },
          {
            tipe: 'isi',
            t: 'The new stop is ____ metres further north.',
            a: '200',
            alasan: 'Halte baru 200 meter ke utara.',
            terima: ['two hundred']
          },
          {
            tipe: 'isi',
            t: 'Buses leave every fifteen minutes between seven and ____ in the morning.',
            a: 'nine',
            alasan: 'Keberangkatan setiap 15 menit pukul 7 sampai 9 pagi.',
            terima: ['9']
          },
          {
            tipe: 'tfng',
            t: 'The speaker apologises for the inconvenience.',
            a: 'T',
            alasan: 'Pembicara meminta maaf di akhir pengumuman.'
          }
        ]
      },
      {
        judul: 'Project Check-in',
        skrip:
          "Maya: Did you finish the survey for our geography project? Tom: Almost. I asked fifty people about their travel to school, but only thirty-two replied. Maya: Thirty-two is fine if we explain the response rate in the report. Tom: I'm more worried about the questions. Some people said the options were confusing. Maya: Then let's rewrite them and send a second version to the people who didn't reply. Tom: Good idea. The deadline is Friday, so we'd better do it tomorrow morning.",
        soal: [
          {
            t: 'How many people did Tom ask?',
            o: ['Fifty', 'Thirty-two', 'Eighty', 'Twelve'],
            a: 'Fifty',
            alasan: 'Tom mengatakan ia bertanya kepada lima puluh orang.'
          },
          {
            t: 'How many people replied?',
            o: ['Thirty-two', 'Fifty', 'Twelve', 'Eighty'],
            a: 'Thirty-two',
            alasan: 'Hanya tiga puluh dua orang yang membalas.'
          },
          {
            t: 'What is Tom worried about?',
            o: [
              'The survey questions being confusing',
              'The deadline being too late',
              'The cost of printing',
              'The length of the report'
            ],
            a: 'The survey questions being confusing',
            alasan: 'Tom khawatir sebagian pilihan jawaban membingungkan.'
          },
          {
            t: 'What do they plan to do?',
            o: [
              'Rewrite the questions and send a second version',
              'Cancel the survey',
              'Ask the teacher to answer for them',
              'Remove the report'
            ],
            a: 'Rewrite the questions and send a second version',
            alasan: 'Mereka sepakat menulis ulang pertanyaan dan mengirim versi kedua.'
          },
          {
            t: 'Which day is the project deadline?',
            o: ['Friday', 'Tomorrow', 'Next Monday', 'Thursday'],
            a: 'Friday',
            alasan: 'Tom menyebut tenggatnya hari Jumat.'
          },
          {
            t: 'Which subject is the project for?',
            o: ['Geography', 'Biology', 'History', 'Mathematics'],
            a: 'Geography',
            alasan: 'Percakapan menyebut proyek geografi.'
          },
          {
            t: 'What was the survey about?',
            o: ['Travel to school', 'Favourite foods', 'Reading habits', 'Sports clubs'],
            a: 'Travel to school',
            alasan: 'Survei menanyakan cara orang bepergian ke sekolah.'
          },
          {
            tipe: 'isi',
            t: 'The report should explain the ____ rate.',
            a: 'response',
            alasan: 'Maya menyarankan tingkat respons dijelaskan dalam laporan.',
            terima: ['responses']
          },
          {
            tipe: 'tfng',
            t: 'The second version of the survey will be sent to everyone in the school.',
            a: 'F',
            alasan: 'Versi kedua dikirim kepada orang yang belum membalas.'
          },
          {
            t: 'When will they work on the survey again?',
            o: ['Tomorrow morning', 'Tonight', 'Next week', 'Friday evening'],
            a: 'Tomorrow morning',
            alasan: 'Tom mengusulkan mengerjakannya besok pagi.'
          }
        ]
      },
      {
        judul: 'Lecture: Coral Reefs',
        skrip:
          "Today we'll look at coral reefs. Although they cover less than one percent of the ocean floor, reefs are home to about a quarter of all known marine species. Reef-building corals live in partnership with tiny algae, which provide food through photosynthesis. When ocean water becomes too warm, corals expel these algae, and the coral turns white. This process is called bleaching. A bleached coral is not necessarily dead, but it is much weaker, and it may die if the stress continues for several weeks.",
        soal: [
          {
            t: 'What percentage of the ocean floor do reefs cover?',
            o: ['Less than one percent', 'About half', 'Around ten percent', 'Nearly all of it'],
            a: 'Less than one percent',
            alasan: 'Dosen menyebut terumbu menutupi kurang dari satu persen dasar laut.'
          },
          {
            t: 'What share of known marine species live on reefs?',
            o: ['About a quarter', 'About a tenth', 'Nearly all', 'Almost none'],
            a: 'About a quarter',
            alasan: 'Sekitar seperempat spesies laut yang dikenal hidup di terumbu.'
          },
          {
            t: 'What do the algae provide to corals?',
            o: [
              'Food through photosynthesis',
              'Protection from storms',
              'Shelter from predators',
              'Minerals from the seabed'
            ],
            a: 'Food through photosynthesis',
            alasan: 'Alga menyediakan makanan melalui fotosintesis.'
          },
          {
            t: 'What causes coral bleaching?',
            o: [
              'Ocean water becoming too warm',
              'Too much rainfall',
              'Fish eating the coral',
              'Cold winters'
            ],
            a: 'Ocean water becoming too warm',
            alasan: 'Pemutihan terjadi ketika air laut terlalu hangat.'
          },
          {
            t: 'What does the lecturer say about a bleached coral?',
            o: [
              'It is weaker and may die if stress continues',
              'It is always dead',
              'It grows faster than before',
              'It becomes a new species'
            ],
            a: 'It is weaker and may die if stress continues',
            alasan: 'Karang yang memutih belum tentu mati, tetapi lemah dan bisa mati jika tekanan berlanjut.'
          },
          {
            tipe: 'isi',
            t: 'The loss of colour in corals is called ____.',
            a: 'bleaching',
            alasan: 'Proses itu disebut bleaching.',
            terima: ['bleach']
          },
          {
            t: 'What happens when corals expel the algae that live with them?',
            o: [
              'The coral turns white',
              'The coral grows faster',
              'The coral becomes stronger',
              'The coral moves to deeper water'
            ],
            a: 'The coral turns white',
            alasan: 'Ketika alga dikeluarkan, karang menjadi putih.'
          },
          {
            tipe: 'tfng',
            t: 'A bleached coral always dies immediately.',
            a: 'F',
            alasan: 'Karang yang memutih belum tentu mati, dan bisa mati setelah beberapa minggu.'
          },
          {
            t: 'What kind of relationship do corals have with algae?',
            o: [
              'A partnership',
              'A competition for food only',
              'A parasitic relationship',
              'No relationship at all'
            ],
            a: 'A partnership',
            alasan: 'Dosen menyebut karang dan alga hidup dalam kemitraan.'
          },
          {
            tipe: 'tfng',
            t: 'Reefs cover nearly all of the ocean floor.',
            a: 'F',
            alasan: 'Terumbu menutupi kurang dari satu persen dasar laut.'
          }
        ]
      }
    ],
    tata: {
      soal: [
        {
          t: 'By the time she arrived, the meeting ___ already.',
          o: ['had started', 'has started', 'was starting', 'starts'],
          a: 'had started',
          alasan: 'Past perfect untuk kejadian yang selesai sebelum kejadian lampau lain.'
        },
        {
          t: 'This report is far more detailed ___ the previous one.',
          o: ['than', 'that', 'as', 'from'],
          a: 'than',
          alasan: 'Perbandingan comparative memakai "than".'
        },
        {
          t: 'The company has been ___ renewable energy for a decade.',
          o: ['investing in', 'investing at', 'invest on', 'invested for'],
          a: 'investing in',
          alasan: '"invest in something" adalah kolokasi yang tepat.'
        },
        {
          t: 'If the results ___ different, we would have changed the plan.',
          o: ['had been', 'were', 'are', 'have been'],
          a: 'had been',
          alasan: 'Third conditional: if + past perfect, would have + past participle.'
        },
        {
          t: 'Neither the manager nor the two engineers ___ aware of the change.',
          o: ['was', 'were', 'are', 'be'],
          a: 'were',
          alasan:
            'Pada neither...nor, kata kerja mengikuti subjek yang paling dekat dengannya. Di sini subjek terdekat adalah "the two engineers" (jamak), jadi memakai "were".'
        },
        {
          t: 'The proposal, ___ was submitted last week, is still under review.',
          o: ['which', 'who', 'what', 'whose'],
          a: 'which',
          alasan: 'Klausa relatif nonrestriktif untuk benda memakai "which".'
        },
        {
          t: 'She is used to ___ long hours as a nurse.',
          o: ['working', 'work', 'worked', 'works'],
          a: 'working',
          alasan: '"be used to" diikuti gerund.'
        },
        {
          t: 'The bridge, built in 1920, ___ currently under renovation.',
          o: ['is', 'are', 'being', 'was been'],
          a: 'is',
          alasan: 'Subjek tunggal "the bridge" memakai "is".'
        }
      ]
    },
    tulis: [
      {
        prompt:
          'IELTS Writing Task 1 (gaya): The table below shows the percentage of households with internet access in three cities in 2010, 2015, and 2020.\n\nCity | 2010 | 2015 | 2020\nNorthbridge | 45% | 62% | 88%\nEastport | 30% | 55% | 79%\nSouthvale | 60% | 68% | 74%\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
        cekList: [
          'Memuat gambaran umum tentang tren',
          'Membandingkan ketiga kota, bukan hanya satu',
          'Menyebut angka penting dengan tepat',
          'Menulis minimal 150 kata'
        ]
      },
      {
        prompt:
          'IELTS Writing Task 2 (gaya): Some people believe that online learning can never be as effective as classroom learning, while others think it offers real advantages. Discuss both views and give your own opinion. Write at least 250 words.',
        cekList: [
          'Membahas kedua sudut pandang, bukan hanya satu',
          'Menyatakan pendapatmu sendiri dengan jelas',
          'Memberi contoh atau alasan konkret untuk tiap poin',
          'Paragraf tersusun rapi dengan kalimat penghubung',
          'Kesimpulan yang merangkum pendapatmu'
        ]
      }
    ],
    bicara: [
      {
        prompt:
          "IELTS Speaking Part 1 (gaya): Let's talk about your hometown. What do you like most about it? Do you think you will still live there in ten years? Why?",
        cekList: [
          'Menjawab setiap pertanyaan dengan kalimat lengkap',
          'Memberi alasan singkat untuk setiap jawaban',
          'Berbicara lancar tanpa jeda panjang'
        ]
      },
      {
        prompt:
          'IELTS Speaking Part 2 (gaya): Describe a skill you would like to learn in the future. You should say: what the skill is, why you want to learn it, how you would learn it, and explain how this skill might change your life. You have 1 minute to prepare, then speak for 1-2 minutes.',
        cekList: [
          'Menjawab keempat poin pada kartu',
          'Berbicara lancar tanpa jeda panjang',
          'Memakai kosakata yang beragam, bukan hanya kata dasar',
          'Pelafalan cukup jelas untuk dipahami'
        ]
      },
      {
        prompt:
          'IELTS Speaking Part 3 (gaya): Do you think schools should teach practical skills such as cooking and budgeting? Why? How has the way people learn new skills changed in recent years? Do you think this change is positive?',
        cekList: [
          'Memberi pendapat dan alasan yang jelas',
          'Membahas pandangan lain, bukan hanya satu sisi',
          'Memakai contoh atau perbandingan'
        ]
      }
    ],
    // Tulis dan bicara TOEFL memakai tugas bernama resmi (Write an Email, Write for an Academic Discussion,
    // Take an Interview), bukan soal IELTS. Bacaan dan menyimak belum dibuat khusus TOEFL.
    per: {
      toefl: {
        tata: {
          soal: [
            {
              t: 'Build a sentence: the / report / was / submitted / yesterday',
              tipe: 'isi',
              a: 'The report was submitted yesterday',
              terima: ['The report was submitted yesterday.'],
              alasan: 'Susun ulang kata menjadi kalimat utuh dengan urutan yang benar.'
            },
            {
              t: 'Build a sentence: if / you / study / hard / you / will / pass',
              tipe: 'isi',
              a: 'If you study hard, you will pass',
              terima: ['If you study hard you will pass'],
              alasan: 'Susun ulang kata menjadi kalimat utuh dengan urutan yang benar.'
            },
            {
              t: 'Build a sentence: has / the / professor / not / reviewed / the / draft',
              tipe: 'isi',
              a: 'The professor has not reviewed the draft',
              terima: ['The professor has not reviewed the draft.'],
              alasan: 'Susun ulang kata menjadi kalimat utuh dengan urutan yang benar.'
            },
            {
              t: 'Build a sentence: many / students / prefer / studying / in / groups',
              tipe: 'isi',
              a: 'Many students prefer studying in groups',
              terima: ['Many students prefer studying in groups.'],
              alasan: 'Susun ulang kata menjadi kalimat utuh dengan urutan yang benar.'
            }
          ]
        },
        catatan:
          'Tulis dan bicara mengikuti nama tugas TOEFL iBT. Bacaan dan menyimak memakai format pilihan ganda, tetapi durasinya belum disesuaikan dengan TOEFL iBT 2026.',
        petunjukBaca: '<p><small>Petunjuk: pilih satu jawaban yang paling sesuai dengan teks.</small></p>',
        petunjukSimak:
          '<p><small>Petunjuk: dengarkan rekaman sebelum menjawab, lalu pilih satu jawaban yang paling sesuai.</small></p>',
        kriteria: {
          tulis: 'Kriteria latihan Fluenta: penyelesaian tugas, organisasi, dan penggunaan bahasa.',
          bicara: 'Kriteria latihan Fluenta: penyampaian, penggunaan bahasa, dan pengembangan topik.'
        },
        deskripsiTulis: [
          '0 - Tidak menjawab tugas.',
          '1 - Hanya satu permintaan atau pendapat disebut, bahasa sering menghambat.',
          '2 - Tugas dijawab sebagian, pengembangan singkat, beberapa kesalahan.',
          '3 - Semua bagian tugas dijawab, alasan jelas, bahasa cukup akurat.',
          '4 - Semua bagian dijawab lengkap, pengembangan kuat, bahasa lancar dan akurat.'
        ],
        deskripsiBicara: [
          '0 - Tidak menjawab.',
          '1 - Jawaban tidak jelas, banyak jeda, sulit dipahami.',
          '2 - Jawaban pokok ada, pengembangan minim, pelafalan kadang mengganggu.',
          '3 - Jawaban jelas dengan alasan atau contoh, penyampaian cukup lancar.',
          '4 - Jawaban lancar, terorganisasi, dengan contoh dan pelafalan jelas.'
        ],
        membaca: [
          {
            judul: 'Coral Nurseries',
            teks: 'Coral nurseries are underwater structures where fragments of coral are grown on frames before being planted back on damaged reefs. Scientists began using this method in the 1990s, and it has since spread to many tropical regions.\nGrowing fragments in a nursery is faster than waiting for natural coral to recover. Fragments can grow several times faster in nurseries because they are protected from predators and kept in clean, moving water. Divers then attach the fragments to the reef by hand.\nHowever, the method has limits. Planting costs are high, and transplanted corals may still die if the water remains too warm. Researchers therefore argue that nurseries should support, not replace, efforts to reduce pollution and climate change.\nMonitoring programmes record how many transplanted fragments survive. Teams usually check them every few months, because early losses often signal problems with water quality or with the way fragments were attached.\nSome researchers also compare nursery fragments with wild coral growing nearby. When both are exposed to the same warm water, the nursery fragments often recover more quickly, which suggests that the protected setting itself helps. Results like these are still limited to a few sites, so most scientists treat them as promising rather than conclusive.',
            soal: [
              {
                t: 'What is the main purpose of a coral nursery?',
                o: [
                  'To grow coral fragments before planting them on damaged reefs',
                  'To measure the temperature of ocean water',
                  'To breed fish that eat coral algae',
                  'To replace natural reefs completely'
                ],
                a: 'To grow coral fragments before planting them on damaged reefs',
                alasan:
                  'Paragraf A menjelaskan bahwa fragmen karang ditumbuhkan dulu sebelum ditanam kembali.'
              },
              {
                t: 'Why do fragments grow faster in a nursery?',
                o: [
                  'They receive more sunlight than wild coral',
                  'They are protected and kept in clean, moving water',
                  'They are fed special fish',
                  'They are grown only in warm water'
                ],
                a: 'They are protected and kept in clean, moving water',
                alasan: 'Paragraf B menyebut perlindungan dari predator dan air bersih yang bergerak.'
              },
              {
                t: 'How are fragments attached to the reef?',
                o: [
                  'By machines that drill into rock',
                  'By divers using their hands',
                  'By scientists using glue made from algae',
                  'By waves that carry them'
                ],
                a: 'By divers using their hands',
                alasan: 'Paragraf B: penyelam memasang fragmen dengan tangan.'
              },
              {
                t: 'What is one limit of the method mentioned in paragraph C?',
                o: [
                  'Planting costs are high',
                  'The method is illegal in most countries',
                  'Fragments cannot survive in nurseries',
                  'Nurseries need no maintenance'
                ],
                a: 'Planting costs are high',
                alasan: 'Paragraf C menyebut biaya penanaman yang tinggi.'
              },
              {
                t: 'What do researchers suggest?',
                o: [
                  'Nurseries should replace efforts to reduce pollution',
                  'Nurseries should support efforts to reduce pollution and climate change',
                  'Nurseries should be built only in cold water',
                  'Nurseries should stop after the 1990s'
                ],
                a: 'Nurseries should support efforts to reduce pollution and climate change',
                alasan:
                  'Paragraf C: pembibitan sebaiknya mendukung, bukan menggantikan, upaya mengurangi polusi.'
              }
            ]
          },
          {
            judul: 'Campus Library Notice',
            teks: 'Notice: The library will close at 18:00 on Friday for a staff meeting. On Saturday it opens at 09:00 and closes at 15:00.\nPrinting is free on the ground floor until Thursday. After that, each page costs a small fee.',
            soal: [
              {
                t: 'When will the library close early?',
                o: [
                  'On Friday at 18:00',
                  'On Saturday at 15:00',
                  'On Thursday at 09:00',
                  'On Sunday at 18:00'
                ],
                a: 'On Friday at 18:00',
                alasan: 'Pengumuman menyebut tutup pukul 18.00 pada Jumat untuk rapat staf.'
              },
              {
                t: 'What changes after Thursday?',
                o: [
                  'Printing will be free',
                  'The library will open earlier',
                  'Printing will cost a fee',
                  'The ground floor will close'
                ],
                a: 'Printing will cost a fee',
                alasan: 'Setelah Kamis, setiap halaman cetak dikenai biaya kecil.'
              },
              {
                t: 'Where can students print for free until Thursday?',
                o: ['On the third floor', 'On the ground floor', 'In the group rooms', 'At the front desk'],
                a: 'On the ground floor',
                alasan: 'Pengumuman menyebut lantai dasar untuk cetak gratis.'
              },
              {
                t: 'Complete the word: The library closes at six on Fri____.',
                tipe: 'isi',
                a: 'day',
                terima: ['day'],
                alasan: 'Kata lengkap: Friday, huruf terakhir day.'
              },
              {
                t: 'Complete the word: Printing is free on the ground fl____.',
                tipe: 'isi',
                a: 'oor',
                terima: ['oor'],
                alasan: 'Kata lengkap: floor.'
              },
              {
                t: 'Complete the word: Each page costs a small f____.',
                tipe: 'isi',
                a: 'ee',
                terima: ['ee'],
                alasan: 'Kata lengkap: fee.'
              }
            ]
          },
          {
            judul: 'Urban Beekeeping',
            teks: 'Urban beekeeping has grown quickly in cities such as Paris and London. Rooftop hives give bees access to gardens, parks, and flowering trees that might be scarce in farming regions.\nSome ecologists are cautious, however. When too many hives share a small area, bees may compete for the same flowers, and their honey yields can fall. Researchers therefore suggest limiting the number of hives in each neighbourhood.\nOther studies suggest that city bees can be surprisingly healthy. Because cities use fewer pesticides on gardens, bees there sometimes face fewer chemical threats than bees in intensive farmland.\nBeekeepers also keep records of hive health. Their notes help researchers compare colonies across seasons and see whether a neighbourhood is becoming crowded.\nSeveral cities now publish maps of flowering plants so that beekeepers can place hives where forage is plentiful. Such planning is still uneven, and many new hives are installed without any check on how many colonies a district can support.',
            soal: [
              {
                t: 'Why do city rooftops suit beehives?',
                o: [
                  'They are free from all pollution',
                  'They give bees access to flowers in gardens and parks',
                  'They keep bees away from people',
                  'They are cheaper than farmland'
                ],
                a: 'They give bees access to flowers in gardens and parks',
                alasan: 'Paragraf A menyebut taman dan pohon berbunga di kota.'
              },
              {
                t: 'What concern do some ecologists have?',
                o: [
                  'Bees may sting too many people',
                  'Too many hives may compete for the same flowers',
                  'Honey can no longer be sold',
                  'Bees are leaving the cities'
                ],
                a: 'Too many hives may compete for the same flowers',
                alasan: 'Paragraf B: terlalu banyak sarang bisa berebut bunga yang sama.'
              },
              {
                t: 'What do researchers suggest?',
                o: [
                  'Building hives only on farms',
                  'Limiting the number of hives in each area',
                  'Banning all rooftop hives',
                  'Feeding bees with sugar'
                ],
                a: 'Limiting the number of hives in each area',
                alasan: 'Paragraf B: membatasi jumlah sarang di tiap wilayah.'
              },
              {
                t: 'According to paragraph C, why might city bees be healthy?',
                o: [
                  'Cities have more farmland',
                  'Cities use fewer pesticides on gardens',
                  'Bees in cities do not fly',
                  'City air is cleaner than rural air'
                ],
                a: 'Cities use fewer pesticides on gardens',
                alasan: 'Paragraf C: kota memakai lebih sedikit pestisida di taman.'
              },
              {
                t: 'What is the passage mainly about?',
                o: [
                  'The history of farming',
                  'The growth and possible effects of urban beekeeping',
                  'The cost of importing honey',
                  'The types of flowers in cities'
                ],
                a: 'The growth and possible effects of urban beekeeping',
                alasan: 'Seluruh teks membahas perkembangan dan dampak budidaya lebah di kota.'
              }
            ]
          }
        ],
        menyimak: [
          {
            judul: 'Conversation: Advisor Meeting',
            skrip:
              "Student: Hi, I'm here about my research proposal. I'm not sure whether my topic is too broad. Advisor: What's the topic right now? Student: Urban water use in three cities. Advisor: That's a good area, but three cities is a lot for one semester. Pick one city and compare two neighbourhoods. Student: That would make the data collection easier. Advisor: Exactly. And bring the proposal to the next meeting on Wednesday, not on Friday.",
            soal: [
              {
                t: 'What is the student concerned about?',
                o: [
                  'The topic may be too broad',
                  'The data is missing',
                  'The deadline has passed',
                  'The advisor is unavailable'
                ],
                a: 'The topic may be too broad',
                alasan: 'Mahasiswa khawatir topiknya terlalu luas.'
              },
              {
                t: 'What does the advisor suggest?',
                o: [
                  'Choosing one city and comparing two neighbourhoods',
                  'Studying five cities',
                  'Changing the research method',
                  'Dropping the topic'
                ],
                a: 'Choosing one city and comparing two neighbourhoods',
                alasan: 'Dosen menyarankan satu kota dan dua lingkungan.'
              },
              {
                t: 'When should the student bring the proposal?',
                o: ['On Friday', 'On Wednesday', 'Next semester', 'Today'],
                a: 'On Wednesday',
                alasan: 'Dosen meminta proposal dibawa pada Rabu, bukan Jumat.'
              }
            ]
          },
          {
            judul: 'Announcement: Shuttle Schedule',
            skrip:
              'Attention students. The campus shuttle will run on a new schedule starting Monday. It will leave the main gate every twenty minutes instead of thirty, and the last shuttle will depart at nine in the evening. The stop at the sports centre has been moved to the east entrance.',
            soal: [
              {
                t: 'How often will the shuttle leave now?',
                o: ['Every ten minutes', 'Every twenty minutes', 'Every thirty minutes', 'Every hour'],
                a: 'Every twenty minutes',
                alasan: 'Jadwal baru: setiap dua puluh menit.'
              },
              {
                t: 'What changed about the sports centre stop?',
                o: [
                  'It was closed',
                  'It moved to the east entrance',
                  'It moved to the main gate',
                  'It now has a longer ride'
                ],
                a: 'It moved to the east entrance',
                alasan: 'Halte pusat olahraga pindah ke pintu timur.'
              }
            ]
          },
          {
            judul: 'Lecture: Soil Erosion',
            skrip:
              "Today we'll discuss soil erosion. Erosion happens when wind or water removes the top layer of soil, which is the most fertile part. On steep slopes, rain can wash away soil in just a few storms. Farmers reduce erosion by planting cover crops, because roots hold the soil in place. Terraces, which are flat steps cut into hills, also slow the flow of water.",
            soal: [
              {
                t: 'What is the topic of the lecture?',
                o: ['Soil erosion', 'Water pollution', 'Urban farming', 'Climate history'],
                a: 'Soil erosion',
                alasan: 'Kuliah membahas erosi tanah.'
              },
              {
                t: 'Why is the top layer of soil important?',
                o: [
                  'It is the most fertile part',
                  'It is the heaviest part',
                  'It contains no water',
                  'Farmers remove it'
                ],
                a: 'It is the most fertile part',
                alasan: 'Lapisan atas adalah bagian paling subur.'
              },
              {
                t: 'How do cover crops help?',
                o: [
                  'Their roots hold the soil in place',
                  'They add salt to the soil',
                  'They stop rain completely',
                  'They attract insects'
                ],
                a: 'Their roots hold the soil in place',
                alasan: 'Akar tanaman penutup menahan tanah.'
              },
              {
                t: 'What are terraces?',
                o: [
                  'Deep holes dug in the ground',
                  'Flat steps cut into hills',
                  'Tall walls built by rivers',
                  'Cover crops planted in rows'
                ],
                a: 'Flat steps cut into hills',
                alasan: 'Teras adalah anak tangga datar di lereng.'
              },
              {
                t: 'Why are steep slopes vulnerable?',
                o: [
                  'Rain can wash away soil quickly',
                  'They have no plants at all',
                  'They receive no sunlight',
                  'They are too cold for farming'
                ],
                a: 'Rain can wash away soil quickly',
                alasan: 'Di lereng curam, hujan cepat mengikis tanah.'
              }
            ]
          }
        ],
        tulis: [
          {
            prompt:
              'Write an Email (gaya TOEFL): You registered for a weekend writing workshop at the university, but a work schedule prevents you from attending. Write an email to the workshop coordinator. Explain why you cannot attend, ask whether you can move to the next session, and ask how to request a refund. Write about 100 words.',
            cekList: [
              'Ada sapaan dan penutup yang sesuai',
              'Alasan dijelaskan singkat',
              'Dua permintaan diajukan: pindah sesi dan refund',
              'Nada tetap sopan dan formal'
            ]
          },
          {
            prompt:
              'Write for an Academic Discussion (gaya TOEFL): Professor: "Should universities require every student to take a course in public speaking?" Student A: "Yes, because presenting ideas is useful in every job." Student B: "No, because that time is better spent on the major." Write your post. State your opinion, support it with a reason or example, and respond to at least one student. Write about 100 words.',
            cekList: [
              'Pendapat sendiri dinyatakan dengan jelas',
              'Menanggapi setidaknya satu mahasiswa lain',
              'Alasan atau contoh konkret diberikan',
              'Kalimat tersambung dengan kata penghubung'
            ]
          }
        ],
        bicara: [
          {
            prompt:
              'Take an Interview (gaya TOEFL): Interviewer: "Describe a class you remember well. What made it effective?" Answer for about 30 seconds.',
            cekList: [
              'Pertanyaan dijawab langsung',
              'Satu contoh atau alasan diberikan',
              'Berbicara lancar, tanpa jeda panjang'
            ]
          },
          {
            prompt:
              'Take an Interview (gaya TOEFL): Interviewer: "Do you prefer to study alone or with a group? Why?" Answer for about 45 seconds.',
            cekList: [
              'Kedua bagian pertanyaan dijawab',
              'Alasan jelas',
              'Pelafalan cukup jelas untuk dipahami'
            ]
          }
        ]
      }
    }
  },
  de: {
    brand: [
      ['goethe', 'Goethe-Zertifikat'],
      ['testdaf', 'TestDaF']
    ],
    // Durasi standar: Lesen dan Hören. Goethe-Zertifikat B2 dan TestDaF berbeda di bagian menulis dan berbicara.
    durasi: { 2: 40 },
    per: {
      testdaf: {
        petunjukBaca:
          '<p><small>Petunjuk: bagian 1 mencocokkan teks dengan kebutuhan, pilih huruf A, B, atau C. Bagian 2 menilai pernyataan: Richtig (sesuai teks), Falsch (bertentangan dengan teks), atau Text gibt keine Auskunft (teks tidak membahasnya). Bagian 3 memilih satu jawaban.</small></p>',
        petunjukSimak:
          '<p><small>Petunjuk: tulis kata yang hilang sesuai rekaman. Gunakan kata dari rekaman.</small></p>',
        kriteria: {
          tulis: 'Kriteria latihan Fluenta: Textaufbau, Kohärenz, sprachliche Richtigkeit, dan Umfang.',
          bicara: 'Kriteria latihan Fluenta: Aufgabenerfüllung, Flüssigkeit, Wortschatz, dan Aussprache.'
        },
        deskripsiTulis: [
          '0 - Tidak relevan dengan topik.',
          '1 - Hampir tanpa struktur, data tidak dipakai, kesalahan sangat banyak.',
          '2 - Topik dibahas sebagian, data hanya disinggung.',
          '3 - Data dipakai dengan benar, alasan dan akibat jelas, struktur terlihat.',
          '4 - Tepat dan terstruktur, semua pertanyaan dijawab dengan alasan, bahasa sangat akurat.'
        ],
        deskripsiBicara: [
          '0 - Tidak menjawab.',
          '1 - Hanya satu kalimat, tidak memenuhi tugas.',
          '2 - Tugas dipenuhi sebagian, banyak jeda.',
          '3 - Tugas dipenuhi, kalimat cukup lancar dan jelas.',
          '4 - Tugas dipenuhi lengkap dengan bahasa lancar dan akurat.'
        ],
        membaca: [
          {
            judul: 'Hinweise aus dem Hochschulalltag',
            teks: 'Schreibwerkstatt für Studierende im ersten Semester. Die Kurse finden jeden Dienstag von 16 bis 18 Uhr im Raum 214 statt. Die Teilnahme ist kostenlos, eine Anmeldung ist nicht nötig.\nSprechstunde der Studienberatung. Bitte vereinbaren Sie einen Termin online. Die Beratung dauert etwa 30 Minuten und ist vor allem für Fragen zur Studienplanung gedacht.\nExkursion ins Stadtarchiv. Am Freitag um 10 Uhr besuchen wir das Archiv und lernen, wie man historische Quellen findet. Die Gruppe ist auf 15 Personen begrenzt, Anmeldung bis Mittwoch erforderlich.',
            soal: [
              {
                t: 'Sie möchten Ihr Studium besser planen. Welcher Text passt?',
                tipe: 'cocok',
                o: ['A', 'B', 'C'],
                a: 'B',
                alasan: 'Text B bietet eine Studienberatung zur Studienplanung an.'
              },
              {
                t: 'Sie suchen einen kostenlosen Kurs ohne Anmeldung. Welcher Text passt?',
                tipe: 'cocok',
                o: ['A', 'B', 'C'],
                a: 'A',
                alasan: 'Text A: kostenlos, keine Anmeldung nötig.'
              },
              {
                t: 'Sie interessieren sich für alte Dokumente und möchten an einer Gruppe teilnehmen. Welcher Text passt?',
                tipe: 'cocok',
                o: ['A', 'B', 'C'],
                a: 'C',
                alasan: 'Text C: Besuch im Stadtarchiv, wie man historische Quellen findet.'
              }
            ]
          },
          {
            judul: 'Mehrsprachige Hochschulen',
            teks: 'Immer mehr Universitäten bieten Studiengänge in englischer Sprache an. Befürworter betonen, dass so internationale Studierende leichter zugelassen werden und dass Absolventinnen und Absolventen später auch im Ausland arbeiten können. Kritiker befürchten dagegen, dass die Landessprache als Wissenschaftssprache an Bedeutung verliert.\nEine Studie an drei Hochschulen zeigte, dass Studierende in englischsprachigen Kursen seltener Fragen im Unterricht stellen. Die Autorinnen vermuten, dass dies an der Sprachbarriere liegt und nicht an mangelndem Interesse. Sie empfehlen daher, zusätzliche Sprachhilfen anzubieten.',
            soal: [
              {
                t: 'Immer mehr Universitäten bieten Studiengänge auf Englisch an.',
                tipe: 'tfng',
                a: 'T',
                alasan: 'Teks: immer mehr Universitäten bieten Studiengänge auf Englisch.'
              },
              {
                t: 'Alle Kritiker finden die Entwicklung positiv.',
                tipe: 'tfng',
                a: 'F',
                alasan: 'Teks: Kritiker befürchten einen Bedeutungsverlust.'
              },
              {
                t: 'Die Studie zeigte, dass die Studierenden kein Interesse am Fach haben.',
                tipe: 'tfng',
                a: 'F',
                alasan: 'Teks: Autorinnen vermuten Sprachbarriere, bukan kurangnya minat.'
              },
              {
                t: 'Die Studierenden waren überwiegend international.',
                tipe: 'tfng',
                a: 'NG',
                alasan: 'Teks tidak menyebut asal kebangsaan peserta.'
              }
            ]
          },
          {
            judul: 'Stadtverkehr',
            teks: 'Die Stadtverwaltung will die Innenstadt bis 2030 weitgehend autofrei machen. Geplant sind breitere Radwege, mehr Buslinien und eine Gebühr für Fahrten in die Innenstadt zu Stoßzeiten.\nHändlerinnen und Händler befürchten Umsatzeinbußen, weil Kundinnen und Kunden dann seltener mit dem Auto kommen. Eine Umfrage unter Anwohnern ergab dagegen eine breite Zustimmung, vor allem wegen der besseren Luft.',
            soal: [
              {
                t: 'Bis wann soll die Innenstadt weitgehend autofrei sein?',
                o: ['Bis 2020', 'Bis 2030', 'Bis 2040', 'Bis 2050'],
                a: 'Bis 2030',
                alasan: 'Teks: bis 2030.'
              },
              {
                t: 'Was ist nicht Teil des Plans?',
                o: ['Breitere Radwege', 'Mehr Buslinien', 'Eine Gebühr zu Stoßzeiten', 'Ein neuer Flughafen'],
                a: 'Ein neuer Flughafen',
                alasan: 'Flughafen tidak disebut dalam rencana.'
              },
              {
                t: 'Warum befürchten Händler Verluste?',
                o: [
                  'Weil Waren teurer werden',
                  'Weil Kundinnen und Kunden seltener mit dem Auto kommen',
                  'Weil die Stadt Geschäfte schließt',
                  'Weil Busse streiken'
                ],
                a: 'Weil Kundinnen und Kunden seltener mit dem Auto kommen',
                alasan: 'Teks: Händler takut kehilangan pelanggan yang tidak naik mobil.'
              },
              {
                t: 'Wie reagieren die Anwohner laut Umfrage?',
                o: [
                  'Sie lehnen den Plan ab',
                  'Sie stimmen überwiegend zu',
                  'Sie haben keine Meinung',
                  'Sie wollen nur Fahrräder'
                ],
                a: 'Sie stimmen überwiegend zu',
                alasan: 'Teks: breite Zustimmung.'
              },
              {
                t: 'Was ist der Hauptgrund für die Zustimmung?',
                o: ['Niedrigere Mieten', 'Bessere Luft', 'Kürzere Wege zum Flughafen', 'Mehr Parkplätze'],
                a: 'Bessere Luft',
                alasan: 'Teks: vor allem wegen der besseren Luft.'
              }
            ]
          }
        ],
        menyimak: [
          {
            judul: 'Gespräch: Anmeldung zum Seminar',
            skrip:
              'Anna: Hallo Jonas, hast du schon die Anmeldung für das Seminar Statistik gemacht? Jonas: Noch nicht, die Frist endet am Montag. Anna: Du musst dafür das Formular im Portal ausfüllen und deine Matrikelnummer eingeben. Jonas: Und brauche ich eine Unterschrift vom Professor? Anna: Nein, nur für Seminare mit Voraussetzungen. Statistik hat keine, also reicht das Formular. Jonas: Gut, dann mache ich das gleich heute Nachmittag.',
            soal: [
              {
                t: 'Die Anmeldefrist endet am ____.',
                tipe: 'isi',
                a: 'Montag',
                terima: ['montag'],
                alasan: 'Jonas: die Frist endet am Montag.'
              },
              {
                t: 'Die Anmeldung erfolgt über das ____.',
                tipe: 'isi',
                a: 'Portal',
                terima: ['portal'],
                alasan: 'Anna: das Formular im Portal ausfüllen.'
              },
              {
                t: 'Man braucht die ____ des Studierenden.',
                tipe: 'isi',
                a: 'Matrikelnummer',
                terima: ['matrikelnummer'],
                alasan: 'Anna: Matrikelnummer eingeben.'
              },
              {
                t: 'Für Statistik ist keine Unterschrift nötig, weil es keine ____ gibt.',
                tipe: 'isi',
                a: 'Voraussetzungen',
                terima: ['voraussetzung', 'voraussetzungen'],
                alasan: 'Anna: Unterschrift nur bei Seminaren mit Voraussetzungen.'
              }
            ]
          },
          {
            judul: 'Vortrag: Lernen mit Podcasts',
            skrip:
              'Guten Tag, meine Damen und Herren. In meinem Vortrag geht es um Podcasts als Lernmittel. Eine Befragung mit 400 Studierenden zeigte, dass zwei Drittel Podcasts mindestens einmal pro Woche hören, meist unterwegs. Besonders beliebt sind kurze Folgen von höchstens zwanzig Minuten. Allerdings lernen viele Studierende nur oberflächlich, wenn sie nebenbei hören. Deshalb empfehle ich, Podcasts mit Notizen zu verbinden.',
            soal: [
              {
                t: 'An der Befragung nahmen ____ Studierende teil.',
                tipe: 'isi',
                a: '400',
                terima: ['vierhundert'],
                alasan: 'Vortragender: Befragung mit 400 Studierenden.'
              },
              {
                t: 'Zwei Drittel der Befragten hören Podcasts mindestens ____ pro Woche.',
                tipe: 'isi',
                a: 'einmal',
                terima: ['1 mal'],
                alasan: 'Vortragender: mindestens einmal pro Woche.'
              },
              {
                t: 'Der Vortragende empfiehlt, beim Hören ____ zu machen.',
                tipe: 'isi',
                a: 'Notizen',
                terima: ['notizen'],
                alasan: 'Vortragender: Podcasts mit Notizen verbinden.'
              }
            ]
          }
        ],
        bicara: [
          {
            prompt:
              'Mündlicher Ausdruck, computergestützt (TestDaF-Stil), Aufgabe 1 von 7: Sie rufen das Wohnheimbüro einer Hochschule an. Fragen Sie nach den Öffnungszeiten, nach den Unterlagen für einen Zimmerantrag und nach einem Termin für eine Besichtigung.',
            cekList: ['Alle drei Fragen gestellt', 'Höflich und klar formuliert', 'Flüssig gesprochen']
          },
          {
            prompt:
              'Mündlicher Ausdruck (TestDaF-Stil), Aufgabe 2 von 7: Beschreiben Sie die Entwicklung der Teilnehmerzahl in Sprachkursen einer Hochschule (fiktive Daten): 2021 waren es 300, 2022 420, 2023 380 und 2024 450 Personen. Nennen Sie einen möglichen Grund für den Rückgang im Jahr 2023.',
            cekList: [
              'Entwicklung korrekt beschrieben',
              'Mindestens ein Grund genannt',
              'Zahlen richtig wiedergegeben'
            ]
          },
          {
            prompt:
              'Mündlicher Ausdruck (TestDaF-Stil), Aufgabe 3 von 7: Sollten Hochschulen eine Anwesenheitspflicht in Vorlesungen einführen? Nennen Sie Ihre Meinung, zwei Begründungen und ein Beispiel.',
            cekList: ['Meinung klar genannt', 'Zwei Begründungen gegeben', 'Ein Beispiel genannt']
          },
          {
            prompt:
              'Mündlicher Ausdruck (TestDaF-Stil), Aufgabe 4 von 7: Ein Freund möchte im Ausland studieren, weiß aber nicht, ob er ein Sprachzertifikat braucht. Geben Sie ihm drei Ratschläge.',
            cekList: ['Drei Ratschläge genannt', 'Ratschläge begründet', 'Höflicher Ton']
          },
          {
            prompt:
              'Mündlicher Ausdruck (TestDaF-Stil), Aufgabe 5 von 7: Sie stellen einem Kommilitonen einen Vorschlag für eine nachhaltigere Mensa vor. Was schlagen Sie vor, und warum?',
            cekList: [
              'Vorschlag klar formuliert',
              'Vorteil und Nachteil genannt',
              'Struktur mit Anfang und Schluss'
            ]
          },
          {
            prompt:
              'Mündlicher Ausdruck (TestDaF-Stil), Aufgabe 6 von 7: Ihr Mitbewohner macht nach 22 Uhr zu viel Lärm. Beschweren Sie sich höflich und schlagen Sie eine Lösung vor.',
            cekList: [
              'Problem höflich angesprochen',
              'Konkrete Lösung vorgeschlagen',
              'Reaktion des Gegenübers bedacht'
            ]
          },
          {
            prompt:
              'Mündlicher Ausdruck (TestDaF-Stil), Aufgabe 7 von 7: Beschreiben Sie die Entwicklung der Wohnkosten (fiktive Daten): 2020 kostete ein Zimmer 600 Euro im Monat, 2023 750 Euro und 2025 820 Euro. Welche Gründe gibt es dafür?',
            cekList: ['Entwicklung und Zahlen genannt', 'Mindestens zwei Gründe', 'Klare Aussprache']
          }
        ]
      },
      goethe: {
        durasi: { 1: 65, 2: 40, 4: 75, 5: 15 },
        petunjukBaca: '<p><small>Petunjuk: pilih jawaban yang sesuai dengan teks.</small></p>',
        petunjukSimak:
          '<p><small>Petunjuk: dengarkan rekaman sebelum menjawab, lalu pilih jawaban yang paling sesuai.</small></p>',
        kriteria: {
          tulis: 'Kriteria latihan Fluenta: pemenuhan tugas, struktur, kosakata, dan register formal.',
          bicara: 'Kriteria latihan Fluenta: isi kurzvortrag, diskusi, kelancaran, dan pelafalan.'
        },
        deskripsiTulis: [
          '0 - Tugas tidak dijawab.',
          '1 - Hanya sebagian kecil tugas, struktur hampir tidak ada, kesalahan sangat sering.',
          '2 - Pendapat atau pesan ada, tetapi argumen dan struktur belum rapi.',
          '3 - Tugas dijawab lengkap, struktur jelas, kesalahan tidak menghalangi pemahaman.',
          '4 - Tugas dijawab lengkap dan sesuai register, argumen berkembang, tata bahasa akurat.'
        ],
        deskripsiBicara: [
          '0 - Tidak berbicara.',
          '1 - Vortrag sangat pendek, diskusi tidak terjadi.',
          '2 - Vortrag ada, diskusi sebagian, banyak jeda.',
          '3 - Vortrag jelas dengan pendapat dan alasan, diskusi menanggapi lawan bicara.',
          '4 - Vortrag terstruktur, diskusi aktif dan spontan, bahasa akurat.'
        ],
        tulis: [
          {
            prompt:
              'Forumbeitrag (Goethe-Zertifikat B2, Stil): In einem Forum wird diskutiert: Sollten Schulen die Handynutzung im Unterricht verbieten? Äußern und begründen Sie Ihre Meinung. Nennen Sie mindestens zwei Argumente und gehen Sie auf ein Gegenargument ein. Schreiben Sie mindestens 150 Wörter.',
            cekList: [
              'Meinung am Anfang klar formuliert',
              'Mindestens zwei begründete Argumente',
              'Auf ein Gegenargument eingegangen',
              'Passende Konnektoren (deshalb, trotzdem, außerdem)'
            ]
          },
          {
            prompt:
              'Formelle Nachricht (Goethe-Zertifikat B2, Stil): Sie haben sich auf eine Stelle beworben und können den Vorstellungstermin am Donnerstag nicht wahrnehmen. Schreiben Sie eine formelle E-Mail an die Personalabteilung. Nennen Sie den Grund, schlagen Sie zwei andere Termine vor und bitten Sie um Bestätigung. Schreiben Sie mindestens 100 Wörter.',
            cekList: [
              'Anrede und Grußformel formell (Sehr geehrte..., Mit freundlichen Grüßen)',
              'Grund knapp genannt',
              'Zwei Terminvorschläge',
              'Bitte um Bestätigung'
            ]
          }
        ],
        bicara: [
          {
            prompt:
              'Paarprüfung, Kurzvortrag und Diskussion (Goethe-Zertifikat B2, Stil): Thema: Sollten Städte mehr Radwege bauen? Halten Sie zuerst einen kurzen Vortrag von etwa zwei Minuten mit Ihrer Meinung und Begründungen. Danach diskutieren Sie mit einer Partnerin oder einem Partner: Stellen Sie eine Frage und reagieren Sie auf ein Gegenargument.',
            cekList: [
              'Kurzvortrag mit Meinung und Begründung',
              'Auf das Gegenargument eingegangen',
              'Eigene Frage in der Diskussion gestellt',
              'Flüssig gesprochen, ohne lange Pausen'
            ]
          }
        ]
      }
    },
    membaca: {
      judul: 'Mehrsprachigkeit am Arbeitsplatz',
      teks: 'Immer mehr Unternehmen stellen Mitarbeitende aus verschiedenen Ländern ein, und viele Teams arbeiten heute in mehr als einer Sprache. Das bringt Vorteile: Mehrsprachige Teams verstehen Kundinnen und Kunden aus unterschiedlichen Märkten oft besser und finden kreativere Lösungen, weil Menschen mit verschiedenen Hintergründen ein Problem unterschiedlich betrachten.\nGleichzeitig entstehen neue Herausforderungen. Wenn nicht alle die Firmensprache gleich gut beherrschen, kann es bei wichtigen Besprechungen zu Missverständnissen kommen. Deshalb bieten manche Firmen ihren Angestellten Sprachkurse an, und manche benennen klar, welche Sprache in E-Mails und Protokollen verwendet werden soll. Expertinnen empfehlen außerdem, wichtige Informationen immer schriftlich zusammenzufassen, damit niemand etwas falsch versteht, nur weil er oder sie in einer Fremdsprache zugehört hat.',
      soal: [
        {
          t: 'Warum stellen viele Unternehmen Mitarbeitende aus verschiedenen Ländern ein?',
          o: [
            'Weil Teams heute oft in mehr als einer Sprache arbeiten',
            'Weil es in jedem Land zu wenig Arbeitskräfte gibt',
            'Weil ausländische Angestellte billiger sind',
            'Weil Kunden das gesetzlich verlangen'
          ],
          a: 'Weil Teams heute oft in mehr als einer Sprache arbeiten',
          alasan: 'Der erste Satz beschreibt genau diese Entwicklung.'
        },
        {
          t: 'Welchen Vorteil nennt der Text für mehrsprachige Teams?',
          o: [
            'Sie finden oft kreativere Lösungen',
            'Sie brauchen keine Sprachkurse',
            'Sie schreiben weniger E-Mails',
            'Sie haben weniger Besprechungen'
          ],
          a: 'Sie finden oft kreativere Lösungen',
          alasan: 'Der Text nennt kreativere Lösungen durch unterschiedliche Blickwinkel.'
        },
        {
          t: 'Was kann passieren, wenn nicht alle die Firmensprache gut beherrschen?',
          o: [
            'Missverständnisse bei wichtigen Besprechungen',
            'Die Firma muss schließen',
            'Alle Mitarbeitenden kündigen',
            'Die Kunden wechseln sofort den Anbieter'
          ],
          a: 'Missverständnisse bei wichtigen Besprechungen',
          alasan: 'Genau das wird im zweiten Absatz als Herausforderung genannt.'
        },
        {
          t: 'Was bieten manche Firmen ihren Angestellten an?',
          o: ['Sprachkurse', 'Zusätzlichen Urlaub', 'Ein zweites Gehalt', 'Homeoffice an jedem Tag'],
          a: 'Sprachkurse',
          alasan: 'Der Text erwähnt Sprachkurse als eine Maßnahme der Firmen.'
        },
        {
          t: 'Was empfehlen Expertinnen laut Text?',
          o: [
            'Wichtige Informationen schriftlich zusammenzufassen',
            'Nur in der Muttersprache zu sprechen',
            'Besprechungen ganz abzuschaffen',
            'Nur mit Dolmetschern zu arbeiten'
          ],
          a: 'Wichtige Informationen schriftlich zusammenzufassen',
          alasan: 'Der letzte Satz nennt genau diese Empfehlung.'
        }
      ]
    },
    menyimak: {
      judul: 'Ansage am Bahnhof',
      skrip:
        'Meine Damen und Herren, eine Durchsage für Reisende nach Hamburg. Der Regionalexpress nach Hamburg fährt heute nicht wie gewohnt von Gleis drei, sondern von Gleis sieben ab, da auf Gleis drei Bauarbeiten stattfinden. Die Abfahrt verschiebt sich außerdem um zehn Minuten auf 14 Uhr 40. Bitte beachten Sie, dass der Zug heute nur die ersten vier Wagen hat, da zwei Wagen wegen einer technischen Störung in der Werkstatt bleiben. Fahrgäste mit einer Fahrradreservierung werden gebeten, sich an das Zugpersonal zu wenden. Wir entschuldigen uns für die Unannehmlichkeiten.',
      soal: [
        {
          t: 'Von welchem Gleis fährt der Zug heute ab?',
          o: ['Gleis sieben', 'Gleis drei', 'Gleis eins', 'Gleis vier'],
          a: 'Gleis sieben',
          alasan: 'Wegen Bauarbeiten fährt der Zug von Gleis sieben statt Gleis drei.'
        },
        {
          t: 'Um wie viel Uhr fährt der Zug jetzt ab?',
          o: ['14 Uhr 40', '14 Uhr 30', '15 Uhr', '13 Uhr 40'],
          a: '14 Uhr 40',
          alasan: 'Die Abfahrt verschiebt sich um zehn Minuten auf 14 Uhr 40.'
        },
        {
          t: 'Warum hat der Zug heute nur vier Wagen?',
          o: [
            'Zwei Wagen haben eine technische Störung',
            'Es gibt zu wenig Reisende',
            'Die anderen Wagen fahren nach Berlin',
            'Es ist ein Feiertag'
          ],
          a: 'Zwei Wagen haben eine technische Störung',
          alasan: 'Zwei Wagen bleiben wegen einer technischen Störung in der Werkstatt.'
        },
        {
          t: 'An wen sollen sich Fahrgäste mit Fahrradreservierung wenden?',
          o: [
            'An das Zugpersonal',
            'An den Bahnhofsvorsteher',
            'An die Polizei',
            'An den Fahrkartenschalter'
          ],
          a: 'An das Zugpersonal',
          alasan: 'Sie werden gebeten, sich an das Zugpersonal zu wenden.'
        },
        {
          t: 'Warum fährt der Zug heute nicht von Gleis drei?',
          o: ['Wegen Bauarbeiten', 'Wegen eines Streiks', 'Wegen eines anderen Zuges', 'Wegen des Wetters'],
          a: 'Wegen Bauarbeiten',
          alasan: 'Auf Gleis drei finden Bauarbeiten statt.'
        }
      ]
    },
    tata: {
      soal: [
        {
          t: 'Ich helfe ___ Nachbarn beim Umzug.',
          o: ['meinem', 'meinen', 'mein', 'meines'],
          a: 'meinem',
          alasan: '"helfen" verlangt den Dativ: "meinem Nachbarn".'
        },
        {
          t: '___ du Zeit hast, können wir morgen telefonieren.',
          o: ['Wenn', 'Als', 'Ob', 'Weil'],
          a: 'Wenn',
          alasan: 'Für eine wiederholbare Bedingung in der Gegenwart benutzt man "wenn".'
        },
        {
          t: 'Gestern ___ wir den ganzen Tag im Garten gearbeitet.',
          o: ['haben', 'sind', 'hatten', 'werden'],
          a: 'haben',
          alasan: 'Perfekt mit "arbeiten" bildet man mit "haben".'
        },
        {
          t: 'Das Buch liegt ___ dem Tisch.',
          o: ['auf', 'an', 'in', 'zu'],
          a: 'auf',
          alasan:
            'Position auf einer Oberfläche: "auf dem Tisch" (Dativ, Wechselpräposition, keine Richtung).'
        },
        {
          t: 'Wenn ich mehr Zeit ___, würde ich öfter kochen.',
          o: ['hätte', 'habe', 'hatte', 'haben'],
          a: 'hätte',
          alasan: 'Konjunktiv II der Gegenwart für irreale Bedingungen.'
        },
        {
          t: 'Die E-Mail, ___ ich gestern geschickt habe, war wichtig.',
          o: ['die', 'der', 'das', 'denen'],
          a: 'die',
          alasan: 'Relativpronomen für feminines Akkusativobjekt "die E-Mail".'
        },
        {
          t: 'Er interessiert sich sehr ___ Geschichte.',
          o: ['für', 'an', 'mit', 'über'],
          a: 'für',
          alasan: '"sich interessieren für" ist die feste Präposition.'
        },
        {
          t: 'Das Projekt muss bis Freitag ___ werden.',
          o: ['abgeschlossen', 'abschließen', 'abzuschließen', 'abschließt'],
          a: 'abgeschlossen',
          alasan: 'Passiv mit Modalverb: Partizip II nach "müssen ... werden".'
        }
      ]
    },
    tulis: {
      prompt:
        'Schriftlicher Ausdruck (TestDaF-Stil, 60 Minuten). Thema: Immer mehr Menschen fahren mit dem Fahrrad zur Arbeit. Beispieldaten (fiktiv): In einer Stadt stieg der Anteil der Radfahrenden von 12 Prozent (2015) auf 18 Prozent (2020) und 24 Prozent (2025). Leitfragen: Welche Gründe gibt es für diese Entwicklung? Welche Folgen hat sie für Verkehr und Umwelt? Welche Maßnahmen würden Sie vorschlagen? Schreiben Sie einen zusammenhängenden, strukturierten Text von mindestens 200 Wörtern.',
      cekList: [
        'Entwicklung anhand der Daten richtig beschrieben',
        'Gründe, Folgen und Maßnahmen behandelt',
        'Struktur mit Einleitung, Hauptteil und Schluss',
        'Konnektoren und Satzbau abwechslungsreich'
      ]
    },
    // Mündlicher Ausdruck TestDaF terdiri dari tujuh tugas. Di sini ditampilkan tiga contoh.
    bicara: [
      {
        prompt:
          'Mündlicher Ausdruck, computergestützt (TestDaF-Stil), Beispiel 1 von 3: Sie rufen das Wohnheimbüro einer Hochschule an. Fragen Sie nach den Öffnungszeiten, nach den Unterlagen für einen Zimmerantrag und nach einem Termin für eine Besichtigung.',
        cekList: ['Alle drei Fragen gestellt', 'Höflich und klar formuliert', 'Flüssig gesprochen']
      },
      {
        prompt:
          'Mündlicher Ausdruck, computergestützt (TestDaF-Stil), Beispiel 2 von 3: Beschreiben Sie die Entwicklung der Teilnehmerzahl in Sprachkursen einer Hochschule (fiktive Daten): 2021 waren es 300, 2022 420, 2023 380 und 2024 450 Personen. Nennen Sie einen möglichen Grund für den Rückgang im Jahr 2023.',
        cekList: [
          'Entwicklung korrekt beschrieben',
          'Mindestens ein Grund genannt',
          'Zahlen richtig wiedergegeben'
        ]
      },
      {
        prompt:
          'Mündlicher Ausdruck, computergestützt (TestDaF-Stil), Beispiel 3 von 3: Sollten Hochschulen eine Anwesenheitspflicht in Vorlesungen einführen? Nennen Sie Ihre Meinung, zwei Begründungen und ein Beispiel.',
        cekList: ['Meinung klar genannt', 'Zwei Begründungen gegeben', 'Ein Beispiel genannt']
      }
    ]
  },
  ar: {
    brand: [['alpt', 'Tes Kemahiran Bahasa Arab (gaya ALPT)']],
    // ALPT disebut adaptif, dan durasi per bagian tidak tersedia dari sumber yang bisa dipastikan.
    per: {
      alpt: {
        catatan:
          'ALPT disebut adaptif dan durasi per bagian tidak tersedia dari sumber yang bisa dipastikan, jadi waktu memakai ketentuan umum Fluenta.'
      }
    },
    petunjukBaca: '<p><small>Petunjuk: pilih jawaban yang sesuai dengan teks.</small></p>',
    petunjukSimak:
      '<p><small>Petunjuk: dengarkan rekaman sebelum menjawab, lalu pilih jawaban yang paling sesuai.</small></p>',
    kriteria: {
      tulis: 'Kriteria latihan Fluenta: kelengkapan isi, ketepatan i’rab, dan kohesi.',
      bicara:
        'Kriteria latihan Fluenta: kelancaran, kelengkapan jawaban, dan ketepatan i’rab serta pelafalan.'
    },
    deskripsiTulis: [
      '0 - Tidak menjawab tugas atau hanya beberapa kata.',
      '1 - Ide sangat terbatas, organisasi sulit diikuti, banyak kesalahan.',
      '2 - Tugas dijawab sebagian, pengembangan ide kurang, kesalahan cukup sering.',
      '3 - Tugas dijawab dengan baik, paragraf tersusun, kesalahan jarang mengganggu makna.',
      '4 - Tugas dijawab lengkap, ide berkembang dengan contoh, bahasa akurat dan variatif.'
    ],
    deskripsiBicara: [
      '0 - Tidak menjawab.',
      '1 - Banyak jeda, jawaban sangat pendek.',
      '2 - Cukup lancar meski sering berhenti, sebagian pertanyaan dijawab.',
      '3 - Lancar, kosakata cukup beragam, hampir semua bagian dijawab dengan alasan.',
      '4 - Lancar dan koheren, kosakata luas, tata bahasa dan pelafalan jelas.'
    ],
    membaca: {
      judul: 'أَهَمِّيَّةُ القِرَاءَةِ',
      teks: 'تُعَدُّ القِرَاءَةُ مِنْ أَهَمِّ الوَسَائِلِ لِاكْتِسَابِ العِلْمِ وَتَوْسِيعِ المَعْرِفَةِ. فَمَنْ يَقْرَأُ كَثِيرًا يَكْتَسِبُ مُفْرَدَاتٍ جَدِيدَةً، وَيَتَعَلَّمُ كَيْفَ يُفَكِّرُ بِطَرِيقَةٍ أَفْضَلَ. وَقَدْ أَثْبَتَتِ الدِّرَاسَاتُ أَنَّ الطُّلَّابَ الَّذِينَ يَقْرَأُونَ يَوْمِيًّا يَحْصُلُونَ عَلَى نَتَائِجَ أَفْضَلَ فِي المَدْرَسَةِ.\nوَمَعَ ذٰلِكَ، أَصْبَحَ كَثِيرٌ مِنَ النَّاسِ يُفَضِّلُونَ مُشَاهَدَةَ الفِيدِيُوهَاتِ القَصِيرَةِ عَلَى قِرَاءَةِ الكُتُبِ، لِأَنَّهَا أَسْرَعُ وَأَسْهَلُ. وَلِهٰذَا تَنْصَحُ المَدَارِسُ الأَهْلَ بِأَنْ يُخَصِّصُوا وَقْتًا كُلَّ يَوْمٍ لِلْقِرَاءَةِ مَعَ أَبْنَائِهِمْ، وَلَوْ كَانَ عَشْرَ دَقَائِقَ فَقَطْ.',
      soal: [
        {
          t: 'Mengapa membaca penting menurut teks?',
          o: [
            'Karena membantu memperoleh ilmu dan kosakata baru',
            'Karena lebih murah daripada menonton video',
            'Karena diwajibkan oleh sekolah setiap hari',
            'Karena lebih cepat daripada menonton video'
          ],
          a: 'Karena membantu memperoleh ilmu dan kosakata baru',
          alasan: 'Kalimat pertama menyebut membaca sebagai sarana memperoleh ilmu dan kosakata baru.'
        },
        {
          t: 'Apa yang dibuktikan oleh penelitian menurut teks?',
          o: [
            'Siswa yang membaca setiap hari mendapat hasil lebih baik di sekolah',
            'Siswa yang menonton video lebih pintar',
            'Membaca membuat siswa lebih lelah',
            'Membaca tidak berpengaruh pada nilai sekolah'
          ],
          a: 'Siswa yang membaca setiap hari mendapat hasil lebih baik di sekolah',
          alasan: 'Teks menyebut penelitian tentang siswa yang membaca harian mendapat hasil lebih baik.'
        },
        {
          t: 'Mengapa banyak orang lebih memilih video pendek daripada buku?',
          o: [
            'Karena lebih cepat dan lebih mudah',
            'Karena lebih murah',
            'Karena sekolah menganjurkannya',
            'Karena buku sudah tidak tersedia'
          ],
          a: 'Karena lebih cepat dan lebih mudah',
          alasan: 'Teks menyebut video pendek dianggap lebih cepat dan lebih mudah.'
        },
        {
          t: 'Apa saran sekolah kepada orang tua?',
          o: [
            'Menyediakan waktu membaca bersama anak setiap hari',
            'Melarang anak menonton video sama sekali',
            'Membelikan anak buku setiap minggu',
            'Mengganti pelajaran dengan video'
          ],
          a: 'Menyediakan waktu membaca bersama anak setiap hari',
          alasan: 'Sekolah menyarankan menyisihkan waktu setiap hari untuk membaca bersama anak.'
        },
        {
          t: 'Berapa lama waktu membaca minimal yang disebutkan dalam teks?',
          o: ['Sepuluh menit', 'Satu jam', 'Setengah hari', 'Lima menit'],
          a: 'Sepuluh menit',
          alasan: 'Teks menyebut "walaupun hanya sepuluh menit" (وَلَوْ كَانَ عَشْرَ دَقَائِقَ فَقَطْ).'
        }
      ]
    },
    menyimak: {
      judul: 'إِعْلَانٌ فِي الجَامِعَةِ',
      skrip:
        'أَيُّهَا الطُّلَّابُ، نُذَكِّرُكُمْ بِأَنَّ المَكْتَبَةَ سَتُغْلَقُ أَبْوَابَهَا مُبَكِّرًا اليَوْمَ، عِنْدَ السَّاعَةِ الخَامِسَةِ مَسَاءً، بِسَبَبِ صِيَانَةِ الكَهْرَبَاءِ. وَيُمْكِنُكُمُ اسْتِعَارَةُ الكُتُبِ مِنَ القَاعَةِ الرَّئِيسِيَّةِ فِي الطَّابِقِ الأَوَّلِ حَتَّى تِلْكَ السَّاعَةِ. أَمَّا قَاعَةُ الدِّرَاسَةِ الهَادِئَةِ فِي الطَّابِقِ الثَّانِي فَسَتَبْقَى مَفْتُوحَةً حَتَّى مُنْتَصَفِ اللَّيْلِ. وَنُعْلِمُكُمْ أَيْضًا بِأَنَّ وَرْشَةَ الكِتَابَةِ الأَكَادِيمِيَّةِ سَتُقَامُ غَدًا فِي القَاعَةِ رَقْمِ ثَلَاثَةٍ، وَالتَّسْجِيلُ مَفْتُوحٌ عَبْرَ المَوْقِعِ الإِلِكْتِرُونِيِّ.',
      soal: [
        {
          t: 'في أي ساعة ستُغلق المكتبة اليوم؟',
          o: ['الساعة الخامسة مساءً', 'الساعة السابعة مساءً', 'منتصف الليل', 'الساعة التاسعة صباحًا'],
          a: 'الساعة الخامسة مساءً',
          alasan: 'الإعلان يذكر إغلاق المكتبة عند الساعة الخامسة مساءً.'
        },
        {
          t: 'لماذا ستُغلق المكتبة مبكرًا؟',
          o: ['بسبب صيانة الكهرباء', 'بسبب عطلة رسمية', 'بسبب قلة الطلاب', 'بسبب ورشة الكتابة'],
          a: 'بسبب صيانة الكهرباء',
          alasan: 'السبب المذكور هو صيانة الكهرباء.'
        },
        {
          t: 'في أي طابق توجد قاعة الدراسة الهادئة؟',
          o: ['الطابق الثاني', 'الطابق الأول', 'الطابق الثالث', 'الطابق الأرضي'],
          a: 'الطابق الثاني',
          alasan: 'قاعة الدراسة الهادئة في الطابق الثاني.'
        },
        {
          t: 'متى ستُقام ورشة الكتابة الأكاديمية؟',
          o: ['غدًا', 'اليوم', 'بعد أسبوع', 'يوم الجمعة'],
          a: 'غدًا',
          alasan: 'الإعلان يذكر أن الورشة ستُقام غدًا.'
        },
        {
          t: 'كيف يمكن التسجيل في ورشة الكتابة؟',
          o: ['عبر الموقع الإلكتروني', 'بالاتصال بالمكتبة', 'بالحضور مباشرة فقط', 'لا يمكن التسجيل'],
          a: 'عبر الموقع الإلكتروني',
          alasan: 'التسجيل مفتوح عبر الموقع الإلكتروني.'
        }
      ]
    },
    tata: {
      petunjuk:
        'Petunjuk: setiap kalimat dibagi menjadi bagian berlabel A, B, C, atau D. Pilih satu bagian yang i’rab-nya salah.',
      soal: [
        {
          t: 'Pilih bagian yang salah. A. سَافَرْتُ  B. إِلَى  C. القَاهِرَةَ',
          o: ['A', 'B', 'C', 'D'],
          a: 'C',
          alasan: 'Setelah huruf jar إِلَى, isim harus majrur dengan kasrah: القَاهِرَةِ.'
        },
        {
          t: 'Pilih bagian yang salah. A. إِنَّ  B. الوَلَدُ  C. مُجْتَهِدٌ',
          o: ['A', 'B', 'C', 'D'],
          a: 'B',
          alasan: 'Isim inna harus manshub dengan fathah: الوَلَدَ. Khabar inna tetap marfu’.'
        },
        {
          t: 'Pilih bagian yang salah. A. قَرَأَ  B. الطَّالِبُ  C. الكِتَابُ',
          o: ['A', 'B', 'C', 'D'],
          a: 'C',
          alasan: 'Maf’ul bih harus manshub dengan fathah: الكِتَابَ.'
        },
        {
          t: 'Pilih bagian yang salah. A. هٰذَا  B. بَيْتُ  C. الأُسْتَاذُ',
          o: ['A', 'B', 'C', 'D'],
          a: 'C',
          alasan: 'Mudhaf ilaih harus majrur dengan kasrah: الأُسْتَاذِ.'
        },
        {
          t: 'Pilih bagian yang salah. A. كَانَ  B. الجَوُّ  C. جَمِيلٌ',
          o: ['A', 'B', 'C', 'D'],
          a: 'C',
          alasan: 'Khabar kana harus manshub dengan fathah: جَمِيلًا.'
        },
        {
          t: 'Pilih bagian yang salah. A. الطَّالِبَانِ  B. يَفْهَمُ  C. دَرْسَهُمَا',
          o: ['A', 'B', 'C', 'D'],
          a: 'B',
          alasan: 'Fi’il untuk dua pelaku harus memakai bentuk mutsanna: يَفْهَمَانِ.'
        },
        {
          t: 'Pilih bagian yang salah. A. هٰذِهِ  B. طَالِبَاتٌ  C. مُجْتَهِدُونَ',
          o: ['A', 'B', 'C', 'D'],
          a: 'C',
          alasan: 'Na’at mengikuti man’ut dalam jenis dan jumlah. Untuk jamak muannats salim: مُجْتَهِدَاتٌ.'
        },
        {
          t: 'Pilih bagian yang salah. A. ذَهَبَ  B. الطَّالِبَ  C. إِلَى  D. المَدْرَسَةِ',
          o: ['A', 'B', 'C', 'D'],
          a: 'B',
          alasan: 'Fa’il harus marfu’ dengan dhammah: الطَّالِبُ.'
        }
      ]
    },
    tulis: {
      prompt:
        'Gaya tes kemahiran menulis: اُكْتُبْ فِقْرَةً قَصِيرَةً (٨٠ كَلِمَةً عَلَى الأَقَلِّ) عَنْ يَوْمٍ عَادِيٍّ فِي حَيَاتِكَ: مَاذَا تَفْعَلُ فِي الصَّبَاحِ وَالمَسَاءِ، وَمَا هِوَايَتُكَ المُفَضَّلَةُ؟ (Tulis paragraf pendek, minimal 80 kata, tentang hari biasa dalam hidupmu: apa yang kamu lakukan pagi dan malam, serta apa hobi favoritmu?)',
      cekList: [
        'Memakai kalimat lengkap dengan fi’il dan fa’il yang jelas',
        'Mencakup kegiatan pagi dan malam',
        'Menyebutkan hobi favorit',
        'I’rab akhir kata diusahakan benar',
        'Memakai kata sambung seperti ثُمَّ وَبَعْدَ ذٰلِكَ'
      ]
    },
    bicara: {
      prompt:
        'Gaya tes kemahiran bicara: تَحَدَّثْ لِمُدَّةِ دَقِيقَةٍ عَنْ مَدِينَتِكَ: مَاذَا تُحِبُّ فِيهَا؟ وَمَاذَا تَقْتَرِحُ لِتَحْسِينِهَا؟ (Berbicaralah selama sekitar satu menit tentang kotamu: apa yang kamu sukai darinya, dan apa saranmu untuk memperbaikinya?)',
      cekList: [
        'Berbicara tanpa jeda yang terlalu lama',
        'Memakai kalimat lengkap, bukan hanya kata lepas',
        'Pelafalan huruf hijaiyah cukup jelas',
        'Menjawab kedua bagian pertanyaan'
      ]
    }
  }
};
// Deskriptor penilaian mandiri untuk menulis dan berbicara (tingkat 0 sampai 4).
const DESKRIPTOR_TULIS = [
  'Hanya menulis beberapa kata, atau tidak relevan dengan topik.',
  'Kalimat sangat sederhana dengan banyak kesalahan, cukup sulit dipahami.',
  'Jawaban bisa dipahami dan membahas topik, meski ada beberapa kesalahan tata bahasa dan kosakata masih terbatas.',
  'Jawaban tersusun dengan jelas, kosakata cukup beragam, kesalahan tata bahasa jarang mengganggu makna.',
  'Jawaban lengkap dan runtut, ide berkembang baik, kosakata dan tata bahasa akurat.'
];
const DESKRIPTOR_BICARA = [
  'Hanya mengucapkan beberapa kata lepas, sulit dipahami.',
  'Berbicara terbata-bata dengan jeda panjang, kosakata sangat terbatas.',
  'Berbicara cukup lancar meski ada jeda, menjawab sebagian pertanyaan.',
  'Berbicara lancar dengan kosakata cukup beragam, menjawab hampir semua bagian.',
  'Berbicara lancar dan jelas, menjawab semua bagian dengan ide yang berkembang baik.'
];

// Skor dan pemetaan ke band. Semua hasil adalah perkiraan latihan.
const skorBagian = (jwb, soal) =>
  soal.length ? soal.filter((q, i) => benarItem(q, jwb[i])).length / soal.length : 0;

// Skala latihan internal Fluenta. Ini BUKAN skala resmi penyelenggara ujian mana pun,
// dan tidak setara dengan skor IELTS, TOEFL, Goethe-Zertifikat, TestDaF, maupun ALPT.
// Gunanya hanya melihat perkembangan latihan sendiri.
function levelLatihan(p) {
  return p >= 0.85
    ? 'Sangat baik'
    : p >= 0.7
      ? 'Baik'
      : p >= 0.5
        ? 'Cukup'
        : p >= 0.3
          ? 'Berkembang'
          : 'Perlu banyak latihan';
}
const persenLatihan = (p) => Math.round(p * 100) + '%';

// Bagian bisa berupa satu objek (bahasa lain) atau daftar bagian (Inggris).
const bagianMock = (x) => (Array.isArray(x) ? x : [x]);
const soalAtasMock = (x) => bagianMock(x).flatMap((b) => b.soal);
// Rata-rata nilai mandiri (0 sampai 1) dari daftar tugas. Tugas yang belum dinilai dihitung 0.
const rataNilai = (arr) => (arr.length ? arr.reduce((s, v) => s + (v ?? 0), 0) / arr.length / 4 : 0);
// Tipe soal: mc (pilihan ganda, default), tfng (TRUE / FALSE / NOT GIVEN), isi (isian melengkapi kalimat).
const tipeSoal = (q) => q.tipe || 'mc';
const LABEL_TFNG = { T: 'TRUE', F: 'FALSE', NG: 'NOT GIVEN' };
const LABEL_TFNG_DE = { T: 'Richtig', F: 'Falsch', NG: 'Text gibt keine Auskunft' };
const labelTF = (o) => (S.lang === 'de' ? LABEL_TFNG_DE : LABEL_TFNG)[o];
const normJawab = (s) =>
  String(s)
    .trim()
    .toLowerCase()
    .replace(/[.,;:!?]+$/, '')
    .replace(/\s+/g, ' ');
// Isian diterima jika cocok dengan kunci atau salah satu padanannya (tanpa membedakan huruf besar dan tanda baca).
function benarItem(q, v) {
  if (v == null || v === '') return false;
  if (tipeSoal(q) === 'isi') return [q.a, ...(q.terima || [])].some((x) => normJawab(x) === normJawab(v));
  return v === q.a;
}
const tampilJawab = (q, v) => (tipeSoal(q) === 'tfng' ? labelTF(v) : v);
// Petunjuk singkat per bagian, seperti di ujian: jelaskan cara menjawab setiap tipe soal.
const PETUNJUK_BACA =
  '<p><small>Petunjuk: jawab berdasarkan teks. TRUE jika pernyataan sesuai dengan teks, FALSE jika bertentangan dengan teks, NOT GIVEN jika teks tidak memberi informasinya. Untuk isian, tulis kata dari teks sesuai yang diminta. Untuk pencocokan, pilih huruf paragraf (A, B, C, ...) yang sesuai.</small></p>';
const PETUNJUK_SIMAK =
  '<p><small>Petunjuk: dengarkan audio sebelum menjawab. Isian ditulis dengan kata dari audio. TRUE/FALSE/NOT GIVEN mengikuti aturan yang sama dengan bacaan.</small></p>';
// Teks bacaan dengan huruf paragraf (A, B, C, ...) bila teks punya lebih dari satu paragraf.
const teksBerparagraf = (t, berhuruf = false) => {
  const p = t.split('\n');
  return p.length > 1
    ? `<div class="box">${p.map((x, i) => `<p>${berhuruf ? `<b>${String.fromCharCode(65 + i)}</b>&nbsp;&nbsp;` : ''}${tx(x)}</p>`).join('')}</div>`
    : `<div class="box" style="white-space:pre-line">${tx(t)}</div>`;
};
const rataTampil = (arr) => (rataNilai(arr) * 4).toFixed(1).replace(/\.0$/, '');

// Bantuan tampilan.
const jumlahKata = (s) => (s.trim() ? s.trim().split(/\s+/).length : 0);
const cekMandiri = (daftar) =>
  `<div class="box"><b>Setelah selesai, periksa sendiri:</b><ul>${daftar.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
const nilaiSendiri = (daftar, kunci, ti) =>
  daftar
    .map(
      (d, i) =>
        `<button class="item ${TI[kunci][ti] === i ? 'on' : ''}" onclick="TI.${kunci}[${ti}]=${i};render()">${i} - ${esc(d)}</button>`
    )
    .join('');

// Status simulasi. TI menyimpan seluruh keadaan satu percobaan.
let TI = null;

function mulaiMock(brand) {
  const D = dataUjian(S.lang, brand);
  TI = {
    l: S.lang,
    brand,
    tahap: halamanMock(D)[0].tahap,
    hal: 0,
    bagian: 0,
    akhir: null,
    seksi: {},
    habis: false,
    dicatat: false,
    urutM: soalAtasMock(D.membaca).map((q) => (q.o ? (q.tipe === 'cocok' ? q.o : kocok(q.o)) : null)),
    urutD: soalAtasMock(D.menyimak).map((q) => (q.o ? (q.tipe === 'cocok' ? q.o : kocok(q.o)) : null)),
    urutT: D.tata.soal.map((q) => (q.o ? kocok(q.o) : null)),
    jM: Array(soalAtasMock(D.membaca).length).fill(null),
    jD: Array(soalAtasMock(D.menyimak).length).fill(null),
    jT: Array(D.tata.soal.length).fill(null),
    tulisan: bagianMock(D.tulis).map(() => ''),
    bintangTulis: bagianMock(D.tulis).map(() => null),
    bintangBicara: bagianMock(D.bicara).map(() => null),
    urlB: null
  };
  mulaiSeksi(TI.tahap);
  url = null;
  render();
}

function pilihMock(arr, i, v) {
  if (TI.tahap === 6) return;
  TI[arr][i] = v;
  render();
}

const sisaWaktuMock = () => Math.max(0, Math.ceil((TI.akhir - Date.now()) / 1000));

const jamMock = (s) => {
  const h = Math.floor(s / 3600),
    m = Math.floor((s % 3600) / 60),
    d = s % 60,
    p = (n) => String(n).padStart(2, '0');
  return h ? `${h}:${p(m)}:${p(d)}` : `${p(m)}:${p(d)}`;
};
const IKON_JAM =
  '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
// Persen sisa waktu bagian yang sedang berjalan, untuk bilah kecil di bawah angka.
const sisaPersen = () => {
  const total = (dataUjian(TI.l, TI.brand).durasi[TI.tahap] || 0) * 60;
  return total ? Math.max(0, Math.min(100, (sisaWaktuMock() / total) * 100)) : 100;
};
const chipWaktu = () => {
  const s = sisaWaktuMock();
  return (
    `<div id="waktuMock" class="waktu${s < 300 ? ' genting' : ''}" role="timer" aria-label="Sisa waktu bagian ini">${IKON_JAM}` +
    `<div class="waktu-isi"><small>Sisa waktu bagian ini</small><b id="waktuAngka">${jamMock(s)}</b>` +
    `<div class="waktu-bar"><i id="waktuBar" style="width:${sisaPersen()}%"></i></div></div></div>`
  );
};

// Hitung mundur di layar. Saat waktu habis, simulasi langsung ke hasil.
setInterval(() => {
  if (!TI || TI.habis || TI.tahap >= 6) return;
  if (habisMock()) return;
  const chip = $('waktuMock');
  if (!chip) return;
  const s = sisaWaktuMock();
  chip.classList.toggle('genting', s < 300);
  $('waktuAngka').textContent = jamMock(s);
  $('waktuBar').style.width = sisaPersen() + '%';
}, 1000);

// Bobot: membaca 25%, tata bahasa 15%, menyimak 30%, menulis 15%, berbicara 15%.
function hitungMock() {
  const D = dataUjian(TI.l, TI.brand),
    pm = skorBagian(TI.jM, soalAtasMock(D.membaca)),
    pd = skorBagian(TI.jD, soalAtasMock(D.menyimak)),
    pt = skorBagian(TI.jT, D.tata.soal),
    wt = rataNilai(TI.bintangTulis),
    wb = rataNilai(TI.bintangBicara),
    p = pm * 0.25 + pt * 0.15 + pd * 0.3 + wt * 0.15 + wb * 0.15;
  return { pm, pd, pt, wt, wb, p };
}

// Catat hasil sekali saja ke riwayat (dipakai Paspor dan tampilan percobaan sebelumnya).
function catatMock() {
  if (TI.dicatat) return;
  const { p } = hitungMock();
  S.act.push({ k: 'mock', l: TI.l, brand: TI.brand, p, ok: p >= 0.6, t: Date.now() });
  save();
  TI.dicatat = true;
}

// Tampilan.
const soalMock = (j, soal, urutan, arr, no) => {
  const kepala = `<p class="tanya" style="font-size:1.2em">${no}. ${tx(soal.t)}</p>`;
  const tipe = tipeSoal(soal);
  if (tipe === 'isi')
    return `<div class="box">${kepala}<input value="${esc(j ?? '')}" aria-label="Jawaban ${no}" style="width:100%" oninput="TI['${arr}'][${no - 1}]=this.value"></div>`;
  const pilihan = tipe === 'tfng' ? ['T', 'F', 'NG'] : tipe === 'cocok' ? soal.o : urutan;
  return `<div class="box">${kepala}<div class="row">${pilihan.map((o) => `<button class="${j === o ? 'on' : ''}" data-a="${esc(o)}" ${TI.tahap === 6 ? 'disabled' : ''} onclick="pilihMock('${arr}',${no - 1},this.dataset.a)">${tx(tipe === 'tfng' ? labelTF(o) : o)}</button>`).join('')}</div></div>`;
};

const ulasanMock = (label, j, soal) => {
  const benar = soal.filter((q, i) => benarItem(q, j[i])).length;
  const baris = soal
    .map((q, i) => {
      const ok = benarItem(q, j[i]);
      const jawab = j[i] != null && j[i] !== '' ? tx(tampilJawab(q, j[i])) : 'belum dijawab';
      return (
        `<li data-benar="${ok ? 1 : 0}"><span class="tag ${ok ? 'benar' : 'salah'}">${ok ? 'Benar' : 'Salah'}</span><b>${i + 1}. ${tx(q.t)}</b>` +
        `<br><small>Jawabanmu: ${jawab}${ok ? '' : ' · jawaban yang benar: ' + tx(tampilJawab(q, q.a))}</small>` +
        `<br><small>${esc(q.alasan)}</small></li>`
      );
    })
    .join('');
  return `<details class="box"><summary>${label}: ${benar} dari ${soal.length} benar</summary><ol class="ulasan">${baris}</ol></details>`;
};

// Halaman: setiap bagian dibagi per halaman, seperti latihan British Council
// (satu bacaan, satu bagian menyimak, tata bahasa, satu tugas menulis, satu bagian berbicara).
function halamanMock(D) {
  const h = [];
  bagianMock(D.menyimak).forEach((_, bi) => h.push({ tahap: 2, bi }));
  bagianMock(D.membaca).forEach((_, bi) => h.push({ tahap: 1, bi }));
  h.push({ tahap: 3, bi: 0 });
  bagianMock(D.tulis).forEach((_, bi) => h.push({ tahap: 4, bi }));
  bagianMock(D.bicara).forEach((_, bi) => h.push({ tahap: 5, bi }));
  return h;
}
// Durasi per bagian (menit), mengikuti IELTS Academic: menyimak 30, membaca 60, menulis 60.
// Tata bahasa bukan bagian resmi, diberi 10 menit. Berbicara tidak dibatasi waktunya.
const DURASI_SEKSI = { 2: 30, 1: 60, 3: 10, 4: 60 };
// Gabungkan data umum bahasa dengan bagian khusus merek (`per`) dan durasinya.
function dataUjian(l, merek) {
  const base = UJIAN_MOCK[l],
    over = (base.per && base.per[merek]) || {};
  return { ...base, ...over, durasi: { ...DURASI_SEKSI, ...(base.durasi || {}), ...(over.durasi || {}) } };
}
const NAMA_DURASI = { 2: 'Menyimak', 1: 'Membaca', 4: 'Menulis', 5: 'Berbicara' };
const ringkasDurasi = (l, merek) => {
  const d = dataUjian(l, merek).durasi;
  return [2, 1, 4, 5]
    .map((t) => `${NAMA_DURASI[t]} ${d[t] ? d[t] + ' menit' : 'tanpa batas waktu'}`)
    .join(', ');
};
// Mulai hitung mundur sebuah bagian sekali saja. Kalau kembali ke bagian itu, sisa waktunya tetap.
function mulaiSeksi(tahap) {
  if (!TI.seksi) TI.seksi = {};
  if (!(tahap in TI.seksi)) {
    const menit = dataUjian(TI.l, TI.brand).durasi[tahap];
    TI.seksi[tahap] = menit ? Date.now() + menit * 6e4 : null;
  }
  TI.akhir = TI.seksi[tahap];
}
// Menyamakan TI.tahap dan TI.bagian dengan halaman TI.hal. Di luar daftar berarti hasil.
function syncHalaman() {
  const H = halamanMock(dataUjian(TI.l, TI.brand));
  if (TI.hal >= H.length) {
    TI.tahap = 6;
    TI.bagian = 0;
    TI.akhir = null;
    return;
  }
  if (H[TI.hal].tahap !== TI.tahap) mulaiSeksi(H[TI.hal].tahap);
  TI.tahap = H[TI.hal].tahap;
  TI.bagian = H[TI.hal].bi;
}
function lanjutMock() {
  TI.hal++;
  TI.habisSeksi = false;
  syncHalaman();
  render();
}
function mundurMock() {
  if (TI.hal > 0) {
    TI.hal--;
    TI.habisSeksi = false;
    syncHalaman();
    render();
  }
}
// Waktu bagian habis: lompat ke bagian berikutnya (atau hasil bila itu bagian terakhir).
function habisMock() {
  if (!TI || TI.tahap >= 6 || TI.akhir == null || sisaWaktuMock() > 0) return false;
  const H = halamanMock(dataUjian(TI.l, TI.brand));
  let k = TI.hal;
  while (k < H.length && H[k].tahap === TI.tahap) k++;
  TI.hal = k;
  TI.habisSeksi = true;
  syncHalaman();
  render();
  return true;
}

// Nomor soal pertama pada halaman bacaan atau menyimak ke-bi (nomor berurutan dari bagian sebelumnya).
const offsetMock = (D, tahap, bi) =>
  bagianMock(tahap === 1 ? D.membaca : D.menyimak)
    .slice(0, bi)
    .reduce((n, b) => n + b.soal.length, 0);

const NAMA_TAHAP = { 1: 'Membaca', 2: 'Menyimak', 3: 'Tata bahasa', 4: 'Menulis', 5: 'Berbicara' };
const kemajuanMock = (H) =>
  `<div class="box" style="padding:10px"><small>${NAMA_TAHAP[TI.tahap]} · Halaman ${TI.hal + 1} dari ${H.length}</small><div style="height:6px;background:#454b66;border-radius:4px;margin-top:6px"><div style="height:6px;width:${Math.round(((TI.hal + 1) / H.length) * 100)}%;background:var(--c);border-radius:4px"></div></div></div>`;
const navMock = (H) =>
  `<div class="row" style="justify-content:space-between"><button onclick="mundurMock()" ${TI.hal === 0 ? 'disabled' : ''}>Sebelumnya</button><button class="utama" onclick="lanjutMock()">${TI.hal >= H.length - 1 ? 'Lihat hasil' : 'Berikutnya'}</button></div>`;

// Isi satu halaman saja.
function halamanIsi(D) {
  const bi = TI.bagian;
  if (TI.tahap === 1) {
    const daftar = bagianMock(D.membaca),
      b = daftar[bi],
      off = offsetMock(D, 1, bi);
    const label = daftar.length > 1 ? `Membaca ${bi + 1}` : 'Membaca';
    return (
      `<h3>${label}: ${esc(b.judul)}</h3>${D.petunjukBaca || PETUNJUK_BACA}${teksBerparagraf(
        b.teks,
        (b.soal || []).some((q) => q.tipe === 'cocok' || q.tipe === 'judul')
      )}` + b.soal.map((q, i) => soalMock(TI.jM[off + i], q, TI.urutM[off + i], 'jM', off + i + 1)).join('')
    );
  }
  if (TI.tahap === 2) {
    const daftar = bagianMock(D.menyimak),
      b = daftar[bi],
      off = offsetMock(D, 2, bi);
    const label = daftar.length > 1 ? `Menyimak ${bi + 1}` : 'Menyimak';
    return (
      `<h3>${label}: ${esc(b.judul)}</h3>${D.petunjukSimak || PETUNJUK_SIMAK}<div class="row"><button onclick="say(bagianMock(UJIAN_MOCK['${S.lang}'].menyimak)[${bi}].skrip)">Putar</button></div>` +
      b.soal.map((q, i) => soalMock(TI.jD[off + i], q, TI.urutD[off + i], 'jD', off + i + 1)).join('')
    );
  }
  if (TI.tahap === 3) {
    return (
      `<h3>Tata Bahasa (latihan tambahan, bukan bagian resmi)</h3>${D.tata.petunjuk ? `<p><small>${esc(D.tata.petunjuk)}</small></p>` : ''}` +
      D.tata.soal.map((q, i) => soalMock(TI.jT[i], q, TI.urutT[i], 'jT', i + 1)).join('')
    );
  }
  if (TI.tahap === 4) {
    const daftar = bagianMock(D.tulis),
      t = daftar[bi];
    return (
      `<h3>${daftar.length > 1 ? 'Tugas ' + (bi + 1) : 'Menulis'}</h3><div class="box" style="white-space:pre-line">${tx(t.prompt)}</div>` +
      `<textarea rows="8" aria-label="Jawaban menulis ${bi + 1}" placeholder="Tulis jawabanmu di sini. Jawaban tidak dikirim ke mana pun, hanya untuk latihan." oninput="TI.tulisan[${bi}]=this.value;$('kataTulis').textContent=jumlahKata(this.value)">${esc(TI.tulisan[bi])}</textarea>` +
      `<p><small>Jumlah kata: <span id="kataTulis">${jumlahKata(TI.tulisan[bi])}</span></small></p>${cekMandiri(t.cekList)}<p>Beri nilai jawabanmu sendiri. ${D.kriteria ? esc(D.kriteria.tulis) : 'Kriteria latihan Fluenta, bukan kriteria resmi.'}</p>${nilaiSendiri(D.deskripsiTulis || DESKRIPTOR_TULIS, 'bintangTulis', bi)}`
    );
  }
  if (TI.tahap === 5) {
    const daftar = bagianMock(D.bicara),
      b = daftar[bi];
    return (
      `<h3>${daftar.length > 1 ? 'Berbicara ' + (bi + 1) : 'Berbicara'}</h3><div class="box">${tx(b.prompt)}</div>` +
      `<div class="row"><button onclick="say(bagianMock(UJIAN_MOCK['${S.lang}'].bicara)[${bi}].prompt)">Putar</button><button id="rbMock" onclick="record()">Rekam</button></div>` +
      `${url ? `<button onclick="play()"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="currentColor"/></svg> Putar rekaman</button>` : ''}` +
      `<p><small>Rekaman tidak disimpan maupun dikirim, hanya untuk kamu dengarkan sendiri sebelum menilai.</small></p>${cekMandiri(b.cekList)}<p>Beri nilai jawabanmu sendiri. ${D.kriteria ? esc(D.kriteria.bicara) : 'Kriteria latihan Fluenta, bukan kriteria resmi.'}</p>${nilaiSendiri(D.deskripsiBicara || DESKRIPTOR_BICARA, 'bintangBicara', bi)}`
    );
  }
  return '';
}

function introMock(D) {
  const riwayat = S.act.filter((x) => x.k === 'mock' && x.l === S.lang);
  return (
    `<h1>Mock-up format ujian</h1><p><b>Ini mock-up, bukan acuan resmi.</b> Tujuannya hanya memberi rasa familiar dengan format dan jenis soal ${D.brand.map((b) => b[1]).join(' dan ')}.</p>` +
    `<p>Soal dibuat oleh Fluenta dan tidak disalin dari soal resmi mana pun. Ini bukan ujian, bukan simulasi lengkap, dan hasilnya tidak menunjukkan skor atau kemampuan resmi.</p>` +
    `<div class="box">${D.brand
      .map((b) => {
        const catatan = D.per && D.per[b[0]] && D.per[b[0]].catatan;
        return `<div class="intro-merek"><b>${b[1]}</b><small>${ringkasDurasi(S.lang, b[0])}. Tata bahasa 10 menit sebagai latihan tambahan.</small>${catatan ? `<small>${catatan}</small>` : ''}</div>`;
      })
      .join('')}</div>` +
    `<p>Ujian dibagi per halaman. Soal yang tidak dijawab dihitung belum tepat.</p>` +
    `<div class="row">${D.brand.map((b) => `<button class="utama" onclick="mulaiMock('${b[0]}')">Coba mock-up ${b[1]}</button>`).join('')}</div>` +
    (riwayat.length
      ? `<p><small>Percobaan sebelumnya: ${riwayat
          .slice(-3)
          .map((x) => persenLatihan(x.p) + ' (' + levelLatihan(x.p) + ')')
          .join(', ')}</small></p>`
      : '')
  );
}

// Filter dan buka-tutup pembahasan tanpa menggambar ulang halaman (agar posisi gulir tetap).
function filterPembahasan(mode) {
  document
    .querySelectorAll('.pembahasan')
    .forEach((e) => e.classList.toggle('hanya-salah', mode === 'salah'));
  document
    .querySelectorAll('.tombol-pembahasan button[data-m]')
    .forEach((b) => b.classList.toggle('on', b.dataset.m === mode));
}
function bukaPembahasan(buka) {
  document.querySelectorAll('.pembahasan details').forEach((d) => {
    d.open = buka;
  });
}
function hasilMock(D) {
  catatMock();
  const { pm, pd, pt, p } = hitungMock();
  const bagian = [
    ['Membaca', pm],
    ['Menyimak', pd],
    ['Tata bahasa', pt]
  ];
  const lemah = [...bagian].sort((a, b) => a[1] - b[1])[0];
  const pembahasan = [
    ['Membaca', TI.jM, soalAtasMock(D.membaca)],
    ['Menyimak', TI.jD, soalAtasMock(D.menyimak)],
    ['Tata bahasa', TI.jT, D.tata.soal]
  ];
  return (
    `<div class="box skor-besar"><small>Skor latihan</small><h2>${persenLatihan(p)}</h2>` +
    `<small>Level latihan: ${levelLatihan(p)}. Skala internal Fluenta untuk mock-up, bukan skor, sertifikat, atau acuan resmi.</small></div>` +
    `<table class="tabel-hasil"><tr><th>Bagian</th><th>Hasil</th></tr>` +
    bagian.map(([n, v]) => `<tr><td>${n}</td><td>${persenLatihan(v)}</td></tr>`).join('') +
    `<tr><td>Menulis (nilai sendiri)</td><td>${rataTampil(TI.bintangTulis)} dari 4</td></tr>` +
    `<tr><td>Berbicara (nilai sendiri)</td><td>${rataTampil(TI.bintangBicara)} dari 4</td></tr></table>` +
    `<p>Fokus latihan berikutnya: <b>${lemah[0]}</b> (${persenLatihan(lemah[1])}).</p>` +
    `<h3>Pembahasan</h3>` +
    `<div class="tombol-pembahasan"><button data-m="semua" class="on" onclick="filterPembahasan('semua')">Semua soal</button><button data-m="salah" onclick="filterPembahasan('salah')">Hanya yang salah</button><button onclick="bukaPembahasan(true)">Buka semua</button><button onclick="bukaPembahasan(false)">Tutup semua</button></div>` +
    `<div class="pembahasan">${pembahasan.map(([n, j, soal]) => ulasanMock(n, j, soal)).join('')}</div>` +
    `<div class="row"><button class="utama" onclick="TI=null;render()">Coba lagi</button><button onclick="TI=null;go('home')">Kembali ke beranda</button></div>`
  );
}

// Judul di kiri, sisa waktu di kanan atas.
const headerMock = (D) => {
  const brandNama = D.brand.find((b) => b[0] === TI.brand)[1];
  const waktu = TI.tahap < 6 && TI.akhir != null ? chipWaktu() : '';
  return `<div class="kepala-ujian"><div><h1>Mock-up ${brandNama}</h1><p><small>Mock-up, bukan acuan resmi.</small></p></div>${waktu}</div>`;
};

V.mock = () => {
  const D = TI && TI.l === S.lang ? dataUjian(S.lang, TI.brand) : UJIAN_MOCK[S.lang];
  if (!TI || TI.l !== S.lang) return introMock(D);
  habisMock();
  if (TI.tahap === 6) return headerMock(D) + hasilMock(D);
  const H = halamanMock(D);
  const peringatan = TI.habisSeksi
    ? '<p><b>Waktu bagian ini habis.</b> Jawaban yang belum diisi dihitung belum tepat, dan kamu dipindahkan ke bagian berikutnya.</p>'
    : '';
  return headerMock(D) + kemajuanMock(H) + peringatan + halamanIsi(D) + navMock(H);
};

// Pendaftaran di menu, ikon, dan filter data.
IKON.mock = '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3q6 9 0 18-6-9 0-18"/>';
MENU[2][1].push(['mock', 'Mock-up Format Ujian']);
try {
  KELOMPOK.find((k) => k[0] === 'maju')[2].push('mock');
} catch (e) {}

// Mengganti bahasa menghentikan simulasi yang sedang berjalan.
