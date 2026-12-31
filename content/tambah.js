// v104: kosakata A1 Inggris dan Jerman dari 12 menjadi 18 kata. Ditambahkan di akhir agar progres lama tidak bergeser.
`en1:clean=membersihkan|cook=memasak|drive=menyetir|drink=minum|study hard=belajar giat|start=mulai
en7:elephant=gajah|onion=bawang|island=pulau|doctor=dokter|uniform=seragam|answer=jawaban
en19:swimming=sedang berenang|listening=sedang mendengarkan|playing=sedang bermain|talking=sedang berbicara|sitting=sedang duduk|driving=sedang menyetir
en42:angry at=marah pada|afraid=takut|bored=bosan|excited=bersemangat|fine=baik-baik saja|cold=kedinginan
en43:cars=mobil (jamak)|keys=kunci (jamak)|knives=pisau (jamak)|leaves=daun (jamak)|mice=tikus (jamak)|families=keluarga (jamak)
en44:mine=punyaku|yours=punyamu|hers=punya dia (pr)|ours=punya kami|theirs=punya mereka|house=rumah
en45:how long=berapa lama|how far=sejauh mana|how tall=setinggi apa|how big=sebesar apa|what colour=warna apa|where from=dari mana
en46:there is=ada (satu)|there are=ada (banyak)|cupboard=lemari|curtain=tirai|pillow=bantal|blanket=selimut
en47:at=di (titik)|inside=di dalam|outside=di luar|over=di atas (tidak menempel)|below=di bawah (lebih rendah)|corner=sudut
en48:second=detik|o’clock=tepat pukul|a quarter past=lewat seperempat|a quarter to=kurang seperempat|late=terlambat|on time=tepat waktu
en49:brush my teeth=menyikat gigi|have lunch=makan siang|have dinner=makan malam|go home=pulang|go to bed=pergi tidur|often=sering
en50:meat=daging|salt=garam|sugar=gula|coffee=kopi|juice=jus|soup=sup
en51:discount=diskon|receipt=struk|market=pasar|cashier=kasir|pay by card=bayar dengan kartu|how much=berapa harganya
en52:wall=dinding|floor=lantai|ceiling=langit-langit|door=pintu|dining room=ruang makan|sink=wastafel
en53:dislike=tidak suka|cooking=memasak|travelling=bepergian|painting=melukis|gardening=berkebun|favourite=kesukaan
de1:der Computer=komputer|die Tür=pintu|das Sofa=sofa|der Schrank=lemari|die Brille=kacamata|das Glas=gelas
de2:am Abend=pada malam hari|am Wochenende=di akhir pekan|später=nanti|bald=segera|zuerst=pertama-tama|danach=setelah itu
de7:er ist nett=dia ramah|sie sind=mereka adalah|Sie sind=Anda adalah|traurig=sedih|glücklich=bahagia|bereit=siap
de20:niemand=tidak ada orang|niemals=tidak pernah sama sekali|gar nicht=sama sekali tidak|noch kein=belum ada|alt=tua|neu=baru
de33:der Freund=teman|das Geschwister=saudara kandung|der Computerkurs=kursus komputer|die Idee=ide|das Problem=masalah|der Führerschein=surat izin mengemudi
de34:spielen=bermain|lernen=belajar|sprechen=berbicara|lesen=membaca|schlafen=tidur|kaufen=membeli
de35:wen=siapa (objek)|wie alt=berapa umur|wie spät=jam berapa|wie oft=seberapa sering|was für=jenis apa|wessen=milik siapa
de36:die Männer=para pria|die Städte=kota-kota|die Fenster=jendela-jendela|die Hefte=buku-buku tulis|die Blumen=bunga-bunga|die Freunde=teman-teman
de37:der Onkel=paman|die Tante=bibi|die Großmutter=nenek|der Großvater=kakek|die Familie=keluarga|das Baby=bayi
de38:die Sekunde=detik|der Morgen=pagi|der Nachmittag=sore|die Mitternacht=tengah malam|pünktlich=tepat waktu|um acht Uhr=pukul delapan
de39:aufwachen=terbangun|anziehen=mengenakan|arbeiten=bekerja|zurückkommen=kembali|putzen=membersihkan|ausgehen=pergi keluar
de40:der Käse=keju|der Fisch=ikan|das Hähnchen=ayam|der Zucker=gula|das Salz=garam|der Apfel=apel
de41:der Markt=pasar|die Quittung=struk|der Rabatt=diskon|das Kleingeld=uang receh|verkaufen=menjual|kosten=seharga
de42:das Schlafzimmer=kamar tidur|das Wohnzimmer=ruang tamu|der Flur=lorong|die Treppe=tangga|das Dach=atap|der Kühlschrank=kulkas
de43:kochen=memasak|zeichnen=menggambar|Rad fahren=bersepeda|angeln=memancing|das Spiel=permainan|das Hobby=hobi`
  .split('\n')
  .forEach((b) => {
    const i = b.indexOf(':');
    tambahKata(b.slice(0, i), b.slice(i + 1));
  });
