// News of the TECTUGA project. Newest items can go anywhere: the page sorts by date.
//
// Each item:
//   date:  'YYYY-MM-DD'
//   type:  'event' | 'campaign' | 'conference' | 'publication' | 'outreach' | 'project'
//   title: [ca, es, en]
//   text:  [ca, es, en]
//   link:  optional URL, shown as “Read more”
//   links: optional list of labelled links, e.g. [{ label: 'arXiv', url: '…' }]
//   image: optional file in public/img/news/, e.g. 'img/news/canarias-2027.jpg'
export default [
  {
    date: '2026-12-09',
    id: '2026-12-09-visita-upc',
    image: 'img/news/upc-gctm-visita-2026.jpg',
    type: 'outreach',
    title: [
      'Visita d’estudiants de Ciències i Tecnologies del Mar de la UPC',
      'Visita de estudiantes de Ciencias y Tecnologías del Mar de la UPC',
      'Visit from UPC Marine Sciences and Technologies students',
    ],
    text: [
      'El 9 de desembre un grup d’estudiants del Grau en Ciències i Tecnologies del Mar de la Universitat Politècnica de Catalunya (UPC) va visitar l’ICM-CSIC. Els vam presentar el projecte TECTUGA i els desenvolupaments que estem fent amb els nostres vehicles autònoms de superfície (ASV), amb un dels BlueBoats damunt la taula. La flota ja té tres BlueBoats, cadascun amb la seva feina: recuperar boies, cartografiar el fons i escoltar marques acústiques.',
      'El 9 de diciembre un grupo de estudiantes del Grado en Ciencias y Tecnologías del Mar de la Universitat Politècnica de Catalunya (UPC) visitó el ICM-CSIC. Les presentamos el proyecto TECTUGA y los desarrollos que estamos haciendo con nuestros vehículos autónomos de superficie (ASV), con uno de los BlueBoats sobre la mesa. La flota ya tiene tres BlueBoats, cada uno con su tarea: recuperar boyas, cartografiar el fondo y escuchar marcas acústicas.',
      'On 9 December a group of students from the Bachelor’s degree in Marine Sciences and Technologies at the Universitat Politècnica de Catalunya (UPC) visited ICM-CSIC. We presented the TECTUGA project and the work we are doing on our autonomous surface vehicles (ASVs), with one of the BlueBoats on the table. The fleet now has three BlueBoats, each with its own job: recovering buoys, mapping the seafloor and listening for acoustic tags.',
    ],
  },
  {
    date: '2026-12-04',
    id: '2026-12-04-thelma',
    image: 'img/news/espai-vela-thelma-3asv.jpg',
    type: 'campaign',
    title: [
      'Primera prova dels receptors acústics en un BlueBoat',
      'Primera prueba de los receptores acústicos en un BlueBoat',
      'First test of acoustic receivers on a BlueBoat',
    ],
    text: [
      'A l’Espai Vela de la Facultat de Nàutica de Barcelona (FNB-UPC) vam provar per primer cop els receptors acústics de Thelma Biotel muntats en un dels nostres BlueBoats. Amb aquests receptors, el vehicle pot escoltar les marques acústiques que es fan servir per seguir animals marins, un pas clau perquè la flota d’ASV pugui seguir tortugues marcades des de la superfície. A la foto, els nostres tres BlueBoats a l’aigua.',
      'En el Espai Vela de la Facultat de Nàutica de Barcelona (FNB-UPC) probamos por primera vez los receptores acústicos de Thelma Biotel montados en uno de nuestros BlueBoats. Con estos receptores, el vehículo puede escuchar las marcas acústicas que se usan para seguir animales marinos, un paso clave para que la flota de ASV pueda seguir tortugas marcadas desde la superficie. En la foto, nuestros tres BlueBoats en el agua.',
      'At the Espai Vela of the Barcelona School of Nautical Studies (FNB-UPC) we tested, for the first time, the Thelma Biotel acoustic receivers mounted on one of our BlueBoats. With these receivers the vehicle can listen for the acoustic tags used to follow marine animals, a key step towards an ASV fleet that tracks tagged turtles from the surface. In the photo, our three BlueBoats in the water.',
    ],
    links: [
      { label: 'Thelma Biotel', url: 'https://www.thelmabiotel.com/' },
    ],
  },
  {
    date: '2026-11-27',
    id: '2026-11-27-gran-canaria',
    image: 'img/news/gran-canaria-2026-turtlecam.jpg',
    type: 'campaign',
    title: [
      'Primera campanya de TECTUGA a Gran Canària',
      'Primera campaña de TECTUGA en Gran Canaria',
      'First TECTUGA campaign in Gran Canaria',
    ],
    text: [
      'Nathan J. Robinson i Ruth Doñate-Ordoñez (ICM-CSIC), juntament amb ADS Biodiversidad, han fet la primera campanya de TECTUGA a Gran Canària. En els primers dies, tres tortugues verdes van gravar gairebé deu hores de vídeo des del seu punt de vista a la badia de Santa Águeda (El Pajar). És la primera vegada que es veu com viuen en aquest espai marí protegit i com interaccionen entre elles i amb altres espècies. Les imatges també mostren l’impacte humà: trànsit d’embarcacions, fondeig sobre praderies de seba, soroll i residus. Les TurtleCams, desenvolupades amb Arribada Initiative, s’enganxen a la closca amb ventoses que es deixen anar soles al cap d’unes hores; després suren i es recuperen localitzant-les per radiofreqüència. L’equip d’ADS Biodiversidad va marcar i foto-identificar les tortugues i en va recollir mostres. (Foto: Alex Basha)',
      'Nathan J. Robinson y Ruth Doñate-Ordoñez (ICM-CSIC), junto con ADS Biodiversidad, han realizado la primera campaña de TECTUGA en Gran Canaria. En los primeros días, tres tortugas verdes grabaron casi diez horas de vídeo desde su punto de vista en la bahía de Santa Águeda (El Pajar). Es la primera vez que se observa cómo viven en este espacio marino protegido y cómo interactúan entre ellas y con otras especies. Las imágenes también muestran el impacto humano: tráfico de embarcaciones, fondeo sobre praderas de sebadal, ruido y residuos. Las TurtleCams, desarrolladas con Arribada Initiative, se fijan al caparazón con ventosas que se sueltan solas tras unas horas; después flotan y se recuperan localizándolas por radiofrecuencia. El equipo de ADS Biodiversidad marcó y foto-identificó las tortugas y recogió muestras. (Foto: Alex Basha)',
      'Nathan J. Robinson and Ruth Doñate-Ordoñez (ICM-CSIC), together with ADS Biodiversidad, carried out the first TECTUGA campaign in Gran Canaria. In the first days, three green turtles recorded almost ten hours of video from their own point of view in Santa Águeda Bay (El Pajar). It is the first time anyone has seen how they live in this marine protected area and how they interact with each other and with other species. The footage also shows the human impact: boat traffic, anchoring on seagrass meadows, noise and litter. The TurtleCams, developed with Arribada Initiative, attach to the shell with suction cups that release on their own after a few hours; they then float and are recovered by locating them with radio signals. The ADS Biodiversidad team tagged, photo-identified and sampled the turtles. (Photo: Alex Basha)',
    ],
    links: [
      { label: 'Instagram · Alex Basha', url: 'https://www.instagram.com/p/DgPUxEVjf_s/' },
    ],
  },
  {
    date: '2026-11-20',
    id: '2026-11-20-espai-vela',
    image: 'img/news/espai-vela-2asv-equip.jpg',
    type: 'campaign',
    title: [
      'Dos BlueBoats a l’aigua alhora per primer cop',
      'Dos BlueBoats en el agua a la vez por primera vez',
      'Two BlueBoats in the water together for the first time',
    ],
    text: [
      'El divendres 20 de novembre vam tornar a l’Espai Vela de la Facultat de Nàutica de Barcelona (FNB-UPC), al port de Barcelona, i per primer cop vam posar a l’aigua dos dels nostres vehicles autònoms de superfície alhora. Un va seguir una boia de superfície mentre l’altre cartografiava el fons marí amb una ecosonda multifeix. Aquests dos BlueBoats seran el nostre banc de proves per a la recerca en robòtica marina, mostreig adaptatiu i aprenentatge per reforç: un primer pas cap a la flota cooperativa.',
      'El viernes 20 de noviembre volvimos al Espai Vela de la Facultat de Nàutica de Barcelona (FNB-UPC), en el puerto de Barcelona, y por primera vez pusimos en el agua dos de nuestros vehículos autónomos de superficie a la vez. Uno siguió una boya de superficie mientras el otro cartografiaba el fondo marino con una ecosonda multihaz. Estos dos BlueBoats serán nuestro banco de pruebas para la investigación en robótica marina, muestreo adaptativo y aprendizaje por refuerzo: un primer paso hacia la flota cooperativa.',
      'On Friday 20 November we went back to the Espai Vela of the Barcelona School of Nautical Studies (FNB-UPC), in the Port of Barcelona, and for the first time put two of our autonomous surface vehicles in the water at the same time. One tracked a surface buoy while the other mapped the seafloor with a multibeam echosounder. These two BlueBoats will be our testbed for research in marine robotics, adaptive sampling and reinforcement learning: a first step towards the cooperative fleet.',
    ],
    links: [
      { label: 'ICM · LinkedIn', url: 'https://www.linkedin.com/posts/icmcsic_marinerobotics-asv-oceantech-activity-7530550439721914368-MwTV' },
      { label: 'Espai Vela (FNB-UPC)', url: 'https://www.fnb.upc.edu/content/nou-espai-vela-de-la-fnb-al-port-de-barcelona' },
    ],
  },
  {
    date: '2026-11-20',
    image: 'img/news/robot2026-poster.jpg',
    images: ['img/news/robot2026-poster.jpg', 'img/news/robot2026-talk.jpg'],
    type: 'conference',
    title: [
      'Els nostres BlueBoats al congrés ROBOT2026',
      'Nuestros BlueBoats en el congreso ROBOT2026',
      'Our BlueBoats at ROBOT2026',
    ],
    text: [
      'Dos membres de l’equip han participat a la 9a Iberian Robotics Conference (ROBOT2026), celebrada a Barcelona del 18 al 20 de novembre, amb el pòster «Open-source ROS 2 autonomy for BlueBoat ASVs: from one adaptive vehicle to a cooperative fleet» i una presentació curta a la sessió de pòsters. Hi hem mostrat les millores que fem als nostres vehicles autònoms de superfície: un segon ordinador a bord amb ROS 2, càmera i detecció amb YOLO, i enllaços 4G, LoRaWAN i acústics. A les proves a l’Espai Vela del port de Barcelona, el BlueBoat va trobar una boia només amb la càmera i hi va passar per sobre a cada intent. Ara estem preparant dos BlueBoats més per treballar en flota. Treball de l’ICM-CSIC i el grup SARTI de la UPC (Somers, Agundez, Bardaji, Aguzzi, Pradell, Carandell, Gomariz i Masmitja). Pots descarregar el pòster en PDF.',
      'Dos miembros del equipo han participado en la 9.ª Iberian Robotics Conference (ROBOT2026), celebrada en Barcelona del 18 al 20 de noviembre, con el póster «Open-source ROS 2 autonomy for BlueBoat ASVs: from one adaptive vehicle to a cooperative fleet» y una presentación corta en la sesión de pósteres. Mostramos las mejoras que estamos haciendo en nuestros vehículos autónomos de superficie: un segundo ordenador a bordo con ROS 2, cámara y detección con YOLO, y enlaces 4G, LoRaWAN y acústicos. En las pruebas en el Espai Vela del puerto de Barcelona, el BlueBoat encontró una boya solo con la cámara y pasó por encima de ella en cada intento. Ahora estamos preparando dos BlueBoats más para trabajar en flota. Trabajo del ICM-CSIC y el grupo SARTI de la UPC (Somers, Agundez, Bardaji, Aguzzi, Pradell, Carandell, Gomariz y Masmitja). Puedes descargar el póster en PDF.',
      'Two members of the team took part in the 9th Iberian Robotics Conference (ROBOT2026), held in Barcelona on 18–20 November, with the poster “Open-source ROS 2 autonomy for BlueBoat ASVs: from one adaptive vehicle to a cooperative fleet” and a short talk in the poster session. We showed the improvements we are making to our autonomous surface vehicles: a second onboard computer running ROS 2, a camera with YOLO detection, and 4G, LoRaWAN and acoustic links. In trials at Espai Vela in the Port of Barcelona, the BlueBoat found a buoy using only its camera and passed over it on every attempt. We are now fitting two more BlueBoats to work as a fleet. Work by ICM-CSIC and the SARTI group at UPC (Somers, Agundez, Bardaji, Aguzzi, Pradell, Carandell, Gomariz and Masmitja). You can download the poster as a PDF.',
    ],
    links: [
      { label: 'ROBOT2026', url: 'https://robot2026.upc.edu/' },
      { label: 'PDF', url: './files/robot2026-poster-blueboat.pdf' },
      { label: 'GitHub · BlueLab-ICM', url: 'https://github.com/BlueLab-ICM' },
    ],
  },
  {
    date: '2026-07-28',
    image: 'img/news/jembe-2026-turtlecam.jpg',
    type: 'publication',
    title: [
      'Com afecta un bio-registrador el benestar de les tortugues?',
      '¿Cómo afecta un bio-registrador al bienestar de las tortugas?',
      'How do bio-loggers affect turtle welfare?',
    ],
    text: [
      'Nou article a Journal of Experimental Marine Biology and Ecology (Pingitore, Crespo-Picazo, Romeo, Tallo-Parra, Chatzievangelou i Robinson). En un experiment de tres dies amb 10 tortugues babaues i 7 tortugues verdes en captivitat, a la Fundación Oceanogràfic, s’hi van separar els efectes de la manipulació dels de portar una TurtleCam enganxada a la closca. Les babaues van nedar més després de ser manipulades, però portar la càmera no els va canviar el comportament; les verdes, en canvi, es van gratar més mentre la duien i la retirada de l’epoxi els va causar petites lesions a la closca. Imatge: fig. 2 de l’article (CC BY 4.0).',
      'Nuevo artículo en Journal of Experimental Marine Biology and Ecology (Pingitore, Crespo-Picazo, Romeo, Tallo-Parra, Chatzievangelou y Robinson). En un experimento de tres días con 10 tortugas bobas y 7 tortugas verdes en cautividad, en la Fundación Oceanogràfic, se separaron los efectos de la manipulación de los de llevar una TurtleCam pegada al caparazón. Las bobas nadaron más tras ser manipuladas, pero llevar la cámara no cambió su comportamiento; las verdes, en cambio, se rascaron más mientras la llevaban y la retirada del epoxi les causó pequeñas lesiones en el caparazón. Imagen: fig. 2 del artículo (CC BY 4.0).',
      'New paper in the Journal of Experimental Marine Biology and Ecology (Pingitore, Crespo-Picazo, Romeo, Tallo-Parra, Chatzievangelou and Robinson). In a three-day experiment with 10 loggerhead and 7 green turtles in captivity at Fundación Oceanogràfic, the study separated the effects of handling from those of carrying a TurtleCam glued to the shell. Loggerheads swam more after handling, but carrying the camera did not change their behaviour; green turtles, instead, scratched and groomed more while tagged, and removing the epoxy left small shell lesions. Image: Fig. 2 of the paper (CC BY 4.0).',
    ],
    links: [{ label: 'DOI · JEMBE 603:152217', url: 'https://doi.org/10.1016/j.jembe.2026.152217' }],
  },
  {
    date: '2026-06-10',
    image: 'img/news/jeb-2026-breathing-vit.jpg',
    type: 'publication',
    title: [
      'Intel·ligència artificial per detectar quan respiren les tortugues',
      'Inteligencia artificial para detectar cuándo respiran las tortugas',
      'AI to detect when sea turtles breathe',
    ],
    text: [
      'Nou article a Journal of Experimental Biology (Robinson, Mazumdar, Allan, Aguzzi, Chen, Hsieh, Millet, Tomás, Terstriep i Soliman). Hem comparat diversos models d’aprenentatge automàtic per trobar les respiracions als vídeos de càmeres col·locades a tortugues verdes. El millor, un Vision Transformer, encerta el 97% dels fotogrames i troba gairebé totes les respiracions, tot i que encara dona falsos positius. No ho automatitza del tot, però redueix molt les hores de vídeo que cal revisar a mà. Imatge: fig. 2 de l’article, amb els mapes d’atenció del model (CC BY 4.0).',
      'Nuevo artículo en Journal of Experimental Biology (Robinson, Mazumdar, Allan, Aguzzi, Chen, Hsieh, Millet, Tomás, Terstriep y Soliman). Hemos comparado varios modelos de aprendizaje automático para encontrar las respiraciones en los vídeos de cámaras colocadas en tortugas verdes. El mejor, un Vision Transformer, acierta el 97% de los fotogramas y encuentra casi todas las respiraciones, aunque todavía da falsos positivos. No lo automatiza del todo, pero reduce mucho las horas de vídeo que hay que revisar a mano. Imagen: fig. 2 del artículo, con los mapas de atención del modelo (CC BY 4.0).',
      'New paper in the Journal of Experimental Biology (Robinson, Mazumdar, Allan, Aguzzi, Chen, Hsieh, Millet, Tomás, Terstriep and Soliman). We compared several machine-learning models for finding breaths in footage from cameras fitted on green turtles. The best one, a Vision Transformer, classifies 97% of frames correctly and catches almost every breath, although it still gives false positives. It does not fully automate the task yet, but it greatly cuts the hours of video that must be checked by hand. Image: Fig. 2 of the paper, with the model’s attention maps (CC BY 4.0).',
    ],
    links: [{ label: 'DOI · J Exp Biol 229:jeb251688', url: 'https://doi.org/10.1242/jeb.251688' }],
  },
  {
    date: '2026-03-02',
    image: 'img/news/44_ISTS_Symp_Logo.png',
    imageFit: 'contain',
    type: 'conference',
    title: [
      'Taller d’aprenentatge automàtic a l’ISTS 2026, Hawaii',
      'Taller de aprendizaje automático en el ISTS 2026, Hawái',
      'Machine-learning workshop at ISTS 2026, Hawai‘i',
    ],
    text: [
      'Nathan J. Robinson va coorganitzar, amb Matthew Lettrich i Christopher Long, el taller «Machine learning in sea turtle science and conservation: recent developments and future opportunities» al 44è International Sea Turtle Symposium, a Kailua-Kona (Hawaii), el 2 de març. El taller va reunir persones que ja fan servir eines d’aprenentatge automàtic i d’altres que volen començar-hi, amb l’objectiu de conèixer les necessitats de la comunitat, crear una comunitat de pràctica i definir línies de col·laboració en òptica, telemetria i teledetecció.',
      'Nathan J. Robinson coorganizó, con Matthew Lettrich y Christopher Long, el taller «Machine learning in sea turtle science and conservation: recent developments and future opportunities» en el 44.º International Sea Turtle Symposium, en Kailua-Kona (Hawái), el 2 de marzo. El taller reunió a personas que ya usan herramientas de aprendizaje automático y a otras que quieren empezar, con el objetivo de conocer las necesidades de la comunidad, crear una comunidad de práctica y definir líneas de colaboración en óptica, telemetría y teledetección.',
      'Nathan J. Robinson co-organised, with Matthew Lettrich and Christopher Long, the workshop “Machine learning in sea turtle science and conservation: recent developments and future opportunities” at the 44th International Sea Turtle Symposium in Kailua-Kona, Hawai‘i, on 2 March. It brought together people already using machine-learning tools and others keen to start, to map the community’s needs, build a community of practice and set out collaboration paths in optics, telemetry and remote sensing.',
    ],
    links: [{ label: 'ISTS 44 · Workshops', url: 'https://www.ists-symposium44.org/workshops-meetings' }],
  },
  {
    date: '2026-09-15',
    image: 'img/news/balear-2026-tortuga.jpg',
    images: ['img/news/balear-2026-tortuga.jpg', 'img/news/balear-2026-equip.jpg'],
    video: 'video/tectuga-balear-2026.mp4',
    poster: 'video/balear-2026-video-poster.jpg',
    type: 'campaign',
    title: [
      'Primers vídeos de tortugues babaues al Mar Balear',
      'Primeros vídeos de tortugas bobas en el mar Balear',
      'First loggerhead turtle videos from the Balearic Sea',
    ],
    text: [
      'Al setembre vam anar al Mar Balear per col·locar uns prototips de càmera a tortugues babaues (Caretta caretta). Aquesta campanya ens ha permès recollir els primers vídeos del projecte, on es pot observar el comportament d’aquestes tortugues en mar obert. Addicionalment, ens ha permès desenvolupar millores en les càmeres perquè compleixin els nostres propòsits dins del pressupost inicial. Ben aviat podrem col·locar un nou prototip a les Illes Canàries.',
      'En septiembre fuimos al mar Balear para colocar unos prototipos de cámara en tortugas bobas (Caretta caretta). Esta campaña nos ha permitido recoger los primeros vídeos del proyecto, en los que se puede observar el comportamiento de estas tortugas en mar abierto. Además, nos ha permitido mejorar las cámaras para que cumplan nuestros objetivos dentro del presupuesto inicial. Dentro de poco podremos colocar un nuevo prototipo en las islas Canarias.',
      'In September we went to the Balearic Sea to fit camera prototypes on loggerhead turtles (Caretta caretta). This campaign gave us the project’s first videos, showing how these turtles behave in the open sea. It also helped us improve the cameras so that they meet our goals within the initial budget. Soon we will be able to deploy a new prototype in the Canary Islands.',
    ],
  },
  {
    date: '2026-11-06',
    image: 'img/news/blueboat-espai-vela-nov2026.jpg',
    type: 'campaign',
    title: [
      'Nova prova del BlueBoat a l’Espai Vela',
      'Nueva prueba del BlueBoat en el Espai Vela',
      'New BlueBoat test at Espai Vela',
    ],
    text: [
      'Korneel Somers i Pedro Agundez han tornat a l’Espai Vela de la Facultat de Nàutica de Barcelona (FNB-UPC), al port de Barcelona, per provar amb el BlueBoat el darrer algorisme que hem desenvolupat per localitzar boies de superfície. La prova es va fer en col·laboració amb el Prof. Matias Carandell, de la FNB-UPC.',
      'Korneel Somers y Pedro Agundez han vuelto al Espai Vela de la Facultat de Nàutica de Barcelona (FNB-UPC), en el puerto de Barcelona, para probar con el BlueBoat el último algoritmo que hemos desarrollado para localizar boyas de superficie. La prueba se hizo en colaboración con el Prof. Matias Carandell, de la FNB-UPC.',
      'Korneel Somers and Pedro Agundez went back to the Espai Vela of the Barcelona School of Nautical Studies (FNB-UPC), in Barcelona harbour, to test with the BlueBoat the latest algorithm we have developed to locate surface buoys. The test was carried out together with Prof. Matias Carandell from FNB-UPC.',
    ],
  },
  {
    date: '2026-07-22',
    image: 'img/news/espai-vela-blueboat.jpg',
    type: 'campaign',
    title: [
      'Els BlueBoats localitzen boies al port de Barcelona',
      'Los BlueBoats localizan boyas en el puerto de Barcelona',
      'BlueBoats locate buoys in Barcelona harbour',
    ],
    text: [
      'Durant el 2026 hem fet dues tandes de proves amb els BlueBoats de l’ICM per localitzar petites boies de superfície, en col·laboració amb Matias Carandell, de la Facultat de Nàutica de Barcelona (FNB-UPC). Els assaigs es van fer des de l’Espai Vela de la FNB, al port de Barcelona; la segona campanya va tenir lloc el 22 de juliol. El treball forma part del desenvolupament de les boies pop-up per a observatoris submarins autònoms.',
      'Durante 2026 hemos realizado dos tandas de pruebas con los BlueBoats del ICM para localizar pequeñas boyas de superficie, en colaboración con Matias Carandell, de la Facultat de Nàutica de Barcelona (FNB-UPC). Los ensayos se hicieron desde el Espai Vela de la FNB, en el puerto de Barcelona; la segunda campaña tuvo lugar el 22 de julio. El trabajo forma parte del desarrollo de las boyas pop-up para observatorios submarinos autónomos.',
      'In 2026 we ran two rounds of trials with the ICM BlueBoats to locate small surface buoys, together with Matias Carandell from the Barcelona School of Nautical Studies (FNB-UPC). The tests were run from the FNB’s Espai Vela in Barcelona harbour; the second campaign took place on 22 July. The work is part of the development of pop-up buoys for stand-alone seabed observatories.',
    ],
    links: [
      { label: 'Espai Vela (FNB-UPC)', url: 'https://www.fnb.upc.edu/content/nou-espai-vela-de-la-fnb-al-port-de-barcelona' },
      { label: 'Pop-up buoys · Results in Engineering', url: 'https://www.sciencedirect.com/science/article/pii/S2590123026030513' },
    ],
  },
  {
    date: '2026-07-20',
    image: 'img/news/obsea-2026.jpg?v=2',
    type: 'campaign',
    title: [
      'Experiment mar endins a l’observatori OBSEA',
      'Experimento mar adentro en el observatorio OBSEA',
      'Offshore experiment at the OBSEA observatory',
    ],
    text: [
      'El 20 de juliol vam sortir mar endins fins a l’OBSEA, l’observatori submarí cablejat de Vilanova i la Geltrú gestionat pel grup SARTI de la UPC. Hi vam continuar treballant en el seguiment de petites boies a la superfície del mar amb els nostres vehicles autònoms, ara en condicions de mar obert.',
      'El 20 de julio salimos mar adentro hasta el OBSEA, el observatorio submarino cableado de Vilanova i la Geltrú gestionado por el grupo SARTI de la UPC. Allí seguimos trabajando en el seguimiento de pequeñas boyas en la superficie del mar con nuestros vehículos autónomos, ahora en condiciones de mar abierto.',
      'On 20 July we headed offshore to OBSEA, the cabled seafloor observatory off Vilanova i la Geltrú run by the SARTI research group at UPC. There we continued our work on tracking small buoys on the sea surface with our autonomous vehicles, this time in open-sea conditions.',
    ],
    links: [{ label: 'OBSEA', url: 'https://www.obsea.es/' }],
  },
  {
    date: '2025-08-24',
    image: 'img/news/mbari-fulbright-lrauv.jpg',
    type: 'project',
    title: [
      'Estada de recerca al MBARI amb una beca Fulbright',
      'Estancia de investigación en el MBARI con una beca Fulbright',
      'Research stay at MBARI with a Fulbright fellowship',
    ],
    text: [
      'Del 24 d’agost al 14 de desembre de 2025, Ivan Masmitja va fer una estada al Monterey Bay Aquarium Research Institute (MBARI, Califòrnia) gràcies a una beca Fulbright. Allà va provar al mar els algorismes d’aprenentatge per reforç multiagent (MARL) per al seguiment d’objectius que hem desenvolupat amb Matteo Gallici i Mario Martín (UPC), fent-los servir als vehicles autònoms de llarg abast (LRAUV) del MBARI.',
      'Del 24 de agosto al 14 de diciembre de 2025, Ivan Masmitja realizó una estancia en el Monterey Bay Aquarium Research Institute (MBARI, California) gracias a una beca Fulbright. Allí probó en el mar los algoritmos de aprendizaje por refuerzo multiagente (MARL) para el seguimiento de objetivos que hemos desarrollado con Matteo Gallici y Mario Martín (UPC), utilizándolos en los vehículos autónomos de largo alcance (LRAUV) del MBARI.',
      'From 24 August to 14 December 2025, Ivan Masmitja carried out a research stay at the Monterey Bay Aquarium Research Institute (MBARI, California) with a Fulbright fellowship. There he tested at sea the multi-agent reinforcement learning (MARL) algorithms for target tracking that we developed with Matteo Gallici and Mario Martín (UPC), running them on MBARI’s long-range autonomous underwater vehicles (LRAUVs).',
    ],
    links: [
      { label: 'Ivan Masmitja', url: 'https://sites.google.com/view/ivanmasmitja/home' },
      { label: 'MBARI LRAUV', url: 'https://www.mbari.org/at-sea/vehicles/autonomous-underwater-vehicles/long-range-auv-tethys/' },
    ],
  },
  {
    date: '2026-11-10',
    id: '2026-11-10-visita',
    image: 'img/news/portes-obertes-2026-equip.jpg?v=2',
    images: ['img/news/portes-obertes-2026-equip.jpg?v=2', 'img/news/portes-obertes-2026-visita.jpg?v=2'],
    imagesLayout: 'stack',
    type: 'outreach',
    title: [
      'Primera visita d’alumnes de 4t d’ESO a l’ICM',
      'Primera visita de alumnos de 4.º de ESO al ICM',
      'First visit of secondary-school students to ICM',
    ],
    text: [
      'Avui hem rebut la primera visita d’alumnes de 4t d’ESO de diferents escoles de l’entorn de l’ICM, on hem presentat el projecte TECTUGA. Hem explicat com biòlegs marins i enginyers treballen junts per estudiar la vida de les tortugues marines. I els alumnes han pogut pilotar un dels vehicles autònoms de superfície (ASV) de l’ICM!',
      'Hoy hemos recibido la primera visita de alumnos de 4.º de ESO de diferentes escuelas del entorno del ICM, donde hemos presentado el proyecto TECTUGA. Hemos explicado cómo biólogos marinos e ingenieros trabajan juntos para estudiar la vida de las tortugas marinas. ¡Y los alumnos han podido pilotar uno de los vehículos autónomos de superficie (ASV) del ICM!',
      'Today we welcomed the first visit of secondary-school students (4th year of ESO, aged 15–16) from different schools around ICM, where we presented the TECTUGA project. We explained how marine biologists and engineers work together to study the lives of sea turtles. The students even got to pilot one of ICM’s autonomous surface vehicles (ASVs)!',
    ],
  },
  {
    date: '2026-11-10',
    image: 'img/news/open-house-poster.jpg',
    type: 'outreach',
    title: [
      'Tortugues exploradores a les Portes Obertes de l’ICM',
      'Tortugas exploradoras en las Puertas Abiertas del ICM',
      'Turtle explorers at the ICM Open House',
    ],
    text: [
      'Del 10 al 13 de novembre participem a les Jornades de Portes Obertes de l’ICM per a ESO i batxillerat amb l’activitat «Tortugues exploradores: robots i càmeres per estudiar (i protegir) el mar». L’alumnat es compararà amb tortugues marines de mida real, veurà vídeos gravats per les tortugues amb la TurtleCam, obrirà un BlueBoat per descobrir què porta a dins i el pilotarà en un tanc d’assaig. Pots descarregar el nostre pòster de tortugues a mida real (per imprimir a 150 × 200 cm).',
      'Del 10 al 13 de noviembre participamos en las Jornadas de Puertas Abiertas del ICM para ESO y bachillerato con la actividad «Tortugas exploradoras: robots y cámaras para estudiar (y proteger) el mar». El alumnado se comparará con tortugas marinas de tamaño real, verá vídeos grabados por las tortugas con la TurtleCam, abrirá un BlueBoat para descubrir qué lleva dentro y lo pilotará en un tanque de ensayo. Puedes descargar nuestro póster de tortugas a tamaño real (para imprimir a 150 × 200 cm).',
      'On 10–13 November we take part in the ICM Open House for secondary-school students with the activity “Turtle explorers: robots and cameras to study (and protect) the sea”. Students compare themselves with life-size sea turtles, watch videos filmed by the turtles with the TurtleCam, open up a BlueBoat to see what is inside and pilot it in a test tank. You can download our life-size turtle poster (to print at 150 × 200 cm).',
    ],
    links: [
      { label: 'ICM · Portes Obertes', url: 'https://www.icm.csic.es/ca/esdeveniment/jornades-de-portes-obertes-eso-i-batxillerat-0' },
      { label: 'PDF', url: './files/tectuga-poster-mida-real.pdf' },
    ],
  },
  {
    date: '2026-09-21',
    image: 'img/news/oceans-2026-monterey.jpg',
    type: 'conference',
    title: [
      'TECTUGA a OCEANS 2026 Monterey',
      'TECTUGA en OCEANS 2026 Monterey',
      'TECTUGA at OCEANS 2026 Monterey',
    ],
    text: [
      'Hem presentat el pòster del projecte TECTUGA i l’article «An adaptive open-source architecture for enhanced autonomy in BlueBoat ASVs based on ROS2» (Masmitja, Somers, Agundez i Pradell) al congrés IEEE OCEANS 2026, a Monterey (Califòrnia), del 21 al 24 de setembre. L’article descriu l’arquitectura oberta basada en ROS2 que dona més autonomia als nostres BlueBoats.',
      'Hemos presentado el póster del proyecto TECTUGA y el artículo «An adaptive open-source architecture for enhanced autonomy in BlueBoat ASVs based on ROS2» (Masmitja, Somers, Agundez y Pradell) en el congreso IEEE OCEANS 2026, en Monterey (California), del 21 al 24 de septiembre. El artículo describe la arquitectura abierta basada en ROS2 que da más autonomía a nuestros BlueBoats.',
      'We presented the TECTUGA project poster and the paper “An adaptive open-source architecture for enhanced autonomy in BlueBoat ASVs based on ROS2” (Masmitja, Somers, Agundez and Pradell) at IEEE OCEANS 2026 in Monterey, California, on 21–24 September. The paper describes the open ROS2-based architecture that gives our BlueBoats more autonomy.',
    ],
    links: [{ label: 'OCEANS 2026', url: 'https://monterey26.oceansconference.org/' }],
  },
  {
    date: '2026-06-03',
    image: 'img/news/icra-2026-vienna.jpg',
    type: 'conference',
    title: [
      'Article a ICRA 2026, Viena',
      'Artículo en ICRA 2026, Viena',
      'Paper at ICRA 2026, Vienna',
    ],
    text: [
      'Hem presentat «Scaling Multi-Agent Reinforcement Learning for Underwater Acoustic Tracking via Autonomous Vehicles» (Gallici, Masmitja i Martín) a l’IEEE ICRA 2026 de Viena. Un simulador accelerat per GPU, fins a 30.000 vegades més ràpid que Gazebo, i una arquitectura basada en Transformers permeten entrenar flotes de vehicles que segueixen diversos objectius ràpids amb errors inferiors a 5 m.',
      'Hemos presentado «Scaling Multi-Agent Reinforcement Learning for Underwater Acoustic Tracking via Autonomous Vehicles» (Gallici, Masmitja y Martín) en el IEEE ICRA 2026 de Viena. Un simulador acelerado por GPU, hasta 30.000 veces más rápido que Gazebo, y una arquitectura basada en Transformers permiten entrenar flotas de vehículos que siguen varios objetivos rápidos con errores inferiores a 5 m.',
      'We presented “Scaling Multi-Agent Reinforcement Learning for Underwater Acoustic Tracking via Autonomous Vehicles” (Gallici, Masmitja and Martín) at IEEE ICRA 2026 in Vienna. A GPU-accelerated simulator, up to 30,000× faster than Gazebo, and a Transformer-based architecture let us train vehicle fleets that track several fast-moving targets with errors below 5 m.',
    ],
    links: [
      { label: 'arXiv', url: 'https://arxiv.org/abs/2505.08222' },
      { label: 'ICRA 2026', url: 'https://2026.ieee-icra.org/' },
    ],
  },
  {
    date: '2026-11-05',
    image: 'img/tectuga-concept.png',
    type: 'project',
    title: [
      'Neix la web de TECTUGA',
      'Nace la web de TECTUGA',
      'The TECTUGA website is live',
    ],
    text: [
      'Estrenem la pàgina del projecte, on anirem explicant les campanyes de marcatge, els avenços tecnològics i les novetats de l’equip.',
      'Estrenamos la página del proyecto, donde iremos contando las campañas de marcaje, los avances tecnológicos y las novedades del equipo.',
      'We are launching the project website, where we will share our tagging campaigns, technology progress and team news.',
    ],
  },
]
