// Temas de Milo para los libros de la Biblioteca de AulaPlus (mismo formato que knowledge.ts).
// El título de cada tema es igual al del libro: un cuaderno creado desde la Biblioteca usa siempre su tema.
import type { RawTopic } from "./knowledge";

export const LIBRARY_TOPICS: RawTopic[] = [
  {
    id: "library-paco-yunque",
    keys: ["paco yunque", "humberto grieve", "paco farina"],
    title: "Paco Yunque",
    area: "letras",
    intro:
      "**Paco Yunque** es un cuento realista de **César Vallejo** (escrito hacia 1931 y publicado en 1951) que denuncia la **desigualdad social** y el **abuso de poder** dentro de la escuela. Paco, un niño humilde cuya madre trabaja para la familia Grieve, sufre los abusos de **Humberto Grieve**, el hijo del patrón, mientras el **profesor** no actúa con justicia.",
    map: `
# Datos de la obra | Autor, género y contexto del cuento
- César Vallejo: poeta y narrador peruano nacido en Santiago de Chuco (1892–1938) > Los heraldos negros; Trilce
- Género narrativo: es un cuento realista con crítica social > Narrador en tercera persona
- Publicación: fue escrito hacia 1931 y se publicó después de la muerte del autor, en 1951 > Obra póstuma
#> Argumento | Lo que ocurre en el primer día de clases de Paco
- Llegada a la escuela: Paco llega por primera vez al colegio y se siente asustado > Niño del campo
- Humberto lo humilla: el hijo del patrón lo trata como su sirviente y lo llama "mi muchacho" > Lo obliga a sentarse a su lado
- Injusticia del profesor: Humberto llega tarde y no es castigado, y el maestro le da la razón > Favoritismo
- Robo de la tarea: Humberto arranca la hoja de Paco y la presenta como suya > El profesor lo felicita
- Desenlace: Paco Yunque, humillado e impotente, termina llorando > Final triste
# Personajes | Cada personaje representa a un grupo de la sociedad
- Paco Yunque: niño tímido, pobre y bueno que representa a los oprimidos > Hijo de una sirvienta
- Humberto Grieve: niño rico, abusivo y tramposo que representa el poder económico > Hijo del patrón
- Paco Fariña: compañero valiente y solidario que defiende a Paco > Rebeldía y justicia
- El profesor: autoridad que actúa con favoritismo hacia el poderoso > Complicidad de las instituciones
# Temas clave | Ideas que el cuento invita a reflexionar
- Justicia social: la escuela reproduce la desigualdad entre ricos y pobres > Privilegios por dinero
- Abuso de poder: el poder económico permite humillar a los más débiles > Bullying escolar
- Dignidad humana: Paco es tratado como un objeto y no como una persona > Derechos del niño
- Empatía: el lector siente la injusticia y valora la solidaridad > Ponerse en el lugar del otro`,
    example:
      "Cuando Humberto arranca la hoja de Paco y el profesor lo felicita como el mejor alumno, el cuento muestra cómo la **injusticia** se vuelve normal cuando las autoridades favorecen al poderoso.",
    apply: [
      ["¿Qué harías si vieras a un compañero tratar a otro como Humberto trata a Paco?", "Defendería al compañero como Paco Fariña, avisaría a un adulto de confianza y rechazaría el abuso, porque todos merecemos respeto."],
      ["¿Por qué el profesor no castiga a Humberto cuando llega tarde?", "Porque Humberto es hijo de un hombre rico y poderoso; el cuento critica ese favoritismo que convierte la escuela en un lugar injusto."],
    ],
    question: "¿Qué mensaje sobre la justicia social y la dignidad humana nos deja Vallejo con el final de Paco Yunque?",
  },
  {
    id: "library-caballero-carmelo",
    keys: ["caballero carmelo", "el carmelo", "ajiseco"],
    title: "El Caballero Carmelo",
    area: "letras",
    intro:
      "**El Caballero Carmelo** es un cuento de **Abraham Valdelomar** (premiado en 1913) que recuerda con **nostalgia** la vida familiar en **Pisco**. Narra la historia del Carmelo, un gallo de pelea noble que vence al **Ajiseco** en una pelea por Fiestas Patrias y luego muere a causa de sus heridas, rodeado del cariño de la familia.",
    map: `
# Datos de la obra | Autor, género y estilo
- Abraham Valdelomar: escritor iqueño (1888–1919) que firmaba como "El Conde de Lemos" > Revista Colónida; Posmodernismo
- Género narrativo: es un cuento criollo narrado en primera persona por un niño > Narrador protagonista y testigo
- Premio: ganó el concurso del diario La Nación en 1913 y dio título a un libro en 1918 > Cuento premiado
#> Argumento | La historia del gallo de la familia
- El regalo: el padre regresa de viaje y trae al Carmelo, un gallo de hermosa figura > Alegría familiar
- La apuesta: el padre lleva al Carmelo a pelear por Fiestas Patrias en San Andrés > 28 de julio
- La pelea: el Carmelo lucha con valentía contra el Ajiseco y gana > Victoria heroica
- La muerte: herido de gravedad, muere días después cuidado por los niños > Final triste
# Personajes | Quiénes participan en el relato
- El Carmelo: gallo viejo, noble, valiente y leal como un caballero > Héroe del cuento
- El narrador: niño sensible que recuerda su infancia con cariño > Primera persona
- El padre: jefe del hogar que trae el gallo y decide llevarlo a pelear > Autoridad familiar
- La familia: madre y hermanos que quieren y cuidan al Carmelo > Jesús; Roberto; Anfiloquio
- El Ajiseco: gallo rival, joven y fuerte > Antagonista
# Temas clave | Valores y sentimientos del relato
- Memoria familiar: el relato es un recuerdo de la niñez y del hogar > Infancia en Pisco
- Nobleza: el Carmelo representa el honor y el valor hasta el final > Lealtad
- Nostalgia: añoranza de la vida provinciana, el mar y el pueblo > Melancolía
- Lo criollo: muestra costumbres de la costa como las peleas de gallos > Fiestas patrias`,
    example:
      "La forma en que los niños cuidan al Carmelo herido hasta su último día muestra la **memoria familiar** y la **nobleza**: el gallo es tratado como un miembro más de la familia.",
    apply: [
      ["¿Por qué el autor llama «caballero» al gallo Carmelo?", "Porque se comporta con nobleza, valor y lealtad, como un caballero andante que lucha con honor hasta el final."],
      ["¿Qué recurso usa Valdelomar al darle cualidades humanas al gallo?", "La personificación: el Carmelo parece tener honor, dignidad y sentimientos como una persona."],
    ],
    question: "¿Cómo transmite Valdelomar la nostalgia por su infancia en Pisco a través de la historia del Carmelo?",
  },
  {
    id: "library-tradiciones-peruanas",
    keys: ["tradiciones peruanas", "ricardo palma", "camisa de margarita", "alacran de fray gomez"],
    title: "Tradiciones Peruanas",
    area: "letras",
    intro:
      "**Tradiciones Peruanas** es la colección de relatos breves de **Ricardo Palma** (1833–1919), publicada en series entre 1872 y 1910. Cada **tradición** mezcla un hecho **histórico** con la **leyenda**, el **humor** y los **refranes** populares para retratar la vida del **Virreinato** y los inicios de la **República**.",
    map: `
# Datos de la obra | Autor y especie literaria
- Ricardo Palma: escritor romántico limeño (1833–1919) > El bibliotecario mendigo; Reconstruyó la Biblioteca Nacional
- La tradición: especie narrativa creada por Palma que une historia y ficción > Relato breve
- Publicación: se publicó en varias series entre 1872 y 1910 > Tradiciones en salsa verde
# Características | Rasgos que distinguen a una tradición
- Historia y leyenda: parte de datos reales y les añade anécdotas populares > Crónicas antiguas
- Humor e ironía: narra con picardía y gracia los defectos de la sociedad > Sátira
- Lenguaje popular: usa refranes, dichos y peruanismos > Habla limeña
- Narrador conversador: comenta los hechos y le habla directamente al lector > Paréntesis histórico
# Ejemplos de tradiciones | Relatos muy conocidos de la colección
- La camisa de Margarita: un padre orgulloso solo acepta una camisa como dote y esta termina llena de joyas > Ingenio
- El alacrán de fray Gómez: un fraile convierte un alacrán en joya para ayudar a un pobre > Milagro y humor
- Los ratones de fray Martín: san Martín de Porres hace que perros, gatos y ratones coman juntos > Convivencia
# Temas clave | Lo que la obra aporta a la cultura peruana
- Identidad cultural: rescata costumbres, personajes y lenguaje del Perú > Lima virreinal
- Sátira: critica la vanidad, la hipocresía y los abusos de poder > Burla de autoridades
- Historia: acerca el pasado de forma entretenida > Virreinato y República
- Tradición oral: conserva relatos que pasaban de boca en boca > Memoria popular`,
    example:
      "En **La camisa de Margarita**, Palma usa un dato de la Lima colonial y lo convierte en una historia graciosa: la camisa sencilla que pide el padre termina valiendo una fortuna, una burla al **orgullo** de la época.",
    apply: [
      ["¿En qué se diferencia una tradición de un relato de historia?", "La tradición parte de hechos históricos, pero les añade leyenda, humor y comentarios del narrador; no busca solo informar, sino entretener y criticar."],
      ["¿Por qué se dice que Palma usa la sátira?", "Porque con humor e ironía se burla de la vanidad, la hipocresía y los abusos de las autoridades y nobles coloniales."],
    ],
    question: "¿Qué elementos combina Ricardo Palma en sus tradiciones y por qué son importantes para la identidad peruana?",
  },
  {
    id: "library-rios-profundos",
    keys: ["rios profundos", "jose maria arguedas", "arguedas", "zumbayllu"],
    title: "Los Ríos Profundos",
    area: "letras",
    intro:
      "**Los Ríos Profundos** (1958) es la novela de **José María Arguedas** en la que **Ernesto**, un adolescente, recorre los Andes y vive internado en un colegio de **Abancay**. La obra muestra el encuentro y el choque entre el **mundo andino quechua** y el **mundo occidental de los hacendados**, y la profunda relación del protagonista con la **naturaleza**.",
    map: `
# Datos de la obra | Autor, corriente y narrador
- José María Arguedas: novelista y antropólogo andahuaylino (1911–1969) que hablaba quechua y castellano > Yawar Fiesta; Todas las sangres
- Indigenismo: la novela muestra el mundo andino desde adentro > Neoindigenismo
- Narrador: Ernesto cuenta su propia historia en primera persona > Recuerdo de la adolescencia
#> Argumento | El recorrido de Ernesto
- Cusco: Ernesto ve los muros incaicos que parecen vivos y conoce al Viejo, un hacendado avaro > Piedras que hierven
- El internado de Abancay: su padre lo deja en un colegio religioso donde sufre soledad y violencia > Padre Director
- El zumbayllu: un trompo que canta lo consuela y lo une con sus compañeros > Música andina
- El motín de las chicheras: doña Felipa encabeza el reparto de la sal entre los pobres > Rebelión popular
- La peste: los colonos bajan a Abancay a pedir una misa contra el tifus > Ernesto deja el colegio
# Personajes | Figuras principales de la novela
- Ernesto: adolescente sensible que ama la naturaleza y la cultura quechua > Vive entre dos mundos
- Gabriel: padre de Ernesto y abogado que viaja de pueblo en pueblo > Itinerante
- El Padre Director: autoridad del colegio que defiende a los hacendados > Orden y control
- Doña Felipa: líder de las chicheras y símbolo de la rebeldía popular > Valentía
# Temas clave | Ideas centrales de la obra
- Multiculturalidad: conviven y chocan el mundo andino y el occidental > Quechua y castellano
- Cosmovisión andina: ríos, piedras y plantas están vivos y dialogan con el ser humano > El río Pachachaca
- Conflicto social: los colonos son explotados por los hacendados > Injusticia
- Búsqueda de identidad: Ernesto busca su lugar entre dos culturas > Soledad`,
    example:
      "Cuando Ernesto escucha cantar al **zumbayllu**, siente que el trompo une la música andina con el colegio de Abancay: es un símbolo de la **unión de culturas** que recorre toda la novela.",
    apply: [
      ["¿Qué representa el río Pachachaca para Ernesto?", "Representa la fuerza, la pureza y la permanencia de la naturaleza andina; le da valor y consuelo frente a la violencia del internado."],
      ["¿Por qué es importante el motín de las chicheras?", "Porque muestra la rebeldía del pueblo frente a la injusticia: las mujeres reparten entre los pobres la sal que estaba acaparada."],
    ],
    question: "¿Cómo muestra Arguedas el encuentro entre el mundo andino y el mundo occidental a través de Ernesto?",
  },
  {
    id: "library-historia-peru-tahuantinsuyo",
    keys: ["historia del peru y el tahuantinsuyo"],
    title: "Historia del Perú y el Tahuantinsuyo",
    area: "sociales",
    intro:
      "La **historia del Perú** va desde las **culturas preincas** (Caral, Chavín, Paracas, Mochica, Nasca, Wari) y el **Tahuantinsuyo** hasta la **Conquista** (1532), el **Virreinato** (desde 1542), la **Independencia** (proclamada el 28 de julio de 1821 y consolidada en Ayacucho en 1824) y la **República**.",
    map: `
#> Culturas preincas | Sociedades que florecieron antes de los incas
- Caral: la civilización más antigua de América, en el valle de Supe (c. 3000 a. C.) > Pirámides; Plazas circulares
- Chavín: cultura matriz de los Andes según Julio C. Tello (c. 1200–200 a. C.) > Lanzón monolítico; Cabezas clavas
- Paracas: cultura de Ica famosa por sus mantos y trepanaciones craneanas > Necrópolis de Wari Kayan
- Mochica: cultura de la costa norte con huacos retrato y gran ingeniería hidráulica > Señor de Sipán; Huaca de la Luna
- Wari: primer Estado expansivo andino con ciudades planificadas (c. 600–1000 d. C.) > Ayacucho; Pikillaqta
# El Tahuantinsuyo | Organización del Imperio inca
- Expansión: Pachacútec inicia la expansión tras vencer a los chancas (c. 1438) > Túpac Yupanqui; Huayna Cápac
- Cuatro suyos: el territorio se dividía en Chinchaysuyo, Collasuyo, Antisuyo y Contisuyo > Capital Cusco
- Ayllu: grupo de familias unidas por parentesco que trabajaba la tierra en común > Base de la sociedad
- Reciprocidad: intercambio de trabajo y ayuda mutua entre familias > Ayni; Minka
- Redistribución: el Estado almacenaba productos en colcas y los repartía > Mita; Qhapaq Ñan
#> Conquista y Virreinato | Dominio español desde 1532
- Conquista: Pizarro captura a Atahualpa en Cajamarca en 1532, quien es ejecutado en 1533 > Fin con Túpac Amaru I (1572)
- Virreinato del Perú: se crea en 1542 y su primer virrey es Blasco Núñez Vela > Leyes Nuevas
- Reformas toledanas: el virrey Francisco de Toledo organiza reducciones y la mita minera > Potosí
- Túpac Amaru II: encabeza en 1780 la gran rebelión contra los abusos coloniales > Precursor
#> Independencia y República | Del Perú libre a la vida republicana
- Proclamación: José de San Martín proclama la independencia en Lima el 28 de julio de 1821 > Protectorado
- Consolidación: las batallas de Junín y Ayacucho (1824) sellan la independencia > Bolívar; Sucre
- Primer militarismo y guano: caudillos militares (1821–1845) y prosperidad falaz del guano (1845–1872) > Ramón Castilla
- Guerra con Chile: conflicto de 1879 a 1883 > Miguel Grau; Francisco Bolognesi; Andrés A. Cáceres`,
    example:
      "La **redistribución** inca funcionaba así: los ayllus entregaban trabajo al Estado mediante la mita, y el Estado guardaba los productos en las colcas para repartirlos en épocas de sequía o guerra.",
    apply: [
      ["¿En qué se diferencia el ayni de la mita?", "El ayni es ayuda mutua entre familias del ayllu; la mita es el trabajo por turnos que se debía al Estado inca."],
      ["¿Por qué se dice que la independencia se proclamó en 1821 pero se consolidó en 1824?", "Porque San Martín la proclamó en Lima en 1821, pero los realistas seguían en la sierra hasta su derrota en Junín y Ayacucho en 1824."],
    ],
    question: "¿Cómo se organizaba la economía del Tahuantinsuyo a partir de la reciprocidad y la redistribución?",
  },
  {
    id: "library-geografia-biodiversidad",
    keys: ["geografia y biodiversidad del peru", "biodiversidad del peru", "regiones naturales", "ocho regiones", "pulgar vidal", "ecorregiones"],
    title: "Geografía y Biodiversidad del Perú",
    area: "sociales",
    intro:
      "El Perú es un país **megadiverso** gracias a la cordillera de los **Andes**, la **corriente de Humboldt** y la **Amazonía**. **Javier Pulgar Vidal** lo dividió en **ocho regiones naturales** según la altitud, y **Antonio Brack Egg** en **once ecorregiones**. La **Amazonía**, que cubre cerca del 60 % del territorio, y regiones como **San Martín** concentran gran parte de su riqueza natural.",
    map: `
#> Ocho regiones naturales | Clasificación de Javier Pulgar Vidal según la altitud
- Chala: costa desértica de 0 a 500 msnm > Algarrobo; Totora
- Yunga: valles soleados de 500 a 2300 msnm > Chirimoya; Palta
- Quechua: clima templado de 2300 a 3500 msnm > Maíz; Papa
- Suni: zona fría de 3500 a 4000 msnm > Quinua; Olluco
- Puna: pastos de ichu de 4000 a 4800 msnm > Alpaca; Vicuña
- Janca: nieves perpetuas de 4800 a 6768 msnm > Huascarán; Cóndor
- Rupa Rupa: selva alta lluviosa de 400 a 1000 msnm > Café; Gallito de las rocas
- Omagua: selva baja de 80 a 400 msnm > Paiche; Castaña
# Ecorregiones | Clasificación de Antonio Brack Egg en once ecorregiones
- Mares: mar frío de la Corriente Peruana y mar tropical > Anchoveta
- Costa y bosques secos: desierto del Pacífico, bosque seco ecuatorial y bosque tropical del Pacífico > Tumbes
- Andes: serranía esteparia, puna y altos Andes, y páramo > Ichu
- Selva: selva alta, bosque tropical amazónico y sabana de palmeras > Yungas; Pampas del Heath
# La Amazonía | El bosque tropical que cubre la mayor parte del país
- Extensión: ocupa cerca del 60 % del territorio peruano > Loreto; Ucayali; Madre de Dios
- Clima: es cálido y húmedo con lluvias abundantes > Bosque tropical
- Biodiversidad: alberga miles de especies de plantas y animales > Delfín rosado; Caoba
- Grandes ríos: son vías de transporte y fuente de vida > Amazonas; Ucayali; Huallaga
# Región San Martín | Selva alta del nororiente peruano
- Ubicación: está en la selva alta y la recorren los ríos Huallaga y Mayo > Moyobamba; Tarapoto
- Producción: destaca por el café, el cacao y el arroz > Agricultura
- Áreas protegidas: conserva sus bosques en espacios protegidos > Parque Nacional del Río Abiseo; Bosque de Protección Alto Mayo
- Riqueza natural: es famosa por sus orquídeas, cataratas y aves > Ciudad de las orquídeas`,
    example:
      "Si subes desde Lima hasta el Huascarán atraviesas varias **regiones naturales**: la chala en la costa, la yunga en los valles, la quechua, la suni, la puna y finalmente la janca con nieves perpetuas.",
    apply: [
      ["¿En qué región natural se cultivan principalmente el maíz y la papa?", "En la región quechua, entre 2300 y 3500 msnm, por su clima templado."],
      ["¿Por qué se dice que el Perú es un país megadiverso?", "Porque los Andes, la corriente de Humboldt y la Amazonía crean muchísimos climas y ecosistemas con una enorme variedad de especies."],
    ],
    question: "¿Cómo influyen la altitud y el relieve en la diversidad de regiones naturales del Perú?",
  },
  {
    id: "library-anatomia-salud",
    keys: ["anatomia humana y salud"],
    title: "Anatomía Humana y Salud",
    area: "ciencias",
    intro:
      "El cuerpo humano funciona gracias a **sistemas** que trabajan juntos: el **digestivo** transforma y absorbe los nutrientes, el **respiratorio** realiza el intercambio de gases, el **circulatorio** transporta la sangre y los nutrientes, y el **nervioso** coordina los estímulos y las respuestas. Cuidarlos con **hábitos saludables** previene enfermedades.",
    map: `
#> Sistema digestivo | Transforma los alimentos en nutrientes y los absorbe
- Boca: tritura los alimentos y la saliva inicia la digestión > Dientes; Glándulas salivales
- Estómago: el jugo gástrico transforma el bolo alimenticio en quimo > Ácido clorhídrico
- Intestino delgado: absorbe la mayoría de nutrientes por sus vellosidades > Duodeno
- Intestino grueso: absorbe agua y forma las heces > Colon
- Glándulas anexas: el hígado produce bilis y el páncreas jugo pancreático > Hígado; Páncreas
#> Sistema respiratorio | Intercambio de gases y oxigenación
- Vías respiratorias: llevan el aire limpio y tibio a los pulmones > Fosas nasales; Laringe; Tráquea; Bronquios
- Alvéolos: pequeñas bolsas de los pulmones donde ocurre la hematosis > Intercambio de O₂ y CO₂
- Inspiración: el diafragma baja y el aire entra a los pulmones > Entra oxígeno
- Espiración: el diafragma sube y el aire sale de los pulmones > Sale dióxido de carbono
# Sistema circulatorio | Transporte de sangre, oxígeno y nutrientes
- Corazón: músculo con dos aurículas y dos ventrículos que bombea la sangre > Cuatro cavidades
- Vasos sanguíneos: conducen la sangre por todo el cuerpo > Arterias; Venas; Capilares
- Sangre: tejido líquido formado por plasma y células sanguíneas > Glóbulos rojos; Glóbulos blancos; Plaquetas
- Circulación doble: recorrido menor por los pulmones y mayor por todo el cuerpo > Pulmonar; Sistémica
# Sistema nervioso | Coordinación de estímulos y respuestas
- Neurona: célula que transmite impulsos nerviosos > Dendritas; Axón
- Sistema nervioso central: procesa la información y da órdenes > Encéfalo; Médula espinal
- Sistema nervioso periférico: conecta el sistema central con el resto del cuerpo > Nervios craneales; Nervios raquídeos
- Acto reflejo: respuesta rápida e involuntaria controlada por la médula espinal > Retirar la mano del fuego
# Prevención y salud | Hábitos para cuidar el cuerpo
- Alimentación balanceada: incluye frutas, verduras, proteínas y agua > Menos azúcar y sal
- Actividad física: fortalece el corazón, los pulmones y los músculos > Ejercicio diario
- Descanso: los adolescentes necesitan de 8 a 10 horas de sueño > Mejor memoria
- Higiene y prevención: evita infecciones y daños al organismo > Lavado de manos; Vacunas; No fumar`,
    example:
      "Al comer un pan, la **boca** lo tritura, el **estómago** lo convierte en quimo, el **intestino delgado** absorbe sus nutrientes y el **sistema circulatorio** los lleva a todas las células, mientras el **respiratorio** aporta el oxígeno para obtener energía.",
    apply: [
      ["¿Por qué sentimos que respiramos más rápido al correr?", "Porque los músculos necesitan más oxígeno y producen más CO₂; el sistema nervioso ordena aumentar la respiración y los latidos del corazón."],
      ["¿Qué pasaría si las vellosidades intestinales se dañaran?", "El intestino delgado absorbería menos nutrientes y la persona podría desnutrirse aunque coma bien."],
    ],
    question: "¿Cómo trabajan juntos los sistemas digestivo, respiratorio, circulatorio y nervioso para mantenernos vivos?",
  },
  {
    id: "library-ecologia-amazonica",
    keys: ["ecologia y medio ambiente amazonico", "ecologia amazonica", "medio ambiente amazonico", "deforestacion amazonica"],
    title: "Ecología y Medio Ambiente Amazónico",
    area: "ciencias",
    intro:
      "La **Amazonía** es el bosque tropical más grande del planeta y un **ecosistema** lleno de vida. Sus **cadenas tróficas**, su **biodiversidad** y los **ciclos del agua y del carbono** regulan el clima, pero la **deforestación** y el **cambio climático** la amenazan; por eso es necesaria la **conservación sostenible**.",
    map: `
# El ecosistema amazónico | Seres vivos y ambiente físico relacionados
- Factores bióticos: son los seres vivos del bosque > Plantas; Animales; Hongos
- Factores abióticos: son los elementos físicos del ambiente > Agua; Luz; Suelo; Temperatura
- Estratos del bosque: la vegetación se organiza en capas de distinta altura > Sotobosque; Dosel; Árboles emergentes
#> Cadena trófica | Flujo de energía de un ser vivo a otro
- Productores: plantas que fabrican su alimento por fotosíntesis > Árboles; Hojas
- Consumidores primarios: herbívoros que comen plantas > Sachavaca; Ronsoco
- Consumidores secundarios: carnívoros que comen herbívoros > Serpientes; Ranas
- Consumidores terciarios: grandes depredadores > Jaguar; Águila arpía
- Descomponedores: reciclan la materia muerta y devuelven nutrientes al suelo > Hongos; Bacterias
# Biodiversidad | Variedad de flora y fauna amazónica
- Flora: árboles maderables, frutales y plantas medicinales > Caoba; Castaña; Aguaje; Camu camu
- Fauna: mamíferos, aves, peces y reptiles únicos > Delfín rosado; Paiche; Guacamayo; Anaconda
# Ciclos de la naturaleza | Procesos que regulan el clima
- Ciclo del agua: los árboles liberan vapor por evapotranspiración y forman lluvias > Ríos voladores
- Ciclo del carbono: las plantas captan CO₂ en la fotosíntesis y lo almacenan en su madera > Sumidero de carbono
# Amenazas | Problemas que dañan la Amazonía
- Deforestación: pérdida de bosque por tala, agricultura migratoria e incendios > Tala ilegal
- Minería ilegal: contamina los ríos con mercurio > Madre de Dios
- Cambio climático: provoca sequías, inundaciones y aumento de la temperatura > Más CO₂
# Conservación sostenible | Formas de proteger el bosque
- Áreas Naturales Protegidas: espacios donde se conserva la biodiversidad > Manu; Pacaya Samiria; Bahuaja-Sonene
- Uso sostenible: aprovechar el bosque sin destruirlo > Castaña; Agroforestería; Ecoturismo
- Acción ciudadana: reforestar, consumir responsablemente y respetar a los pueblos indígenas > Reducir; Reutilizar; Reciclar`,
    example:
      "En la cadena **hojas → oruga → rana → serpiente → águila arpía**, si se tala el bosque desaparecen los productores y toda la cadena se rompe, afectando incluso al gran depredador.",
    apply: [
      ["¿Por qué la deforestación aumenta el calentamiento global?", "Porque al talar o quemar árboles se libera el carbono que almacenaban y hay menos plantas para absorber CO₂."],
      ["¿Qué pasaría si desaparecieran los descomponedores?", "La materia muerta se acumularía y el suelo perdería nutrientes, por lo que las plantas no podrían crecer bien."],
    ],
    question: "¿Por qué la conservación de la Amazonía es importante para el clima del Perú y del planeta?",
  },
  {
    id: "library-gramatica-tildacion",
    keys: ["gramatica y reglas de tildacion", "reglas de tildacion", "tilde diacritica", "diptongo", "hiato", "triptongo"],
    title: "Gramática y Reglas de Tildación",
    area: "letras",
    intro:
      "La **tilde** se escribe sobre la sílaba tónica solo cuando lo indican las reglas. Las palabras **agudas** la llevan si terminan en n, s o vocal; las **graves**, si no terminan en n, s o vocal; las **esdrújulas** y **sobresdrújulas**, siempre. También hay reglas para el **diptongo**, el **hiato**, el **triptongo** y la **tilde diacrítica**.",
    map: `
# Reglas generales | Según la posición de la sílaba tónica
- Agudas: tónica en la última sílaba y llevan tilde si terminan en n, s o vocal > Canción; Compás; Café
- Graves: tónica en la penúltima sílaba y llevan tilde si no terminan en n, s o vocal > Árbol; Lápiz; Cárcel
- Esdrújulas: tónica en la antepenúltima sílaba y siempre llevan tilde > Música; Pájaro; Brújula
- Sobresdrújulas: tónica antes de la antepenúltima sílaba y siempre llevan tilde > Entrégaselo; Dígamelo
# Concurrencia vocálica | Diptongo, triptongo e hiato
- Diptongo: dos vocales en una sílaba, una abierta con una cerrada átona o dos cerradas > Aire; Ciudad; Cuidado
- Triptongo: tres vocales en una sílaba con una abierta entre dos cerradas > Uruguay; Buey
- Hiato simple: dos vocales abiertas en sílabas distintas que siguen las reglas generales > Poeta; León
- Hiato acentual: vocal cerrada tónica junto a una abierta, siempre con tilde en la cerrada > Día; Río; Baúl; Maíz
# Tilde diacrítica | Distingue palabras que se escriben igual
- Tú y tu: tú es pronombre y tu es posesivo > Tú tienes tu libro
- Él y el: él es pronombre y el es artículo > Él trajo el cuaderno
- Sí y si: sí afirma y si expresa condición > Si vienes, te diré que sí
- Más y mas: más indica cantidad y mas significa pero > Quiero más, mas no puedo
- Interrogativos y exclamativos: llevan tilde cuando preguntan o exclaman > Qué; Cómo; Dónde; Cuándo
# Casos especiales | Normas que suelen confundir
- Monosílabos: no llevan tilde salvo la diacrítica > Fue; Dio; Vio; Ti
- Solo y demostrativos: se escriben sin tilde según la RAE (2010) > Solo; Este; Ese
- Adverbios en mente: conservan la tilde del adjetivo > Rápidamente; Fácilmente`,
    example:
      "**Canción** es aguda y termina en n, por eso lleva tilde; **reloj** también es aguda, pero termina en j, así que no la lleva; **día** lleva tilde por ser hiato acentual.",
    apply: [
      ["¿Por qué «lápiz» lleva tilde y «examen» no?", "Ambas son graves: «lápiz» termina en z (no es n, s ni vocal), por eso lleva tilde; «examen» termina en n, así que no la lleva."],
      ["¿Por qué «país» lleva tilde si es aguda terminada en s y «pais» no existe?", "Lleva tilde por dos razones: es aguda terminada en s y además tiene hiato acentual (pa-ís), con la vocal cerrada tónica."],
    ],
    question: "¿Cómo decides si una palabra lleva tilde según su sílaba tónica y su terminación?",
  },
  {
    id: "library-comprension-lectora",
    keys: ["tecnicas de comprension lectora", "comprension lectora", "idea principal", "ideas secundarias"],
    title: "Técnicas de Comprensión Lectora",
    area: "letras",
    intro:
      "**Comprender un texto** es construir su significado de forma activa. Para lograrlo se identifica el **tema** y la **idea principal**, se distinguen las **ideas secundarias** y los **detalles**, se **infiere** la información implícita, se reconoce la **intención del autor** y se elabora un **resumen** claro.",
    map: `
#> Niveles de comprensión | De lo explícito a la opinión crítica
- Nivel literal: reconoce lo que el texto dice de manera explícita > Datos; Personajes; Lugares
- Nivel inferencial: deduce lo que no está escrito directamente > Causas; Conclusiones
- Nivel crítico: opina y valora el texto con argumentos > Juicio propio
#> Lectura activa | Tres momentos de la lectura
- Antes de leer: se fija el propósito y se hacen predicciones con el título y las imágenes > Hipótesis
- Durante la lectura: se subraya, se pregunta y se relee lo difícil > Vocabulario por contexto
- Después de leer: se resume y se comprueban las predicciones > Organizadores visuales
# Ideas del texto | Cómo encontrar lo importante
- Tema: responde a la pregunta de qué trata el texto en una frase corta > La deforestación
- Idea principal: es lo más importante que se dice del tema en una oración completa > Explícita o implícita
- Ideas secundarias: amplían, explican o dan ejemplos de la idea principal > Ejemplos; Explicaciones
- Detalles: datos específicos que apoyan a las ideas secundarias > Fechas; Cifras
# Inferencia e intención | Leer entre líneas
- Inferencia: deducir información con pistas del texto y lo que ya sabemos > Llegó empapado (llovía)
- Informar: el autor da datos o explica un tema > Noticia; Texto científico
- Persuadir: el autor busca convencer con argumentos > Artículo de opinión; Publicidad
- Entretener y expresar: el autor narra historias o comparte sentimientos > Cuento; Poema
#> Elaborar un resumen | Pasos para resumir con claridad
- Leer todo el texto: se reconoce el tema general > Primera lectura
- Ideas por párrafo: se identifica la idea principal de cada párrafo > Sumillado
- Eliminar lo accesorio: se quitan ejemplos y repeticiones > Subrayado
- Redactar: se unen las ideas con conectores y con palabras propias > Además; Por eso; Finalmente`,
    example:
      "En el texto «Juan llegó empapado y dejó el paraguas roto en la puerta», el **nivel literal** dice que Juan llegó mojado; el **nivel inferencial** permite deducir que llovía fuerte y que el viento rompió el paraguas.",
    apply: [
      ["¿Cómo distingues la idea principal de una idea secundaria?", "Si quitas la idea y el texto pierde su sentido, es la principal; si el texto se entiende igual, es secundaria porque solo amplía o ejemplifica."],
      ["Un aviso dice «¡Compra ya el mejor cuaderno del Perú!». ¿Cuál es su intención?", "Persuadir: busca convencer al lector de comprar el producto."],
    ],
    question: "¿Qué pasos sigues para encontrar la idea principal y elaborar un buen resumen de un texto?",
  },
];
