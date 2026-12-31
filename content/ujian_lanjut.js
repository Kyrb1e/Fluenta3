/* Perluasan ujian tiruan: bacaan dan menyimak TOEFL dan TestDaF dibuat lebih panjang,
   ALPT dilengkapi beberapa bagian, dan durasi TOEFL serta ALPT disesuaikan.
   Dimuat setelah mock.js; menimpa bagian per merek saat aplikasi dijalankan. */
const UJIAN_LANJUT = {
  toefl: {
    membaca: [
      {
        judul: 'Keystone Species',
        teks: "In 1966, the zoologist Robert Paine proposed a term for species whose influence on an ecosystem is far larger than their numbers would suggest: keystone species. The name comes from the central stone in a stone arch, which holds the others in place. Remove it, and the arch collapses. Paine's original evidence came from the rocky shores of the Pacific coast of North America, where a predatory starfish fed on mussels. When researchers removed the starfish from experimental plots, the mussels spread rapidly, crowding out the algae and small animals that had previously shared the rocks. Within a short time, the diversity of the shore fell sharply.\nThe concept quickly attracted both enthusiasm and criticism. Some ecologists worried that the label was applied too loosely, so that almost any species with a notable effect was described as a keystone. Others argued that the influence of a species depends on context: a predator that controls prey in one habitat may be unimportant in another where its prey has many alternative hosts. To address these concerns, later researchers proposed measuring the effect of a species by comparing ecosystems with and without it, rather than relying on how abundant it is.\nBeavers offer a well-studied example. By felling trees and building dams, they create ponds and wetlands that change the flow of water and the composition of plant life over large areas. Many other species, including fish, amphibians, and waterfowl, depend on these altered habitats. Because beavers reshape the landscape itself, their effects extend far beyond the animals they feed on. When beaver populations declined sharply in parts of North America during the nineteenth and twentieth centuries because of trapping, many streams became shallower and faster, and some wetlands dried out.\nPlants can also serve as keystone species, although they are less often recognised. Certain trees that produce large crops of fruit or nuts provide food for birds and mammals during seasons when little else is available. In tropical forests, some fig trees fruit at times when other food is scarce, so that many animals survive through the lean months because of them. Their loss can therefore reduce the population of an entire community of consumers, even though the trees themselves may appear ordinary to a casual observer.\nIdentifying keystone species matters for conservation policy. Managers have limited budgets, and protecting a keystone species may protect many others at once. However, the approach carries risks. A keystone species in one region may not be one elsewhere, and focusing on a single species can distract attention from threats affecting the whole ecosystem, such as pollution or habitat fragmentation. Many conservation biologists therefore recommend using keystone species as one indicator among several rather than as a simple shortcut for decision-making.\nRecent work has also shown that human activity can turn ordinary species into keystones. When fish stocks decline, seabirds that once depended on them may lose their food supply, and their nesting colonies can shrink. Similarly, invasive species sometimes take over the role a native species once played. Because these shifts can happen gradually, scientists must monitor ecosystems over long periods to understand which species are truly central. The concept, in other words, is less a fixed list of species than a way of asking how a community holds together.\nSea otters offer a second example that is often cited in textbooks. Along the coast of California, otters eat sea urchins, which in turn graze on kelp. When otter numbers fell because of hunting in the eighteenth and nineteenth centuries, urchin populations grew and cleared large areas of kelp forest. The seabed became barren, and many fish and invertebrates that had depended on the kelp disappeared with it. The example shows how an effect can pass along a chain of species rather than acting directly on the species that seem most affected.\nMeasuring keystone effects remains difficult, however, because ecosystems rarely allow controlled experiments at large scale. Researchers often combine small field trials with long-term records, such as population counts and historical catch data, to estimate how much a species contributes. Mathematical models can then test whether removing a species would produce the changes observed. Each method has limitations, and agreement among several approaches is usually more convincing than any single study.",
        soal: [
          {
            t: 'Why did Paine choose the term keystone?',
            o: [
              'Because the species lives inside stone arches',
              'Because the species holds other species in place, like the central stone of an arch',
              'Because the species is found mainly on rocks',
              'Because the species is very heavy'
            ],
            a: 'Because the species holds other species in place, like the central stone of an arch',
            alasan: 'Paragraf A: istilah diambil dari batu pusat lengkung yang menahan batu lain.'
          },
          {
            t: 'What happened to the shore when researchers removed the starfish?',
            o: [
              'Algae and small animals increased',
              'Mussels spread and crowded out other organisms, so diversity fell',
              'The mussels disappeared',
              'New starfish arrived quickly'
            ],
            a: 'Mussels spread and crowded out other organisms, so diversity fell',
            alasan:
              'Paragraf A: kerang menyebar dan menyingkirkan alga serta hewan kecil, keanekaragaman turun.'
          },
          {
            t: 'What concern did some ecologists have about the term?',
            o: [
              'It was applied too loosely to many species',
              'The starfish was not a predator',
              'The experiments were too expensive',
              'Keystone species do not exist'
            ],
            a: 'It was applied too loosely to many species',
            alasan: 'Paragraf B: label itu dipakai terlalu longgar.'
          },
          {
            t: 'According to the passage, why may a predator be unimportant in some habitats?',
            o: [
              'Its prey has many alternative hosts',
              'It cannot catch its prey',
              'The habitat has no prey at all',
              'It eats only plants'
            ],
            a: 'Its prey has many alternative hosts',
            alasan: 'Paragraf B: di habitat tertentu mangsanya punya banyak inang alternatif.'
          },
          {
            t: "What did later researchers propose for measuring a species' effect?",
            o: [
              'Measuring how abundant the species is',
              'Comparing ecosystems with and without the species',
              'Removing all predators',
              'Counting plant species'
            ],
            a: 'Comparing ecosystems with and without the species',
            alasan: 'Paragraf B: membandingkan ekosistem dengan dan tanpa spesies tersebut.'
          },
          {
            t: 'How do beavers change the landscape?',
            o: [
              'By digging underground tunnels',
              'By felling trees and building dams that create ponds and wetlands',
              'By eating all the fish',
              'By planting new forests'
            ],
            a: 'By felling trees and building dams that create ponds and wetlands',
            alasan: 'Paragraf C: berang-berang menebang pohon dan membangun bendungan.'
          },
          {
            t: 'What happened when beaver populations declined?',
            o: [
              'Streams became deeper and slower',
              'Many streams became shallower and faster, and some wetlands dried out',
              'Fish populations increased',
              'Trees grew more quickly'
            ],
            a: 'Many streams became shallower and faster, and some wetlands dried out',
            alasan: 'Paragraf C: sungai menjadi dangkal dan cepat, sebagian lahan basah mengering.'
          },
          {
            t: 'Why can certain trees be described as keystone species?',
            o: [
              'They produce crops that feed animals when other food is scarce',
              'They are the tallest trees in the forest',
              'They grow only in deserts',
              'They do not produce fruit'
            ],
            a: 'They produce crops that feed animals when other food is scarce',
            alasan: 'Paragraf D: pohon menghasilkan buah saat makanan lain langka.'
          },
          {
            t: 'What risk does the passage mention about focusing on one keystone species?',
            o: [
              'It is always too expensive',
              'It distracts attention from threats affecting the whole ecosystem',
              'It makes all species disappear',
              'It is illegal in most countries'
            ],
            a: 'It distracts attention from threats affecting the whole ecosystem',
            alasan:
              'Paragraf E: fokus pada satu spesies bisa mengalihkan perhatian dari ancaman yang lebih luas.'
          },
          {
            t: 'What is the main idea of paragraph F?',
            o: [
              'Keystone species form a fixed list',
              'Human activity can turn ordinary species into keystones, so the concept describes how a community holds together',
              'Invasive species are always harmful',
              'Fish stocks are unimportant'
            ],
            a: 'Human activity can turn ordinary species into keystones, so the concept describes how a community holds together',
            alasan:
              'Paragraf F: konsep ini menggambarkan bagaimana komunitas tetap utuh, dan manusia bisa mengubah peran spesies.'
          },
          {
            t: 'What does the sea otter example illustrate?',
            o: [
              'A species can affect others indirectly through a chain of species',
              'Otters only eat fish',
              'Kelp grows faster without animals',
              'Urchins are harmless to forests'
            ],
            a: 'A species can affect others indirectly through a chain of species',
            alasan: 'Paragraf G: pengaruh berjalan melalui rantai spesies.'
          },
          {
            t: 'Why do researchers combine several methods?',
            o: [
              'Large-scale experiments are rarely possible, so several approaches are used',
              'Historical records are always wrong',
              'Models replace field work entirely',
              'Catch data show that fish do not matter'
            ],
            a: 'Large-scale experiments are rarely possible, so several approaches are used',
            alasan: 'Paragraf H: eksperimen skala besar jarang mungkin, jadi beberapa pendekatan dipakai.'
          }
        ]
      },
      {
        judul: 'Urban Heat Islands',
        teks: 'Cities are often several degrees warmer than the surrounding countryside, a phenomenon known as the urban heat island effect. The difference is most noticeable at night, when the countryside cools quickly while built-up areas release the heat they absorbed during the day. Dark roofs, asphalt roads, and dense buildings all store heat, and narrow streets trap warm air, reducing the flow that would otherwise carry heat away.\nResearchers measure the effect in several ways. Surface temperatures can be recorded from satellites, which reveal large differences between neighbourhoods within a single city. Air temperatures, by contrast, are usually measured at street level using sensors placed on lampposts or in parks. The two measures often disagree: a rooftop may be far hotter than the air a pedestrian breathes, so studies that rely on only one method may give a misleading picture of human exposure.\nThe consequences extend beyond discomfort. Higher temperatures increase energy demand for air conditioning, which in turn can raise emissions from power plants. During heatwaves, hospitals often see rising numbers of patients with heat-related illnesses, and the risk is greatest for elderly residents and those without air conditioning. Because the effect is unevenly distributed, the poorest neighbourhoods, which often have the fewest trees and the most paved surfaces, tend to experience the strongest heat.\nPlanners have several tools to reduce the effect. Cool roofs, painted in pale colours or covered with reflective materials, reflect more sunlight than dark surfaces. Urban trees provide shade and release water vapour through their leaves, a process that lowers the surrounding air temperature. Green roofs and permeable pavements can also reduce heat, though their benefits depend on maintenance and on how much water is available for irrigation.\nEvaluating these measures is not simple. A cool roof may lower indoor temperatures in one building but have little effect on a whole district if neighbouring buildings remain hot. Some studies also suggest that dense tree planting can reduce air movement in narrow streets, which may partly offset its cooling effect. For this reason, many researchers argue that interventions should be tested at the neighbourhood scale, with temperature and health outcomes monitored over several years.\nA further complication is climate change itself. As global temperatures rise, cities that already suffer from heat islands may face hotter summers and more frequent heatwaves, so the combined effect could be considerably worse than either factor alone. Planners therefore increasingly treat the urban heat island not as a fixed feature of the city but as a problem that changes with both local decisions and the wider climate.\nGreen spaces deserve particular attention because their effect extends beyond the park boundary. A large park can lower the temperature of nearby streets by several degrees during the day, and the cooler air can drift into adjacent neighbourhoods on a light breeze. Water features add to this effect, since evaporation absorbs heat. However, a park that is poorly designed, with no shade and large expanses of dry lawn, may offer little relief. For this reason, planners now pay attention to the layout of vegetation as well as its size.\nPublic information is also part of the response. Cities have begun issuing heat warnings and opening cooling centres, usually public libraries or community halls, when temperatures exceed a threshold. The success of these programmes depends on whether residents know about them and can reach them. Studies of past heatwaves suggest that many people who died were socially isolated, which is why some cities now check on vulnerable residents by telephone during extreme weather.\nSome researchers have also questioned whether cool materials are the best use of limited budgets. Replacing a roof costs money, and its benefits accrue mainly to the building owner, while the cooling of a street depends on many roofs changing together. Municipalities have therefore experimented with subsidies and building codes that encourage cooler materials across an entire district rather than in isolated projects.',
        soal: [
          {
            t: 'What is the urban heat island effect?',
            o: [
              'A cooling of cities at night',
              'The tendency of built-up areas to be warmer than the surrounding countryside',
              'Heat moving from the countryside into cities',
              'Air movement between cities'
            ],
            a: 'The tendency of built-up areas to be warmer than the surrounding countryside',
            alasan: 'Paragraf A: kawasan terbangun lebih hangat daripada sekitarnya.'
          },
          {
            t: 'When is the difference most noticeable?',
            o: [
              'At midday',
              'At night, when built-up areas release stored heat',
              'During winter only',
              'Only near rivers'
            ],
            a: 'At night, when built-up areas release stored heat',
            alasan: 'Paragraf A: perbedaan paling terasa di malam hari.'
          },
          {
            t: 'Why do satellite and street-level measurements disagree?',
            o: [
              'Satellites are always wrong',
              'Rooftops can be far hotter than the air people breathe',
              'Street sensors measure only rainfall',
              'They measure different cities'
            ],
            a: 'Rooftops can be far hotter than the air people breathe',
            alasan: 'Paragraf B: atap bisa jauh lebih panas daripada udara yang dihirup pejalan kaki.'
          },
          {
            t: 'According to the passage, who is most at risk during heatwaves?',
            o: [
              'Children who play outdoors',
              'Elderly residents and people without air conditioning',
              'Office workers',
              'Drivers'
            ],
            a: 'Elderly residents and people without air conditioning',
            alasan: 'Paragraf C: lansia dan orang tanpa pendingin berisiko paling tinggi.'
          },
          {
            t: 'Why do poorer neighbourhoods often experience stronger heat?',
            o: [
              'They have more trees',
              'They have fewer trees and more paved surfaces',
              'They are closer to rivers',
              'They use more air conditioning'
            ],
            a: 'They have fewer trees and more paved surfaces',
            alasan: 'Paragraf C: sedikit pohon dan banyak permukaan beraspal.'
          },
          {
            t: 'How do cool roofs reduce heat?',
            o: [
              'By absorbing more sunlight',
              'By reflecting more sunlight than dark surfaces',
              'By releasing water vapour',
              'By trapping warm air'
            ],
            a: 'By reflecting more sunlight than dark surfaces',
            alasan: 'Paragraf D: atap terang memantulkan lebih banyak cahaya matahari.'
          },
          {
            t: 'Which drawback of dense tree planting is mentioned?',
            o: [
              'It reduces air movement in narrow streets',
              'It increases rainfall',
              'It is too expensive',
              'It attracts insects'
            ],
            a: 'It reduces air movement in narrow streets',
            alasan: 'Paragraf E: penanaman pohon yang padat dapat mengurangi aliran udara di jalan sempit.'
          },
          {
            t: 'Why might a cool roof have limited effect on a district?',
            o: [
              'It may lower temperatures in one building, but neighbouring hot buildings still heat the area',
              'It only works in winter',
              'It increases energy use',
              'It cannot be painted'
            ],
            a: 'It may lower temperatures in one building, but neighbouring hot buildings still heat the area',
            alasan: 'Paragraf E: pengaruhnya terbatas bila bangunan di sekitarnya tetap panas.'
          },
          {
            t: 'What do many researchers recommend for testing interventions?',
            o: [
              'Testing in a single building',
              'Testing at neighbourhood scale and monitoring for several years',
              'Stopping all measurements',
              'Relying only on satellite data'
            ],
            a: 'Testing at neighbourhood scale and monitoring for several years',
            alasan: 'Paragraf E: uji di skala lingkungan dan pantau beberapa tahun.'
          },
          {
            t: 'How does climate change affect the heat island problem?',
            o: [
              'It makes the problem disappear',
              'It may make heat islands worse, with hotter summers and more heatwaves',
              'It has no effect',
              'It reduces the number of cities'
            ],
            a: 'It may make heat islands worse, with hotter summers and more heatwaves',
            alasan: 'Paragraf F: perubahan iklim dapat memperburuk pulau panas.'
          },
          {
            t: 'What makes a large park useful for cooling?',
            o: [
              'It lowers temperatures in nearby streets, and cooler air can spread into neighbourhoods',
              'It removes the need for trees',
              'It prevents all rainfall',
              'It stops the wind completely'
            ],
            a: 'It lowers temperatures in nearby streets, and cooler air can spread into neighbourhoods',
            alasan: 'Paragraf G: taman besar menurunkan suhu jalan terdekat.'
          },
          {
            t: 'According to the passage, what makes some heatwave deaths more likely?',
            o: [
              'Social isolation of those affected',
              'Living near rivers',
              'Owning a car',
              'Working in offices'
            ],
            a: 'Social isolation of those affected',
            alasan: 'Paragraf H: korban sering terisolasi secara sosial.'
          },
          {
            t: 'Why might the benefits of cool roofs be limited for a single owner?',
            o: [
              'Street cooling depends on many roofs changing together',
              'Cool roofs increase energy use',
              'Roofs cannot be replaced',
              'Owners never pay for roofs'
            ],
            a: 'Street cooling depends on many roofs changing together',
            alasan: 'Paragraf I: pendinginan jalan bergantung pada banyak atap yang berubah bersama.'
          }
        ]
      }
    ],
    menyimak: [
      {
        judul: 'Lecture: Soil Erosion',
        skrip:
          "Today we'll discuss soil erosion, which is one of the most serious problems facing agriculture. Erosion happens when wind or water removes the top layer of soil, which is the most fertile part, containing most of the organic matter that plants need. Once that layer is lost, the remaining soil is poorer and holds less water, so yields fall and farmers must use more fertiliser. On steep slopes, rain can wash away soil in just a few storms, especially after a dry season, when the ground is hard and cannot absorb water quickly. Farmers reduce erosion in several ways. One common method is planting cover crops during the months when the main crop is not growing, because their roots hold the soil in place. Another is building terraces, which are flat steps cut into hills, since they slow the flow of water and give it time to soak into the ground. Finally, leaving crop residue on the field protects the surface from the impact of rain. None of these methods is perfect, but together they can greatly reduce losses.",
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
              'It is the most fertile part, with most of the organic matter plants need',
              'It is the heaviest part',
              'It contains no water',
              'Farmers remove it'
            ],
            a: 'It is the most fertile part, with most of the organic matter plants need',
            alasan: 'Lapisan atas paling subur dan kaya bahan organik.'
          },
          {
            t: 'What happens after the top layer is lost?',
            o: [
              'The soil holds less water and yields fall',
              'The soil becomes heavier',
              'Plants grow faster',
              'Rain stops'
            ],
            a: 'The soil holds less water and yields fall',
            alasan: 'Tanah yang tersisa lebih miskin dan menahan air lebih sedikit.'
          },
          {
            t: 'Why do steep slopes lose soil quickly after a dry season?',
            o: [
              'The hard ground absorbs water slowly',
              'There are no plants on slopes',
              'Wind stops blowing',
              'The soil is too wet'
            ],
            a: 'The hard ground absorbs water slowly',
            alasan: 'Tanah yang keras setelah kemarau sulit menyerap air.'
          },
          {
            t: 'What do cover crops do?',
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
              'Flat steps cut into hills',
              'Deep holes dug in the ground',
              'Tall walls built by rivers',
              'Rows of cover crops'
            ],
            a: 'Flat steps cut into hills',
            alasan: 'Teras adalah anak tangga datar di lereng.'
          }
        ]
      }
    ]
  },
  testdaf: {
    membaca: [
      {
        judul: 'Mehrsprachige Studiengänge',
        teks: 'Die Zahl der englischsprachigen Studiengänge an deutschen Hochschulen ist in den vergangenen zwanzig Jahren deutlich gestiegen. Für die Hochschulen bietet dieses Angebot mehrere Vorteile. Es erleichtert die Gewinnung internationaler Studierender, die oft erst dann eine Hochschule wählen, wenn sie das Studium in einer Sprache absolvieren können, die sie bereits beherrschen. Außerdem stärkt es die Position der Hochschule in internationalen Rankings, in denen die Zahl ausländischer Studierender und Lehrender als Indikator gilt.\nDennoch ist die Entwicklung umstritten. Kritiker weisen darauf hin, dass sich die Fachsprache in manchen Disziplinen nur dann präzise entwickeln kann, wenn sie in der Forschung und in der Lehre gleichermaßen gepflegt wird. Sie befürchten, dass Begriffe, die in der Muttersprache entstanden sind, verloren gehen, wenn Lehrveranstaltungen konsequent auf Englisch stattfinden. Diese Sorge bezieht sich vor allem auf die Geistes- und Sozialwissenschaften, in denen Begriffe oft eng mit einer bestimmten Tradition verbunden sind.\nEine Untersuchung an drei Universitäten mit jeweils mehreren englischsprachigen Studiengängen bietet hierzu einige Anhaltspunkte. Die Autorinnen verglichen Seminarprotokolle und Prüfungsleistungen von Studierenden, die einen Teil ihres Studiums auf Englisch absolvierten, mit denen einer Vergleichsgruppe in deutscher Sprache. Sie stellten fest, dass die Prüfungsnoten kaum voneinander abwichen. Auffällig war jedoch, dass sich die Studierenden in englischsprachigen Seminaren seltener mündlich einbrachten. Die Autorinnen führen dies weniger auf fehlendes Interesse zurück als auf die Hemmschwelle, in einer Fremdsprache Fragen zu stellen, insbesondere wenn sie komplexe fachliche Argumente betreffen.\nAus diesen Befunden ziehen die Autorinnen einen praktischen Schluss. Sie empfehlen, englischsprachige Seminare mit sprachlichen Hilfen zu begleiten, etwa mit Glossaren zentraler Fachbegriffe, vorbereitenden Gesprächsrunden und der Möglichkeit, Fragen schriftlich zu stellen. Eine bloße Übersetzung der Lehrmaterialien reiche dagegen nicht aus. Ob solche Maßnahmen die Teilnahme dauerhaft verbessern, lässt sich nach Ansicht der Autorinnen noch nicht beurteilen, da die Untersuchung nur einen Zeitraum von einem Studienjahr umfasste.\nEin weiterer Einwand betrifft die Auswahl der Studierenden. Wer ein Studium in englischer Sprache aufnimmt, muss häufig einen Sprachnachweis vorlegen, der jedoch nicht immer etwas darüber aussagt, ob jemand Fachtexte verstehen kann. Die Hochschulen reagieren darauf unterschiedlich: Einige verlangen einen Test mit fachbezogenen Aufgaben, andere akzeptieren allgemeine Zertifikate. Nach Angaben einer Hochschulverwaltung ging die Zahl der Studienabbrüche im ersten Semester zurück, nachdem fachbezogene Tests eingeführt worden waren. Vergleichbare Daten aus anderen Hochschulen fehlen bislang.\nAuch die Finanzierung spielt eine Rolle. Programme in englischer Sprache ziehen häufig Studierende aus dem Ausland an, die einen größeren Teil ihrer Kosten selbst tragen. Ob die Einnahmen tatsächlich in die Verbesserung der Lehre fließen, ist aus den vorliegenden Daten nicht ersichtlich. Dennoch betonen mehrere Hochschulleitungen, dass die Programme ohne zusätzliche Mittel kaum tragfähig wären.\nSchließlich wird häufig übersehen, wie die Studierenden selbst die Lage einschätzen. In einer Umfrage gaben viele an, dass sie zu Beginn des Studiums kaum Fachbegriffe auf Englisch kannten, sich nach einem Jahr aber sicherer fühlten. Gleichzeitig wünschten sich viele zusätzliche Sprachkurse, die auf ihr Fach zugeschnitten sind. Die Autorinnen sehen darin einen Hinweis, dass Sprachförderung nicht als Nebensache gelten sollte.\nZudem zeigt sich, dass die Qualität der Lehre nicht allein von der Unterrichtssprache abhängt. Entscheidend sind auch die Betreuung, die Verfügbarkeit von Materialien und die Möglichkeit, Fragen in Sprechstunden zu klären. Die Autorinnen stellten fest, dass Lehrende, die regelmäßig Feedback einholten, die Teilnahme deutlich steigern konnten. Ob dieser Effekt auch in großen Kursen auftritt, haben sie allerdings nicht untersucht.',
        soal: [
          {
            t: 'Die Zahl englischsprachiger Studiengänge ist in den letzten zwanzig Jahren gestiegen.',
            tipe: 'tfng',
            a: 'T',
            alasan: 'Teks: deutlich gestiegen.'
          },
          {
            t: 'Die Prüfungsnoten der beiden Gruppen unterschieden sich deutlich.',
            tipe: 'tfng',
            a: 'F',
            alasan: 'Teks: die Noten wichen kaum voneinander ab.'
          },
          {
            t: 'Die Studierenden in englischsprachigen Seminaren stellten seltener Fragen.',
            tipe: 'tfng',
            a: 'T',
            alasan: 'Teks: sie brachten sich seltener mündlich ein.'
          },
          {
            t: 'Die Autorinnen halten mangelndes Interesse für den Hauptgrund.',
            tipe: 'tfng',
            a: 'F',
            alasan: 'Teks: sie führen es auf die Hemmschwelle zurück, nicht auf Desinteresse.'
          },
          {
            t: 'Die Untersuchung wurde über mehrere Jahre hinweg durchgeführt.',
            tipe: 'tfng',
            a: 'F',
            alasan: 'Teks: nur über einen Zeitraum von einem Studienjahr.'
          },
          {
            t: 'Die Autorinnen nennen die Kosten solcher Sprachhilfen.',
            tipe: 'tfng',
            a: 'NG',
            alasan: 'Teks: Kosten werden nicht erwähnt.'
          },
          {
            t: 'Die Hochschulen verlangen alle denselben Sprachnachweis.',
            tipe: 'tfng',
            a: 'F',
            alasan:
              'Teks, Absatz 3: Manche verlangen einen fachbezogenen Test, andere akzeptieren allgemeine Zertifikate.'
          },
          {
            t: 'Nach der Einführung fachbezogener Tests brachen weniger Studierende das erste Semester ab.',
            tipe: 'tfng',
            a: 'T',
            alasan: 'Teks, Absatz 3: Die Zahl der Studienabbrüche ging zurück.'
          },
          {
            t: 'Die Einnahmen aus den Programmen werden nachweislich für die Lehre verwendet.',
            tipe: 'tfng',
            a: 'NG',
            alasan:
              'Teks, Absatz 4: Ob die Einnahmen in die Lehre fließen, ist aus den Daten nicht ersichtlich.'
          },
          {
            t: 'Die Studierenden fühlten sich nach einem Jahr sicherer.',
            tipe: 'tfng',
            a: 'T',
            alasan: 'Teks, Absatz 5: sie fühlten sich nach einem Jahr aber sicherer.'
          },
          {
            t: 'Die Umfrage zeigt, dass die Studierenden keine Sprachkurse wollten.',
            tipe: 'tfng',
            a: 'F',
            alasan: 'Teks, Absatz 5: viele wünschten sich zusätzliche Sprachkurse.'
          },
          {
            t: 'Die Studierenden forderten niedrigere Studiengebühren.',
            tipe: 'tfng',
            a: 'NG',
            alasan: 'Teks, Absatz 5: Studiengebühren werden nicht erwähnt.'
          },
          {
            t: 'Die Qualität der Lehre hängt allein von der Unterrichtssprache ab.',
            tipe: 'tfng',
            a: 'F',
            alasan: 'Teks, Absatz 6: Die Qualität hängt nicht allein von der Sprache ab.'
          },
          {
            t: 'Lehrende, die Feedback einholten, konnten die Teilnahme steigern.',
            tipe: 'tfng',
            a: 'T',
            alasan: 'Teks, Absatz 6: Die Teilnahme ließ sich deutlich steigern.'
          },
          {
            t: 'Der Effekt wurde auch in großen Kursen untersucht.',
            tipe: 'tfng',
            a: 'F',
            alasan: 'Teks, Absatz 6: Ob der Effekt in großen Kursen auftritt, wurde nicht untersucht.'
          }
        ]
      },
      {
        judul: 'Kommentar: Die Stadt der kurzen Wege',
        teks: 'Wer heute durch die Innenstadt einer mittelgroßen Stadt geht, erlebt einen eigentümlichen Widerspruch. Die Gehwege sind eng, die Straßen dagegen breit und für den Autoverkehr großzügig angelegt. Seit Jahren diskutieren Stadtplaner darüber, wie sich dieses Verhältnis umkehren lässt. Die Idee der sogenannten Stadt der kurzen Wege verspricht dabei Antworten: Wohnen, Arbeiten, Einkaufen und Freizeit sollen in der Nähe liegen, sodass viele Alltagswege zu Fuß oder mit dem Rad zurückgelegt werden können.\nDie Stadtverwaltung hat sich nun auf einen Plan verständigt, der genau diesen Gedanken aufgreift. Vorgesehen sind verkehrsberuhigte Zonen in den Wohnvierteln, schmale Fahrspuren zugunsten breiterer Radwege sowie mehr Sitzbänke und Bäume entlang der Hauptstraßen. Ein Teil der bisherigen Parkplätze soll in Grünflächen umgewandelt werden. Kritiker bemängeln, dass der Plan keine verbindlichen Zeitziele enthalte, und verweisen darauf, dass die Stadt in den vergangenen Jahren bereits mehrere Konzepte angekündigt, aber nur teilweise umgesetzt habe.\nBefürworter halten dagegen, dass gerade die Abkehr vom Auto der Schlüssel zu mehr Lebensqualität sei. Eine Auswertung der Verkehrszählungen in vergleichbaren Städten zeigt, dass Quartiere mit verkehrsberuhigten Straßen oft eine geringere Lärmbelastung und mehr Aufenthaltsqualität aufweisen. Ob sich diese Erfahrungen übertragen lassen, hängt allerdings von der Lage und der Dichte der Stadt ab. In dünn besiedelten Randgebieten, so die Einschätzung mehrerer Verkehrsforscher, bleibt das Auto häufig unverzichtbar.\nFür die Anwohnerinnen und Anwohner selbst ist die Frage vor allem praktisch. Wer seinen Wocheneinkauf erledigt, ein Kind zur Schule bringt oder einen Handwerker benötigt, braucht eine verlässliche Alternative zum Auto. Deshalb plädieren viele Initiativen dafür, den Umbau nicht allein über Verbote, sondern über bessere Angebote zu organisieren. Ob der Plan am Ende hält, was er verspricht, wird sich erst zeigen, wenn die ersten Straßen umgebaut sind und die Ergebnisse gemessen werden können.\nEin Argument der Gegner betrifft den Lieferverkehr. Viele kleine Geschäfte in den Wohnvierteln werden über Nacht und am frühen Morgen beliefert, und ohne ausreichend Platz für Lieferfahrzeuge entstehen Konflikte mit Radfahrern und Fußgängern. Die Verwaltung plant deshalb Ladezonen, die nur zu bestimmten Zeiten genutzt werden dürfen. Ob diese Regelung in der Praxis funktioniert, hängt nach Ansicht der Händlerverbände davon ab, wie streng sie kontrolliert wird.\nDie Erfahrung anderer Städte zeigt, dass Veränderungen dieser Art nur dann Zustimmung finden, wenn die Betroffenen früh einbezogen werden. In einer Stadt mit ähnlicher Größe fanden mehrere Bürgerversammlungen statt, bevor der Plan beschlossen wurde. Dort wurde die Idee der verkehrsberuhigten Straßen anfangs deutlich kritischer gesehen als später. Ob sich dieser Wandel auch hier einstellt, bleibt abzuwarten.\nAm Ende des Plans steht ein Punkt, der besonders umstritten ist: die Frage, wie viele Parkplätze tatsächlich wegfallen sollen. Während die Verwaltung von rund einem Fünftel der bisherigen Stellplätze spricht, rechnen Anwohnerverbände mit deutlich mehr. Beide Seiten stützen sich auf dieselbe Zählung, deuten sie aber unterschiedlich. Eine unabhängige Prüfung ist bislang nicht vorgesehen.\nSchließlich lohnt ein Blick auf die Kosten. Die Umgestaltung der Straßen soll nach Angaben der Verwaltung rund zwei Jahre dauern und aus dem städtischen Haushalt finanziert werden. Ob zusätzliche Mittel vom Land kommen, ist noch offen. Ein Teil der Anwohner fordert, die Ausgaben auf die ersten drei Straßen zu beschränken, um die Wirkung vorab zu prüfen. Die Verwaltung hält dagegen, dass ein Teilausbau die Wirkung verfälsche, weil das Netz der Radwege nur im Zusammenhang funktioniere.',
        soal: [
          {
            t: 'Was ist das Hauptziel der Idee der Stadt der kurzen Wege?',
            o: [
              'Mehr Autos in der Innenstadt',
              'Alltagswege in der Nähe, zu Fuß oder mit dem Rad',
              'Längere Pendelzeiten',
              'Mehr Einkaufszentren am Stadtrand'
            ],
            a: 'Alltagswege in der Nähe, zu Fuß oder mit dem Rad',
            alasan:
              'Teks, Absatz 1: Alltagswege sollen kurz sein und zu Fuß oder mit dem Rad zurückgelegt werden.'
          },
          {
            t: 'Was gehört nicht zum Plan der Stadtverwaltung?',
            o: [
              'Verkehrsberuhigte Zonen',
              'Ein neuer Autobahnanschluss',
              'Mehr Bäume entlang der Hauptstraßen',
              'Breitere Radwege'
            ],
            a: 'Ein neuer Autobahnanschluss',
            alasan: 'Teks, Absatz 2: Autobahnanschluss wird nicht genannt.'
          },
          {
            t: 'Was bemängeln Kritiker am Plan?',
            o: [
              'Der Plan ist zu teuer',
              'Der Plan nennt keine verbindlichen Zeitziele',
              'Der Plan betrifft nur Radfahrer',
              'Der Plan wurde nicht veröffentlicht'
            ],
            a: 'Der Plan nennt keine verbindlichen Zeitziele',
            alasan: 'Teks, Absatz 2: fehlende verbindliche Zeitziele.'
          },
          {
            t: 'Was zeigt die Auswertung der Verkehrszählungen?',
            o: [
              'Dass Autos in verkehrsberuhigten Quartieren häufiger sind',
              'Dass verkehrsberuhigte Quartiere oft weniger Lärm haben',
              'Dass Radwege unbeliebt sind',
              'Dass die Stadt schrumpft'
            ],
            a: 'Dass verkehrsberuhigte Quartiere oft weniger Lärm haben',
            alasan: 'Teks, Absatz 3: geringere Lärmbelastung.'
          },
          {
            t: 'Warum ist das Auto laut Verkehrsforschern in Randgebieten häufig unverzichtbar?',
            o: [
              'Weil es dort keine Straßen gibt',
              'Weil die Gebiete dünn besiedelt sind',
              'Weil Busse dort nicht fahren dürfen',
              'Weil Radwege verboten sind'
            ],
            a: 'Weil die Gebiete dünn besiedelt sind',
            alasan: 'Teks, Absatz 3: dünn besiedelte Randgebiete.'
          },
          {
            t: 'Was wird über die Lieferfahrzeuge gesagt?',
            o: [
              'Sie stören Radfahrer und Fußgänger, wenn der Platz fehlt',
              'Sie sind in der Stadt verboten',
              'Sie werden von der Verwaltung finanziert',
              'Sie fahren nur am Wochenende'
            ],
            a: 'Sie stören Radfahrer und Fußgänger, wenn der Platz fehlt',
            alasan: 'Teks, Absatz 4: Konflikte mit Radfahrern und Fußgängern ohne ausreichend Platz.'
          },
          {
            t: 'Was zeigt die Erfahrung einer vergleichbaren Stadt?',
            o: [
              'Die Idee wurde anfangs kritischer gesehen als später, nachdem Bürger beteiligt wurden',
              'Der Plan wurde ohne Bürgerversammlung beschlossen',
              'Die Idee wurde sofort begeistert aufgenommen',
              'Die Stadt hat den Plan abgelehnt'
            ],
            a: 'Die Idee wurde anfangs kritischer gesehen als später, nachdem Bürger beteiligt wurden',
            alasan: 'Teks, Absatz 5: Bürgerversammlungen, dan kritik awal yang kemudian berkurang.'
          },
          {
            t: 'Worüber gibt es Streit?',
            o: [
              'Wie viele Parkplätze wegfallen sollen',
              'Ob es Bäume gibt',
              'Wer den Plan geschrieben hat',
              'Welche Farbe die Radwege haben'
            ],
            a: 'Wie viele Parkplätze wegfallen sollen',
            alasan: 'Teks, Absatz 6: Verwaltung dan Anwohner tidak sepakat soal jumlah parkir yang hilang.'
          },
          {
            t: 'Was ist bislang nicht vorgesehen?',
            o: [
              'Eine unabhängige Prüfung',
              'Eine Bürgerversammlung',
              'Ein Zeitplan mit Jahreszahlen',
              'Mehr Sitzbänke'
            ],
            a: 'Eine unabhängige Prüfung',
            alasan: 'Teks, Absatz 6: Eine unabhängige Prüfung ist bislang nicht vorgesehen.'
          },
          {
            t: 'Wie lange soll die Umgestaltung nach Angaben der Verwaltung dauern?',
            o: ['Rund zwei Jahre', 'Rund sechs Monate', 'Zehn Jahre', 'Eine Woche'],
            a: 'Rund zwei Jahre',
            alasan: 'Teks, Absatz 6: Die Umgestaltung soll rund zwei Jahre dauern.'
          },
          {
            t: 'Was fordert ein Teil der Anwohner?',
            o: [
              'Die Ausgaben auf die ersten drei Straßen zu beschränken',
              'Den Plan vollständig zu stoppen',
              'Mehr Parkplätze zu bauen',
              'Die Kosten zu verdoppeln'
            ],
            a: 'Die Ausgaben auf die ersten drei Straßen zu beschränken',
            alasan: 'Teks, Absatz 6: Anwohner wollen die Ausgaben auf drei Straßen beschränken.'
          }
        ]
      }
    ],
    menyimak: [
      {
        judul: 'Vortrag: Lernen mit Podcasts',
        skrip:
          'Guten Tag, meine Damen und Herren. In meinem Vortrag geht es um Podcasts als Lernmittel, ein Thema, das in den letzten Jahren stark an Bedeutung gewonnen hat. Eine Befragung mit 400 Studierenden an unserer Hochschule zeigte, dass zwei Drittel Podcasts mindestens einmal pro Woche hören, meist unterwegs, auf dem Weg zur Uni oder beim Sport. Besonders beliebt sind kurze Folgen von höchstens zwanzig Minuten. Die Befragten nannten vor allem zwei Gründe: Die Inhalte lassen sich gut mit anderen Aufgaben verbinden, und die Beiträge erklären komplizierte Sachverhalte oft verständlich. Allerdings lernen viele Studierende nur oberflächlich, wenn sie nebenbei hören. Die Forschung zeigt, dass sich Inhalte deutlich besser behalten lassen, wenn man während des Hörens Notizen macht. Deshalb empfehle ich, Podcasts nicht einfach im Hintergrund laufen zu lassen, sondern gezielt mit Notizen zu verbinden. Konkret heißt das: Man sollte eine Folge in Abschnitte teilen, nach jedem Abschnitt kurz pausieren und mit eigenen Worten wiedergeben, was man gehört hat. Unsere Befragung zeigte außerdem, dass Studierende, die für Podcasts eine feste Zeit einplanen, ihre Notizen seltener verlieren, weil sie alle Materialien an einem Ort sammeln. Ein Nachteil bleibt allerdings: Podcasts eignen sich schlecht für Inhalte mit vielen Formeln, Tabellen oder Abbildungen. Für solche Themen empfehle ich, zusätzlich ein Lehrbuch oder Skript heranzuziehen. Mein Fazit lautet daher: Podcasts ergänzen das Lernen sinnvoll, ersetzen aber nicht die gründliche Arbeit mit dem Text. Zum Schluss noch ein Hinweis zur Auswahl. Nicht jeder Podcast eignet sich gleich gut, denn manche Beiträge sind eher Unterhaltung als Information. Studierende sollten deshalb auf Quellen achten, etwa auf Angaben zu den Autorinnen oder auf Verweise zu Studien. Ein Beispiel aus unserem Fachbereich zeigt, wie das funktionieren kann. Eine Studentin im dritten Semester hörte jeden Abend eine Folge zur Statistik, während sie kochte. Danach schrieb sie nur drei Stichworte auf, und in der Klausur fiel ihr vieles nicht mehr ein. Erst als sie begann, nach jeder Folge zehn Minuten lang die wichtigsten Punkte zusammenzufassen und einen Begriff zu erklären, verbesserten sich ihre Ergebnisse deutlich. Das Beispiel ist natürlich nur eine Einzelerfahrung, doch es passt zu den Ergebnissen der Befragung. Für die Planung empfehle ich drei einfache Schritte. Erstens: Vor dem Hören das Thema der Folge festlegen und die Frage notieren, auf die man eine Antwort sucht. Zweitens: Während des Hörens nur Stichworte schreiben und keine ganzen Sätze. Drittens: Nach dem Hören eine Minute lang die Hauptidee in einem Satz formulieren. Wer diese drei Schritte regelmäßig macht, nutzt Podcasts als echtes Lernmittel und nicht nur als Hintergrundgeräusch.',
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
            t: 'Podcastfolgen sollten höchstens ____ Minuten lang sein.',
            tipe: 'isi',
            a: 'zwanzig',
            terima: ['20'],
            alasan: 'Vortragender: höchstens zwanzig Minuten.'
          },
          {
            t: 'Ein Grund für die Beliebtheit: Die Inhalte lassen sich gut mit anderen ____ verbinden.',
            tipe: 'isi',
            a: 'Aufgaben',
            terima: ['Tätigkeiten'],
            alasan: 'Vortragender: gut mit anderen Aufgaben verbinden.'
          },
          {
            t: 'Der Vortragende empfiehlt, beim Hören ____ zu machen.',
            tipe: 'isi',
            a: 'Notizen',
            terima: ['notizen'],
            alasan: 'Vortragender: mit Notizen verbinden.'
          },
          {
            t: 'Nach jedem Abschnitt sollten die Studierenden kurz ____.',
            tipe: 'isi',
            a: 'pausieren',
            terima: ['pause', 'eine Pause machen'],
            alasan: 'Vortragender: nach jedem Abschnitt kurz pausieren.'
          },
          {
            t: 'Für Themen mit vielen Formeln, ____ oder Abbildungen eignen sich Podcasts schlecht.',
            tipe: 'isi',
            a: 'Tabellen',
            terima: ['Tabelle'],
            alasan: 'Vortragender: Formeln, Tabellen oder Abbildungen.'
          },
          {
            t: 'Bei der Auswahl sollten Studierende auf ____ zu Studien achten.',
            tipe: 'isi',
            a: 'Verweise',
            terima: ['verweise', 'Verweis'],
            alasan: 'Vortragender: auf Verweise zu Studien achten.'
          },
          {
            t: 'Die Studentin fasste nach jeder Folge die wichtigsten ____ zusammen.',
            tipe: 'isi',
            a: 'Punkte',
            terima: ['punkte'],
            alasan: 'Vortragender: die wichtigsten Punkte zusammenfassen.'
          },
          {
            t: 'Vor dem Hören sollte man das ____ der Folge festlegen.',
            tipe: 'isi',
            a: 'Thema',
            terima: ['thema'],
            alasan: 'Vortragender: erstens das Thema festlegen.'
          },
          {
            t: 'Während des Hörens sollte man nur ____ schreiben.',
            tipe: 'isi',
            a: 'Stichworte',
            terima: ['Stichwörter', 'stichworte'],
            alasan: 'Vortragender: zweitens nur Stichworte schreiben.'
          }
        ]
      }
    ]
  },
  alpt: {
    membaca: [
      {
        judul: 'أَهَمِّيَّةُ القِرَاءَةِ',
        teks: 'تُعَدُّ القِرَاءَةُ مِنْ أَهَمِّ وَسَائِلِ تَنْمِيَةِ الفِكْرِ وَتَوْسِيعِ المَعْرِفَةِ. فَالقَارِئُ المُنْتَظِمُ يَكْتَسِبُ مُفْرَدَاتٍ جَدِيدَةً وَيُحَسِّنُ قُدْرَتَهُ عَلَى التَّعْبِيرِ. وَقَدْ أَظْهَرَتْ دِرَاسَاتٌ عِدَّةٌ أَنَّ الأَطْفَالَ الَّذِينَ يَقْرَؤُونَ مَعَ آبَائِهِمْ قَبْلَ النَّوْمِ يَتَحَسَّنُ تَحْصِيلُهُمُ الدِّرَاسِيُّ بِوُضُوحٍ.\nوَلَيْسَتِ القِرَاءَةُ مُقْتَصِرَةً عَلَى الكُتُبِ الأَدَبِيَّةِ، فَالصُّحُفُ وَالمَقَالَاتُ العِلْمِيَّةُ تُقَدِّمُ مَعْلُومَاتٍ حَدِيثَةً تُسَاعِدُ الإِنْسَانَ عَلَى فَهْمِ قَضَايَا عَصْرِهِ. كَمَا أَنَّ قِرَاءَةَ الأَخْبَارِ بِانْتِظَامٍ تُسَاعِدُ عَلَى التَّمْيِيزِ بَيْنَ المَعْلُومَةِ الصَّحِيحَةِ وَالشَّائِعَةِ.\nغَيْرَ أَنَّ القِرَاءَةَ تَحْتَاجُ إِلَى وَقْتٍ وَتَرْكِيزٍ، وَكَثِيرٌ مِنَ النَّاسِ يَجِدُونَ صُعُوبَةً فِي تَخْصِيصِ سَاعَةٍ يَوْمِيًّا لَهَا. وَيَرَى المُخْتَصُّونَ أَنَّ البَدْءَ بِكِتَابٍ قَصِيرٍ يُنَاسِبُ الاهْتِمَامَ وَالمُسْتَوَى يُسَاعِدُ عَلَى بِنَاءِ العَادَةِ تَدْرِيجِيًّا.\nوَفِي العَصْرِ الرَّقْمِيِّ تَغَيَّرَتْ عَادَاتُ القِرَاءَةِ، إِذْ يَقْرَأُ كَثِيرٌ مِنَ النَّاسِ عَلَى الشَّاشَاتِ مَقَاطِعَ قَصِيرَةً مُتَتَابِعَةً. وَيَرَى بَعْضُ البَاحِثِينَ أَنَّ هَذِهِ العَادَةَ تُضْعِفُ القُدْرَةَ عَلَى التَّرْكِيزِ الطَّوِيلِ، لِأَنَّ القَارِئَ يَنْتَقِلُ مِنْ صَفْحَةٍ إِلَى أُخْرَى دُونَ أَنْ يَتَأَمَّلَ مَا قَرَأَ.\nوَلِهَذَا يَنْصَحُ المُعَلِّمُونَ بِتَخْصِيصِ مَكَانٍ هَادِئٍ لِلْقِرَاءَةِ، وَإِبْعَادِ الهَاتِفِ عَنْهُ حَتَّى يَسْتَمْتِعَ القَارِئُ بِالنَّصِّ.\nوَمِنَ الطَّرَائِفِ أَنَّ بَعْضَ الأُسَرِ تَجْعَلُ القِرَاءَةَ جُزْءًا مِنَ الرِّحْلَاتِ، فَيَحْمِلُ كُلُّ فَرْدٍ كِتَابًا يَقْرَؤُهُ فِي الطَّرِيقِ، ثُمَّ يَتَبَادَلُونَ الآرَاءَ عِنْدَ الوُصُولِ. وَهَذِهِ العَادَةُ تُحَوِّلُ الوَقْتَ الضَّائِعَ إِلَى فُرْصَةٍ لِلتَّعَلُّمِ وَالحِوَارِ.\nوَيَخْتِمُ الكَاتِبُ بِالتَّأْكِيدِ عَلَى أَنَّ القِرَاءَةَ لَيْسَتْ تَرَفًا، بَلْ حَاجَةٌ يَوْمِيَّةٌ تَنْفَعُ الفَرْدَ وَالمُجْتَمَعَ مَعًا.',
        soal: [
          {
            t: 'ما الفكرة الرئيسة في الفقرة الأولى؟',
            o: [
              'القراءة وسيلة لتنمية الفكر وتوسيع المعرفة',
              'القراءة مضيعة للوقت',
              'الكتب الأدبية وحدها مفيدة',
              'الصحف لا تقدم معلومات'
            ],
            a: 'القراءة وسيلة لتنمية الفكر وتوسيع المعرفة',
            alasan: 'الفقرة الأولى تبدأ بأن القراءة من أهم وسائل تنمية الفكر.'
          },
          {
            t: 'ماذا أظهرت الدراسات عن الأطفال الذين يقرؤون مع آبائهم؟',
            o: [
              'يتحسن تحصيلهم الدراسي',
              'يصبحون أقل اهتماماً بالكتب',
              'يتأخرون في النوم',
              'لا يتعلمون المفردات'
            ],
            a: 'يتحسن تحصيلهم الدراسي',
            alasan: 'الفقرة الأولى: يتحسن تحصيلهم الدراسي بوضوح.'
          },
          {
            t: 'بحسب النص، ماذا تقدم الصحف والمقالات العلمية؟',
            o: [
              'معلومات حديثة تساعد على فهم قضايا العصر',
              'كتباً تحل محل الكتب كلها',
              'لا تفيد القارئ',
              'قصصاً خيالية فقط'
            ],
            a: 'معلومات حديثة تساعد على فهم قضايا العصر',
            alasan: 'الفقرة الثانية.'
          },
          {
            t: 'ما الصعوبة التي يذكرها النص؟',
            o: ['ارتفاع ثمن الكتب', 'تخصيص وقت وتركيز يومي للقراءة', 'قلة المكتبات', 'صعوبة قراءة الصحف'],
            a: 'تخصيص وقت وتركيز يومي للقراءة',
            alasan: 'الفقرة الثالثة: القراءة تحتاج إلى وقت وتركيز.'
          },
          {
            t: 'ما النصيحة التي يقدمها المختصون؟',
            o: [
              'البدء بكتاب قصير يناسب الاهتمام والمستوى',
              'قراءة أطول كتاب ممكن',
              'التوقف عن القراءة',
              'قراءة الشائعات أولاً'
            ],
            a: 'البدء بكتاب قصير يناسب الاهتمام والمستوى',
            alasan: 'الفقرة الثالثة: البدء بكتاب قصير يبني العادة تدريجياً.'
          },
          {
            t: 'ما الذي يرى بعض الباحثين أن العادة الرقمية تُضعفه؟',
            o: [
              'القدرة على التركيز الطويل',
              'القدرة على الكتابة بالعربية',
              'حفظ القرآن الكريم',
              'الذاكرة البصرية'
            ],
            a: 'القدرة على التركيز الطويل',
            alasan: 'الفقرة الرابعة: تُضعف القدرة على التركيز الطويل.'
          },
          {
            t: 'بحسب النص، ماذا ينصح المعلمون؟',
            o: [
              'تخصيص مكان هادئ للقراءة وإبعاد الهاتف',
              'قراءة الشاشات دون توقف',
              'تجنب القراءة ليلاً',
              'شراء أجهزة جديدة'
            ],
            a: 'تخصيص مكان هادئ للقراءة وإبعاد الهاتف',
            alasan: 'الفقرة الخامسة.'
          },
          {
            t: 'ماذا تفعل بعض الأسر في الرحلات؟',
            o: [
              'تقرأ كل فرد كتاباً في الطريق ثم يتبادلون الآراء',
              'تنام طوال الطريق',
              'تشاهد التلفاز فقط',
              'تتجنب الحديث تماماً'
            ],
            a: 'تقرأ كل فرد كتاباً في الطريق ثم يتبادلون الآراء',
            alasan: 'الفقرة السادسة: يحمل كل فرد كتاباً ويتبادلون الآراء عند الوصول.'
          },
          {
            t: 'كيف يصف الكاتب القراءة في الخاتمة؟',
            o: [
              'حاجة يومية تنفع الفرد والمجتمع',
              'ترف لا فائدة منه',
              'هواية للكبار فقط',
              'عمل يقوم به المعلمون وحدهم'
            ],
            a: 'حاجة يومية تنفع الفرد والمجتمع',
            alasan: 'الفقرة السابعة: حاجة يومية تنفع الفرد والمجتمع.'
          }
        ]
      },
      {
        judul: 'المَكْتَبَاتُ العَامَّةُ',
        teks: 'تُعَدُّ المَكْتَبَاتُ العَامَّةُ مَرَافِقَ مُهِمَّةً فِي المُدُنِ، إِذْ تُتِيحُ لِلْجَمِيعِ الوُصُولَ إِلَى الكُتُبِ وَالمَعْلُومَاتِ دُونَ مُقَابِلٍ مَادِّيٍّ كَبِيرٍ. وَفِي السَّنَوَاتِ الأَخِيرَةِ تَغَيَّرَ دَوْرُهَا، فَلَمْ تَعُدْ مَكَانًا لِلاسْتِعَارَةِ فَقَطْ، بَلْ أَصْبَحَتْ مَرْكَزًا لِلتَّعَلُّمِ وَالنَّشَاطَاتِ الثَّقَافِيَّةِ.\nتُوَفِّرُ بَعْضُ المَكْتَبَاتِ دَوْرَاتٍ مَجَّانِيَّةً فِي الحَاسُوبِ وَاللُّغَاتِ، وَتَسْتَضِيفُ وَرْشَ عَمَلٍ لِلْأُسَرِ وَالكِبَارِ. أَمَّا المَكْتَبَاتُ الَّتِي تَعْمَلُ سَاعَاتٍ أَطْوَلَ فِي المَسَاءِ، فَتَخْدِمُ الطُّلَّابَ وَالعُمَّالَ الَّذِينَ لَا يَجِدُونَ وَقْتًا خِلَالَ النَّهَارِ.\nوَتَحْرِصُ بَعْضُ المَكْتَبَاتِ عَلَى تَوْفِيرِ قِسْمٍ لِلْأَطْفَالِ يَضُمُّ قِصَصًا مُصَوَّرَةً وَأَنْشِطَةً لُغَوِيَّةً، فَيَقْضِي الأَطْفَالُ فِيهِ وَقْتًا مُمْتِعًا وَمُفِيدًا فِي آنٍ وَاحِدٍ.\nوَيَتَطَوَّعُ بَعْضُ المُتَقَاعِدِينَ لِقِرَاءَةِ الكُتُبِ عَلَى الأَطْفَالِ أُسْبُوعِيًّا، وَهِيَ مُبَادَرَةٌ أَسْهَمَتْ فِي تَقْوِيَةِ الصِّلَةِ بَيْنَ الأَجْيَالِ فِي الحَيِّ.\nوَتُنَظِّمُ بَعْضُ المَكْتَبَاتِ كُلَّ عَامٍ مَعْرِضًا لِلْكِتَابِ الجَدِيدِ، يَعْرِضُ فِيهِ النَّاشِرُونَ أَحْدَثَ إِصْدَارَاتِهِمْ، وَيَحْضُرُهُ آلَافُ الزُّوَّارِ مِنْ مُخْتَلِفِ الأَعْمَارِ.\nوَتَعْتَمِدُ بَعْضُ المَكْتَبَاتِ عَلَى المُتَطَوِّعِينَ فِي تَنْظِيمِ الفَعَالِيَّاتِ، فَيُسَاهِمُ الطُّلَّابُ فِي إِعْدَادِ المَعَارِضِ وَتَنْسِيقِ القِرَاءَاتِ العَامَّةِ. وَيَرَى المُشْرِفُونَ أَنَّ هَذِهِ المُشَارَكَةَ تُعَزِّزُ شُعُورَ الانْتِمَاءِ إِلَى المَكَانِ.\nوَقَدْ أَدَّى هَذَا التَّوَجُّهُ إِلَى زِيَادَةِ عَدَدِ الزُّوَّارِ خِلَالَ العَامِ كُلِّهِ، لَا فِي المَوَاسِمِ فَقَطْ.',
        soal: [
          {
            t: 'ما الدور الجديد الذي أصبحت تقوم به المكتبات العامة؟',
            o: ['مركز للتعلم والنشاطات الثقافية', 'محلات لبيع الكتب', 'مكاتب حكومية فقط', 'مراكز رياضية'],
            a: 'مركز للتعلم والنشاطات الثقافية',
            alasan: 'الفقرة الأولى: أصبحت مركزاً للتعلم والنشاطات الثقافية.'
          },
          {
            t: 'ما الخدمة التي تقدمها بعض المكتبات؟',
            o: ['دورات مجانية في الحاسوب واللغات', 'بيع الأجهزة', 'حجز الفنادق', 'تأجير السيارات'],
            a: 'دورات مجانية في الحاسوب واللغات',
            alasan: 'الفقرة الثانية.'
          },
          {
            t: 'لماذا تعمل بعض المكتبات ساعات أطول في المساء؟',
            o: [
              'لتخدم من لا يجد وقتاً خلال النهار',
              'لأن الكتب تحتاج إلى إضاءة',
              'بسبب قلة الزوار',
              'لأن الإيجار أرخص'
            ],
            a: 'لتخدم من لا يجد وقتاً خلال النهار',
            alasan: 'الفقرة الثانية.'
          },
          {
            t: 'ما المقصود بالمكتبات العامة في النص؟',
            o: [
              'مرافق تتيح للجميع الوصول إلى الكتب والمعلومات',
              'مكتبات خاصة بالطلاب فقط',
              'متاجر للكتب المستعملة',
              'مرافق للبحث العلمي فقط'
            ],
            a: 'مرافق تتيح للجميع الوصول إلى الكتب والمعلومات',
            alasan: 'الفقرة الأولى.'
          },
          {
            t: 'ما الفكرة الرئيسة في الفقرة الثانية؟',
            o: [
              'تنوع الخدمات التي تقدمها المكتبات',
              'ارتفاع أسعار الكتب',
              'قلة المكتبات',
              'ضرورة إغلاق المكتبات مساءً'
            ],
            a: 'تنوع الخدمات التي تقدمها المكتبات',
            alasan: 'الفقرة الثانية تصف الخدمات المتنوعة.'
          },
          {
            t: 'ماذا يوجد في قسم الأطفال؟',
            o: ['قصص مصورة وأنشطة لغوية', 'أجهزة حاسوب فقط', 'كتب طبية متخصصة', 'أدوات رياضية'],
            a: 'قصص مصورة وأنشطة لغوية',
            alasan: 'الفقرة الثالثة.'
          },
          {
            t: 'من يتطوع لقراءة الكتب على الأطفال؟',
            o: ['بعض المتقاعدين', 'المعلمون في المدارس فقط', 'الوزارة المختصة', 'المترجمون'],
            a: 'بعض المتقاعدين',
            alasan: 'الفقرة الرابعة.'
          },
          {
            t: 'ماذا تنظم بعض المكتبات كل عام؟',
            o: ['معرضاً للكتاب الجديد', 'مسابقة رياضية', 'سوقاً للخضار', 'مؤتمراً طبياً'],
            a: 'معرضاً للكتاب الجديد',
            alasan: 'الفقرة الخامسة: معرض للكتاب الجديد كل عام.'
          },
          {
            t: 'من يساهم في إعداد المعارض؟',
            o: ['الطلاب المتطوعون', 'الموظفون الحكوميون فقط', 'الرسامون المحترفون', 'الأطباء'],
            a: 'الطلاب المتطوعون',
            alasan: 'الفقرة السابعة: يساهم الطلاب في إعداد المعارض.'
          },
          {
            t: 'ماذا أدى هذا التوجه إليه؟',
            o: [
              'زيادة عدد الزوار خلال العام كله',
              'إغلاق المكتبة',
              'تقليل الكتب المعروضة',
              'إلغاء الفعاليات'
            ],
            a: 'زيادة عدد الزوار خلال العام كله',
            alasan: 'الفقرة الثامنة.'
          }
        ]
      }
    ],
    menyimak: [
      {
        judul: 'إعلان: إغلاق المكتبة الجامعية',
        skrip:
          'إعلان: تُغْلَقُ المَكْتَبَةُ الجَامِعِيَّةُ يَوْمَ الخَمِيسِ عِنْدَ السَّاعَةِ الرَّابِعَةِ عَصْرًا لِإِجْرَاءِ الجَرْدِ السَّنَوِيِّ. وَيُمْكِنُ لِلطُّلَّابِ اسْتِعَارَةُ الكُتُبِ قَبْلَ الإِغْلَاقِ، عَلَى أَنْ تُعَادَ بَعْدَ أُسْبُوعَيْنِ. وَتُفْتَحُ المَكْتَبَةُ يَوْمَ السَّبْتِ مِنَ التَّاسِعَةِ صَبَاحًا حَتَّى الثَّانِيَةِ ظُهْرًا.',
        soal: [
          {
            t: 'متى ستغلق المكتبة يوم الخميس؟',
            o: [
              'عند الساعة الرابعة عصراً',
              'عند الساعة الثانية ظهراً',
              'عند الساعة التاسعة صباحاً',
              'عند الساعة السادسة مساءً'
            ],
            a: 'عند الساعة الرابعة عصراً',
            alasan: 'الإعلان: تُغْلَقُ عِنْدَ السَّاعَةِ الرَّابِعَةِ عَصْرًا.'
          },
          {
            t: 'لماذا تغلق المكتبة؟',
            o: ['لإجراء الجرد السنوي', 'لإصلاح السقف', 'لعطلة رسمية', 'لأن الكتب مفقودة كلها'],
            a: 'لإجراء الجرد السنوي',
            alasan: 'الإعلان: لإجراء الجرد السنوي.'
          },
          {
            t: 'كم أسبوعاً يُمنح الطلاب لإعادة الكتب؟',
            o: ['أسبوعين', 'أسبوعاً واحداً', 'ثلاثة أيام', 'شهراً كاملاً'],
            a: 'أسبوعين',
            alasan: 'الإعلان: تُعاد بعد أسبوعين.'
          },
          {
            t: 'متى تُفتح المكتبة يوم السبت؟',
            o: [
              'من التاسعة صباحاً حتى الثانية ظهراً',
              'من الرابعة عصراً حتى المساء',
              'لا تُفتح',
              'من السادسة مساءً'
            ],
            a: 'من التاسعة صباحاً حتى الثانية ظهراً',
            alasan: 'الإعلان: يوم السبت من التاسعة صباحاً حتى الثانية ظهراً.'
          }
        ]
      },
      {
        judul: 'حوار: تأجيل تسليم البحث',
        skrip:
          'الطالب: مَرْحَبًا يَا أُسْتَاذُ، هَلْ يُمْكِنُنِي تَأْجِيلُ تَسْلِيمِ البَحْثِ؟ الأُسْتَاذُ: مَا السَّبَبُ؟ الطَّالِبُ: مَرِضْتُ الأُسْبُوعَ المَاضِي وَلَمْ أَسْتَطِعْ إِكْمَالَ الجُزْءِ الثَّانِي. الأُسْتَاذُ: حَسَنًا، يُمْكِنُكَ التَّسْلِيمُ يَوْمَ الاثْنَيْنِ القَادِمِ، لَكِنْ عَلَيْكَ إِرْسَالُ مُلَخَّصٍ لِلْجُزْءِ الأَوَّلِ اليَوْمَ.',
        soal: [
          {
            t: 'ما سبب طلب الطالب التأجيل؟',
            o: ['مرض الطالب', 'سفره إلى مدينة أخرى', 'ضياع الكتاب', 'انشغاله بالعمل'],
            a: 'مرض الطالب',
            alasan: 'الحوار: مَرِضْتُ الأُسْبُوعَ المَاضِي.'
          },
          {
            t: 'متى يمكن تسليم البحث؟',
            o: ['يوم الاثنين القادم', 'اليوم', 'بعد شهر', 'يوم الجمعة'],
            a: 'يوم الاثنين القادم',
            alasan: 'الحوار: يُمْكِنُكَ التَّسْلِيمُ يَوْمَ الاثْنَيْنِ القَادِمِ.'
          },
          {
            t: 'ماذا يجب على الطالب أن يرسل اليوم؟',
            o: ['ملخصاً للجزء الأول', 'الجزء الثاني كاملاً', 'صورة شخصية', 'قائمة المراجع'],
            a: 'ملخصاً للجزء الأول',
            alasan: 'الحوار: إِرْسَالُ مُلَخَّصٍ لِلْجُزْءِ الأَوَّلِ اليَوْمَ.'
          },
          {
            t: 'أي جزء لم يكمله الطالب؟',
            o: ['الجزء الثاني', 'الجزء الأول', 'المقدمة', 'الخاتمة'],
            a: 'الجزء الثاني',
            alasan: 'الحوار: لَمْ أَسْتَطِعْ إِكْمَالَ الجُزْءِ الثَّانِي.'
          }
        ]
      }
    ],
    tulis: [
      {
        prompt:
          'اُكْتُبْ رِسَالَةً قَصِيرَةً (٦٠ كَلِمَةً عَلَى الأَقَلِّ) إِلَى صَدِيقِكَ تَدْعُوهُ فِيهَا إِلَى زِيَارَةِ مَدِينَتِكَ، وَتَذْكُرُ فِيهَا ثَلَاثَةَ أَمَاكِنَ سَتُرِيهِ إِيَّاهَا.',
        cekList: [
          'استعمال تحية وخاتمة مناسبتين',
          'ذكر سبب الدعوة',
          'ذكر ثلاثة أماكن على الأقل',
          'ضبط أواخر الكلمات الرئيسة تقريباً'
        ]
      }
    ],
    bicara: [
      {
        prompt:
          'تَحَدَّثْ لِمُدَّةِ دَقِيقَةٍ عَنْ أَفْضَلِ يَوْمٍ فِي حَيَاتِكَ: مَتَى كَانَ؟ وَمَاذَا فَعَلْتَ فِيهِ؟ وَلِمَاذَا كَانَ مُمَيَّزًا؟ (Berbicaralah sekitar satu menit tentang hari terbaik dalam hidupmu: kapan, apa yang kamu lakukan, dan mengapa istimewa.)',
        cekList: [
          'ذكر الزمان والمكان',
          'ذكر ما فعلت بالتفصيل',
          'ذكر السبب بوضوح',
          'جمل كاملة لا كلمات متفرقة'
        ]
      }
    ]
  },
  durasi: {
    en_toefl: {
      durasi: {
        1: 30,
        2: 29,
        4: 23,
        5: 8
      },
      catatan:
        'Durasi mengikuti waktu dasar ETS untuk TOEFL iBT 2026: membaca sekitar 30 menit, menyimak sekitar 29 menit, menulis 23 menit, dan berbicara 8 menit. TOEFL bersifat adaptif, sehingga jumlah soal dan waktu nyata dapat berbeda. Fluenta tidak mengadaptasi tingkat soal.'
    },
    ar_alpt: {
      durasi: {
        1: 40,
        2: 40,
        4: 25,
        5: 20
      },
      catatan:
        'Durasi ALPT adalah perkiraan Fluenta, bukan angka resmi. Sumber resmi ALPT tidak ditemukan. Angka diambil dari tes berbahasa Arab sejenis yang sumbernya tersedia (sekitar 35 sampai 40 menit untuk membaca dan menyimak, 20 sampai 25 menit untuk menulis dan berbicara). ALPT disebut adaptif, dan Fluenta tidak mengadaptasi tingkat soal.'
    }
  }
};

(() => {
  const cari = (arr, judul) => arr.find((p) => p.judul === judul);
  const T = UJIAN_MOCK.en.per.toefl;
  const L = UJIAN_MOCK.de.per.testdaf;
  const A = UJIAN_MOCK.ar;

  // TOEFL: bacaan panjang di depan, pengumuman perpustakaan dipertahankan
  const libraryNotice = cari(T.membaca, 'Campus Library Notice');
  T.membaca = [...UJIAN_LANJUT.toefl.membaca, ...(libraryNotice ? [libraryNotice] : [])];
  const percakapan = T.menyimak.filter((p) => /Conversation|Announcement/.test(p.judul));
  T.menyimak = [...percakapan, ...UJIAN_LANJUT.toefl.menyimak];
  T.durasi = UJIAN_LANJUT.durasi.en_toefl.durasi;
  T.catatan = UJIAN_LANJUT.durasi.en_toefl.catatan;

  // TestDaF: Teil 1 (cocok) dipertahankan; Teil 2 dan 3 diganti versi panjang
  L.membaca = [L.membaca[0], ...UJIAN_LANJUT.testdaf.membaca];
  L.menyimak = [L.menyimak[0], ...UJIAN_LANJUT.testdaf.menyimak];

  // ALPT: bagian jamak dan durasi perkiraan
  A.membaca = UJIAN_LANJUT.alpt.membaca;
  A.menyimak = UJIAN_LANJUT.alpt.menyimak;
  A.tulis = [A.tulis, ...UJIAN_LANJUT.alpt.tulis].filter(Boolean);
  A.bicara = [A.bicara, ...UJIAN_LANJUT.alpt.bicara].filter(Boolean);
  A.per.alpt.durasi = UJIAN_LANJUT.durasi.ar_alpt.durasi;
  A.per.alpt.catatan = UJIAN_LANJUT.durasi.ar_alpt.catatan;
})();
