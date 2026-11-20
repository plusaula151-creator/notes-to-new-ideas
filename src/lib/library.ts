// Biblioteca de AulaPlus: catálogo precargado (viaja dentro de la app, funciona sin internet)
// y textos propios del estudiante guardados en el dispositivo.
import type { Notebook } from "@/lib/aulaplus";
import { digestSource } from "@/lib/tutor";
import { cleanImportedText } from "@/lib/clean-text";

export type LibraryCategory = "literatura" | "historia" | "ciencias" | "comunicacion";
export type LibraryBook = {
  id: string;
  title: string;
  /** Autor de la obra o área de estudio. */
  author: string;
  category: LibraryCategory | "propios";
  tone: string;
  synopsis: string;
  themes: string[];
  /** Texto completo de estudio que se envía al cuaderno. */
  content: string;
};

export const libraryCategories: { id: LibraryCategory; label: string; tone: string }[] = [
  { id: "literatura", label: "Literatura Peruana", tone: "peach" },
  { id: "historia", label: "Historia y Geografía", tone: "lilac" },
  { id: "ciencias", label: "Ciencias y Anatomía", tone: "mint" },
  { id: "comunicacion", label: "Comunicación", tone: "sky" },
];

const book = (b: Omit<LibraryBook, "tone"> & { category: LibraryCategory }): LibraryBook => ({
  ...b,
  tone: libraryCategories.find((c) => c.id === b.category)!.tone,
});

export const libraryCatalog: LibraryBook[] = [
  // ===== LITERATURA PERUANA =====
  book({
    id: "paco-yunque",
    category: "literatura",
    title: "Paco Yunque",
    author: "César Vallejo",
    synopsis:
      "Cuento sobre la desigualdad social, el abuso de poder y el maltrato escolar. Paco, hijo de una trabajadora al servicio de la familia Grieve, llega a la escuela y es intimidado por Humberto Grieve, mientras el profesor no interviene de forma justa.",
    themes: ["Justicia social", "Dignidad humana", "Empatía"],
    content: `Paco Yunque — César Vallejo
Autor: César Vallejo (Santiago de Chuco, 1892 – París, 1938), poeta y narrador peruano, autor de Los heraldos negros y Trilce. Escribió el cuento hacia 1931 y se publicó después de su muerte, en 1951.
Género: narrativo. Especie: cuento realista con crítica social.

Argumento
Paco Yunque es un niño humilde que viene del campo y llega por primera vez a la escuela. Su madre trabaja como sirvienta en la casa de la familia Grieve, una de las más poderosas del pueblo. Por eso Humberto Grieve, el hijo del patrón, trata a Paco como si fuera su sirviente: lo llama "mi muchacho", lo obliga a sentarse a su lado y lo jala de un lado a otro.
Humberto llega tarde a clase y el profesor no lo castiga, aunque sí castigaría a otros alumnos. Paco Fariña, un compañero valiente, defiende a Paco Yunque y denuncia los abusos, pero el profesor da la razón a Humberto por ser hijo de un hombre rico.
Durante la clase, el profesor pide escribir una lección. Paco Yunque hace bien su trabajo, pero Humberto le arranca la hoja y la presenta como propia. Al final el profesor felicita a Humberto Grieve como el mejor alumno, mientras Paco Yunque, humillado e impotente, termina llorando en silencio.

Personajes
- Paco Yunque: niño tímido, pobre y bueno; representa a los oprimidos.
- Humberto Grieve: niño rico, abusivo y tramposo; representa el poder económico que somete a los demás.
- Paco Fariña: compañero solidario y justo; representa la rebeldía y la defensa de la dignidad.
- El profesor: autoridad que actúa con favoritismo; muestra la complicidad de las instituciones con los poderosos.
- La madre de Paco: trabajadora al servicio de los Grieve.

Temas clave
- Justicia social: la escuela reproduce la desigualdad entre ricos y pobres.
- Abuso de poder: el dinero del padre de Humberto le da privilegios.
- Dignidad humana: Paco es tratado como objeto y no como persona.
- Empatía: el lector siente la injusticia y valora la solidaridad de Paco Fariña.
- Maltrato escolar (bullying) y la responsabilidad de los adultos de intervenir.

Mensaje
El cuento denuncia que la injusticia social empieza desde la niñez y nos invita a no ser indiferentes ante el abuso: la educación debe tratar a todos con igualdad.`,
  }),
  book({
    id: "caballero-carmelo",
    category: "literatura",
    title: "El Caballero Carmelo",
    author: "Abraham Valdelomar",
    synopsis:
      "Relato entrañable del hogar provinciano y la vida familiar en Pisco. El Carmelo, un gallo de pelea veterano y noble, enfrenta al Ajiseco; tras vencer con valentía, queda gravemente herido y muere rodeado del afecto de la familia.",
    themes: ["Memoria familiar", "Nobleza", "Nostalgia", "Lo criollo"],
    content: `El Caballero Carmelo — Abraham Valdelomar
Autor: Abraham Valdelomar (Ica, 1888 – Ayacucho, 1919), narrador, poeta y periodista; firmaba como "El Conde de Lemos". Impulsó la revista Colónida y es figura del posmodernismo peruano.
Obra: cuento ganador del concurso del diario La Nación en 1913; luego dio título al libro El Caballero Carmelo (1918).
Género: narrativo. Especie: cuento. Narrador: protagonista y testigo; un niño (el propio autor recordando su infancia) que cuenta en primera persona.

Argumento
En Pisco, el padre del narrador regresa de un viaje y trae de regalo un gallo de pelea de hermosa figura: el Carmelo. Toda la familia lo recibe con alegría y lo cuida con cariño. Con el tiempo el gallo envejece, pero conserva su porte noble.
Un día el padre acepta una apuesta y lleva al Carmelo a una pelea de gallos en las fiestas de Fiestas Patrias (28 de julio), en el vecino pueblo de San Andrés, contra el Ajiseco, un gallo joven y fuerte. Los niños sufren al saberlo. En la pelea, el Carmelo lucha con valentía y vence, pero queda gravemente herido.
De regreso a casa, la familia lo cura con dedicación, sobre todo los niños. Sin embargo, el gallo se debilita día a día y finalmente muere, rodeado del afecto de todos. Los hermanos lo recuerdan como un verdadero caballero.

Personajes
- El Carmelo: gallo noble, valiente y leal; se le describe casi como un caballero andante.
- El narrador (niño): sensible y observador; recuerda su infancia con nostalgia.
- El padre: autoridad del hogar; trae el gallo y decide llevarlo a pelear.
- La madre y los hermanos (entre ellos Jesús, Roberto y Anfiloquio): familia unida que quiere al Carmelo.
- El Ajiseco: gallo rival, joven y fuerte.

Temas clave
- Memoria familiar: el relato es un recuerdo de la infancia y del hogar.
- Nobleza: el Carmelo representa la lealtad, el honor y el valor hasta el final.
- Nostalgia: añoranza de la vida provinciana, del mar y del pueblo de Pisco.
- Lo criollo: costumbres de la costa peruana, como las peleas de gallos y las fiestas patronales y patrias.

Recursos y estilo
Lenguaje poético con descripciones del paisaje costeño, personificación del gallo, tono tierno y melancólico. Es un ejemplo del cuento criollo y del posmodernismo peruano.`,
  }),
  book({
    id: "tradiciones-peruanas",
    category: "literatura",
    title: "Tradiciones Peruanas",
    author: "Ricardo Palma",
    synopsis:
      "Relatos breves que combinan historia, humor, refranes y costumbres del Virreinato y comienzos de la República, mezclando datos históricos con anécdotas populares y lenguaje ágil.",
    themes: ["Identidad cultural", "Sátira", "Historia", "Tradición oral"],
    content: `Tradiciones Peruanas — Ricardo Palma
Autor: Ricardo Palma (Lima, 1833 – Miraflores, 1919), escritor romántico peruano. Tras la Guerra con Chile reconstruyó la Biblioteca Nacional pidiendo libros donados, por lo que lo llamaron "el bibliotecario mendigo".
Obra: colección de relatos publicada en varias series entre 1872 y 1910.
Género: narrativo. Especie: la "tradición", creada por Palma.

¿Qué es una tradición?
Es un relato breve que mezcla un hecho histórico con la leyenda, la anécdota popular y el humor. Palma investigaba documentos antiguos, crónicas y lo que contaba la gente, y luego lo narraba con picardía, refranes, dichos limeños y un lenguaje ágil y castizo.

Épocas que retrata
Principalmente el Virreinato (siglos XVI–XVIII), y también la época de los incas, la Independencia y los comienzos de la República.

Ejemplos de tradiciones
- "La camisa de Margarita": un padre orgulloso solo acepta que su hija se case si el novio no recibe dote; el regalo termina siendo una camisa adornada con joyas valiosísimas.
- "El alacrán de fray Gómez": un fraile convierte un alacrán en joya para ayudar a un comerciante pobre, que luego la devuelve.
- "Los ratones de fray Martín": san Martín de Porres logra que perros, gatos y ratones convivan en paz.

Características
- Mezcla de historia y ficción.
- Humor, ironía y sátira contra la vanidad, la hipocresía y los abusos de autoridades y nobles.
- Uso de refranes, dichos populares y peruanismos.
- Narrador que conversa con el lector y hace comentarios graciosos.
- Estructura frecuente: introducción, paréntesis histórico (datos de la época) y desenlace con moraleja o broma.

Temas clave
- Identidad cultural: rescata costumbres, lenguaje y personajes de Lima y del Perú.
- Sátira: critica con humor los defectos de la sociedad colonial.
- Historia: acerca el pasado de forma entretenida.
- Tradición oral: conserva relatos y frases que pasaban de boca en boca.`,
  }),
  book({
    id: "rios-profundos",
    category: "literatura",
    title: "Los Ríos Profundos",
    author: "José María Arguedas",
    synopsis:
      "Novela sobre el joven Ernesto y su recorrido por los Andes peruanos, donde conviven el mundo andino quechua y el mundo occidental/hacendado. Destaca la relación con la naturaleza (los ríos, el zumbayllu) y la búsqueda de identidad.",
    themes: ["Multiculturalidad", "Cosmovisión andina", "Conflicto social"],
    content: `Los Ríos Profundos — José María Arguedas
Autor: José María Arguedas (Andahuaylas, 1911 – Lima, 1969), novelista y antropólogo. Creció entre comuneros quechuas y hablaba quechua y castellano; su obra defiende la cultura andina.
Obra: novela publicada en 1958. Pertenece al indigenismo (neoindigenismo): muestra el mundo andino desde dentro.
Narrador: Ernesto, en primera persona, recordando su adolescencia.

Argumento
Ernesto, un adolescente de unos catorce años, viaja con su padre Gabriel, un abogado que recorre pueblos buscando trabajo. En el Cusco, Ernesto contempla los muros incaicos y siente que las piedras "hierven" y están vivas; allí ven al Viejo, un hacendado avaro que explota a los indios.
Luego llegan a Abancay, donde el padre deja a Ernesto como interno en un colegio religioso dirigido por el Padre Director (Linares). En el internado Ernesto vive la violencia y las tensiones entre compañeros; se siente solo y encuentra consuelo en la naturaleza, en los ríos (como el Pachachaca) y en el zumbayllu, un trompo que canta y que le recuerda la música y la magia andina.
Ernesto presencia el motín de las chicheras, mujeres del pueblo encabezadas por doña Felipa, que reparten la sal acaparada entre la gente pobre. Más tarde llega una peste (tifus) y los colonos de las haciendas bajan a Abancay a exigir una misa para que la enfermedad se vaya. Al final Ernesto deja el colegio y la ciudad.

Personajes
- Ernesto: sensible, ama la naturaleza y la cultura quechua; vive entre dos mundos.
- Gabriel: padre de Ernesto, abogado itinerante.
- El Padre Director: autoridad religiosa que defiende el orden de los hacendados.
- Doña Felipa: líder de las chicheras; símbolo de rebeldía popular.
- El Viejo: hacendado avaro del Cusco.
- Compañeros del internado (Antero, Palacitos, el Lleras, el Añuco, entre otros).

Temas clave
- Multiculturalidad: conviven y chocan el mundo andino quechua y el mundo occidental de los hacendados.
- Cosmovisión andina: la naturaleza está viva (ríos, piedras, árboles, el zumbayllu) y el ser humano dialoga con ella.
- Conflicto social: explotación de los colonos, injusticia y rebelión de los pobres.
- Búsqueda de identidad: Ernesto busca su lugar entre dos culturas.

Recursos
Lenguaje lírico, palabras y canciones en quechua, descripciones de paisajes andinos y símbolos como el río (fuerza y pureza) y el zumbayllu (unión de culturas).`,
  }),

  // ===== HISTORIA Y GEOGRAFÍA =====
  book({
    id: "historia-peru-tahuantinsuyo",
    category: "historia",
    title: "Historia del Perú y el Tahuantinsuyo",
    author: "Área: Historia",
    synopsis:
      "Recorrido desde las culturas preincas (Chavín, Paracas, Mochica y Wari) hasta el Tahuantinsuyo (ayllus, reciprocidad y redistribución, administración y expansión), la conquista, el virreinato, la independencia y la vida republicana.",
    themes: ["Culturas preincas", "Tahuantinsuyo", "Virreinato", "Independencia", "República"],
    content: `Historia del Perú y el Tahuantinsuyo

1. Culturas preincas
- Caral (c. 3000 a.C., valle de Supe): la civilización más antigua de América; ciudad con pirámides y plazas circulares.
- Chavín (c. 1200–200 a.C., Áncash): cultura matriz según Julio C. Tello; templo de Chavín de Huántar, Lanzón monolítico, cabezas clavas; religión del dios felino.
- Paracas (c. 700 a.C.–200 d.C., Ica): famosa por sus mantos textiles y las trepanaciones craneanas; Julio C. Tello descubrió sus necrópolis.
- Mochica o Moche (c. 100–800 d.C., costa norte): huacos retrato, Huaca del Sol y de la Luna, el Señor de Sipán; gran ingeniería hidráulica.
- Nasca (c. 100–700 d.C., Ica): líneas y geoglifos, acueductos (puquios) y cerámica polícroma.
- Wari (c. 600–1000 d.C., Ayacucho): primer estado expansivo andino; ciudades planificadas y caminos que luego aprovecharon los incas.
- Tiahuanaco (altiplano del Titicaca), Chimú (capital Chan Chan, la mayor ciudad de barro de América) y otros reinos regionales.

2. El Tahuantinsuyo (imperio de los incas)
- Origen: leyendas de Manco Cápac y Mama Ocllo, y de los hermanos Ayar. Capital: el Cusco.
- Expansión: comenzó con Pachacútec tras vencer a los chancas (c. 1438); continuó con Túpac Yupanqui y Huayna Cápac.
- División: cuatro suyos — Chinchaysuyo, Collasuyo, Antisuyo y Contisuyo.
- Organización social: el ayllu, grupo de familias unidas por parentesco que trabajaba la tierra en común. Sociedad jerárquica: Inca, nobleza (panacas), curacas, hatun runas (pueblo), mitimaes y yanaconas.
- Economía basada en la reciprocidad (ayni: ayuda mutua; minka: trabajo comunal) y la redistribución (el Estado almacenaba productos en colcas y los repartía). La mita era el trabajo por turnos para el Estado.
- Administración: caminos del Qhapaq Ñan con tambos y chasquis; registros en quipus; andenes para la agricultura.
- Crisis: guerra civil entre Huáscar y Atahualpa tras la muerte de Huayna Cápac.

3. Conquista (1532–1572)
Francisco Pizarro captura a Atahualpa en Cajamarca (1532), quien es ejecutado en 1533. Siguen guerras entre conquistadores y la resistencia inca de Vilcabamba, que termina con la ejecución de Túpac Amaru I (1572).

4. Virreinato
El Virreinato del Perú se crea en 1542; el primer virrey fue Blasco Núñez Vela. Economía minera (Potosí), encomiendas y mita minera. El virrey Francisco de Toledo organizó el sistema colonial. En 1780 estalla la rebelión de Túpac Amaru II.

5. Independencia
José de San Martín proclama la independencia en Lima el 28 de julio de 1821. Simón Bolívar continúa la campaña; la batalla de Junín (6 de agosto de 1824) y la de Ayacucho (9 de diciembre de 1824, con Antonio José de Sucre) consolidan la independencia.

6. Vida republicana
Primer militarismo (1821–1845), era del guano o prosperidad falaz (1845–1872), primer civilismo (1872–1876), Guerra con Chile (1879–1883, héroes como Miguel Grau, Francisco Bolognesi y Andrés A. Cáceres), Reconstrucción nacional y segundo militarismo (1883–1895), República Aristocrática (1895–1919), Oncenio de Leguía (1919–1930) y el siglo XX hasta hoy.`,
  }),
  book({
    id: "geografia-biodiversidad",
    category: "historia",
    title: "Geografía y Biodiversidad del Perú",
    author: "Área: Geografía",
    synopsis:
      "Estudio de la diversidad geográfica del país, las ocho regiones naturales (Javier Pulgar Vidal) y las ecorregiones, con especial atención a la Amazonía, los bosques tropicales y regiones como San Martín.",
    themes: ["Ocho regiones naturales", "Ecorregiones", "Amazonía", "San Martín"],
    content: `Geografía y Biodiversidad del Perú

1. El Perú, país megadiverso
El Perú está en el centro occidental de América del Sur. La cordillera de los Andes, la corriente fría de Humboldt (o Corriente Peruana) y la Amazonía crean una enorme variedad de climas, suelos y seres vivos. Por eso el Perú es uno de los países megadiversos del mundo.

2. Las ocho regiones naturales (Javier Pulgar Vidal, 1941)
Clasificación según la altitud, el clima, la flora y la fauna:
- Chala o costa: 0 a 500 msnm; clima cálido y desértico; algarrobo, totora.
- Yunga: 500 a 2300 msnm; valles soleados; frutales como chirimoya y palta.
- Quechua: 2300 a 3500 msnm; clima templado; maíz, papa; la región más poblada de los Andes.
- Suni o Jalca: 3500 a 4000 msnm; clima frío; quinua, olluco, oca.
- Puna: 4000 a 4800 msnm; pastos de ichu; llamas, alpacas y vicuñas.
- Janca o Cordillera: 4800 a 6768 msnm (Huascarán); nieves perpetuas; cóndor.
- Selva alta o Rupa Rupa: 400 a 1000 msnm; lluviosa, con cerros cubiertos de bosque; café, cacao, té; gallito de las rocas (ave nacional).
- Selva baja u Omagua: 80 a 400 msnm; llanura amazónica de grandes ríos; caoba, castaña, delfín rosado, paiche.

3. Las once ecorregiones (Antonio Brack Egg)
Mar frío de la Corriente Peruana, mar tropical, desierto del Pacífico, bosque seco ecuatorial, bosque tropical del Pacífico, serranía esteparia, puna y altos Andes, páramo, selva alta (yungas), bosque tropical amazónico (selva baja) y sabana de palmeras.

4. La Amazonía y los bosques tropicales
La Amazonía cubre alrededor del 60 % del territorio peruano. Sus bosques tropicales tienen lluvias abundantes, temperaturas altas y una gran biodiversidad: miles de especies de árboles, aves, mariposas, peces y mamíferos. Ríos como el Amazonas, el Ucayali, el Marañón y el Huallaga son vías de transporte y fuente de vida para pueblos indígenas y ribereños.

5. La región San Martín
Ubicada principalmente en la selva alta, es atravesada por los ríos Huallaga y Mayo. Ciudades: Moyobamba (capital, "ciudad de las orquídeas") y Tarapoto. Produce café, cacao, arroz y palma. Áreas protegidas: el Parque Nacional del Río Abiseo (Patrimonio Mundial mixto de la UNESCO) y el Bosque de Protección Alto Mayo. Destacan sus cataratas, orquídeas y aves.

6. Importancia y cuidado
La diversidad geográfica brinda alimentos, agua, medicinas, turismo y cultura. Se protege mediante las Áreas Naturales Protegidas (SERNANP), el uso sostenible de los recursos y la lucha contra la deforestación y la contaminación.`,
  }),

  // ===== CIENCIAS Y ANATOMÍA =====
  book({
    id: "anatomia-salud",
    category: "ciencias",
    title: "Anatomía Humana y Salud",
    author: "Área: Ciencia y Tecnología",
    synopsis:
      "Revisión esencial de los sistemas digestivo, respiratorio, circulatorio y nervioso, junto con hábitos de prevención y cuidado de la salud.",
    themes: ["Sistema digestivo", "Sistema respiratorio", "Sistema circulatorio", "Sistema nervioso", "Prevención"],
    content: `Anatomía Humana y Salud

1. Sistema digestivo: transformación y absorción de nutrientes
- Función: transformar los alimentos en nutrientes que el cuerpo puede absorber.
- Órganos del tubo digestivo: boca (masticación y saliva), faringe, esófago (movimientos peristálticos), estómago (jugo gástrico; forma el quimo), intestino delgado (allí se absorben la mayoría de nutrientes gracias a las vellosidades intestinales) e intestino grueso (absorbe agua y forma las heces).
- Glándulas anexas: glándulas salivales, hígado (produce bilis, que ayuda a digerir grasas) y páncreas (jugo pancreático e insulina).
- Etapas: ingestión, digestión, absorción y egestión.

2. Sistema respiratorio: intercambio de gases y oxigenación
- Función: tomar oxígeno del aire y eliminar dióxido de carbono.
- Vías respiratorias: fosas nasales (calientan y filtran el aire), faringe, laringe (cuerdas vocales), tráquea, bronquios y bronquiolos.
- Pulmones: contienen los alvéolos, donde ocurre la hematosis (intercambio de O₂ y CO₂ con la sangre).
- Mecánica: inspiración (el diafragma baja y entra aire) y espiración (el diafragma sube y sale aire).

3. Sistema circulatorio: transporte de sangre y nutrientes
- Función: llevar oxígeno, nutrientes y hormonas a las células y recoger desechos.
- Corazón: músculo con cuatro cavidades (dos aurículas y dos ventrículos) que bombea la sangre.
- Vasos sanguíneos: arterias (salen del corazón), venas (regresan al corazón) y capilares (intercambio con las células).
- Sangre: plasma, glóbulos rojos (transportan oxígeno con la hemoglobina), glóbulos blancos (defensa) y plaquetas (coagulación).
- Circulación menor o pulmonar (corazón–pulmones–corazón) y mayor o sistémica (corazón–cuerpo–corazón).

4. Sistema nervioso: coordinación, estímulos y respuestas
- Función: recibir estímulos, procesarlos y dar respuestas; coordina todo el organismo.
- Neurona: célula nerviosa con dendritas, cuerpo celular y axón; transmite impulsos nerviosos.
- Sistema nervioso central: encéfalo (cerebro, cerebelo y tronco encefálico) y médula espinal.
- Sistema nervioso periférico: nervios craneales y raquídeos; incluye el sistema autónomo (funciones involuntarias).
- Acto reflejo: respuesta rápida e involuntaria controlada por la médula espinal, como retirar la mano de algo caliente.

5. Prevención y cuidado de la salud
- Alimentación balanceada: frutas, verduras, proteínas, cereales y suficiente agua; menos azúcar, sal y comida chatarra.
- Actividad física diaria y dormir lo suficiente (los adolescentes necesitan de 8 a 10 horas).
- Higiene: lavado de manos, cepillado de dientes y consumo de agua segura.
- Evitar el tabaco, el alcohol y otras drogas, que dañan los pulmones, el hígado y el cerebro.
- Controles médicos y vacunas al día.`,
  }),
  book({
    id: "ecologia-amazonica",
    category: "ciencias",
    title: "Ecología y Medio Ambiente Amazónico",
    author: "Área: Ciencia y Tecnología",
    synopsis:
      "Funcionamiento de los ecosistemas amazónicos, cadenas tróficas, biodiversidad, ciclos del agua y del carbono, impacto de la deforestación y el cambio climático, y prácticas de conservación sostenible.",
    themes: ["Ecosistemas", "Cadenas tróficas", "Ciclos del agua y carbono", "Deforestación", "Conservación"],
    content: `Ecología y Medio Ambiente Amazónico

1. El ecosistema amazónico
Un ecosistema es el conjunto de seres vivos (factores bióticos) y su ambiente físico (factores abióticos: agua, luz, suelo, temperatura) que se relacionan entre sí. La Amazonía es el bosque tropical más grande del planeta; en el Perú ocupa cerca del 60 % del territorio. Tiene clima cálido y húmedo, lluvias abundantes y varios estratos de vegetación: suelo, sotobosque, dosel y árboles emergentes.

2. Biodiversidad de flora y fauna
- Flora: caoba, cedro, shihuahuaco, castaña, palmera aguaje, ayahuasca, orquídeas, la planta de la quina y el camu camu.
- Fauna: jaguar, otorongo, sachavaca (tapir), ronsoco (capibara), monos, perezoso, delfín rosado, paiche, guacamayos, águila arpía, anacondas, ranas venenosas y miles de insectos.

3. Cadenas y redes tróficas
Muestran quién se alimenta de quién y cómo fluye la energía:
- Productores: plantas y árboles que realizan fotosíntesis.
- Consumidores primarios (herbívoros): sachavaca, ronsoco, insectos.
- Consumidores secundarios y terciarios (carnívoros): serpientes, jaguar, águila arpía.
- Descomponedores: hongos y bacterias que reciclan la materia orgánica y devuelven nutrientes al suelo.
Ejemplo: hojas → oruga → rana → serpiente → águila arpía. Varias cadenas unidas forman una red trófica.

4. Ciclos del agua y del carbono
- Ciclo del agua: los árboles absorben agua del suelo y la liberan por evapotranspiración; esa humedad forma nubes y lluvias, y viaja como "ríos voladores" hacia los Andes y otras regiones.
- Ciclo del carbono: las plantas captan dióxido de carbono (CO₂) en la fotosíntesis y lo almacenan en su madera y en el suelo; por eso la Amazonía regula el clima. Cuando el bosque se quema o se tala, ese carbono vuelve a la atmósfera.

5. Amenazas: deforestación y cambio climático
- Causas de la deforestación: tala ilegal, agricultura y ganadería migratoria, minería ilegal (que contamina los ríos con mercurio, como en Madre de Dios), carreteras sin planificación e incendios.
- Consecuencias: pérdida de especies, erosión del suelo, menos lluvias, contaminación del agua, aumento del CO₂ y del calentamiento global, y daño a los pueblos indígenas.
- El cambio climático produce sequías, inundaciones y aumento de la temperatura.

6. Conservación sostenible
- Áreas Naturales Protegidas: Parque Nacional del Manu, Reserva Nacional Pacaya Samiria, Parque Nacional Bahuaja-Sonene, entre otras.
- Aprovechamiento sostenible: extracción controlada de castaña y aguaje, agroforestería (cacao y café bajo sombra), ecoturismo.
- Reforestación, respeto a los territorios indígenas y consumo responsable (reducir, reutilizar, reciclar).`,
  }),

  // ===== COMUNICACIÓN =====
  book({
    id: "gramatica-tildacion",
    category: "comunicacion",
    title: "Gramática y Reglas de Tildación",
    author: "Área: Comunicación",
    synopsis:
      "Reglas generales de acentuación (agudas, graves, esdrújulas y sobresdrújulas), diptongo, hiato y triptongo, y tildación diacrítica en monosílabos y palabras clave.",
    themes: ["Acentuación general", "Diptongo, hiato y triptongo", "Tilde diacrítica"],
    content: `Gramática y Reglas de Tildación

1. Acento y tilde
- Acento: mayor fuerza de voz con que se pronuncia una sílaba (sílaba tónica). Todas las palabras de más de una sílaba lo tienen.
- Tilde: rayita (´) que se escribe sobre la vocal de la sílaba tónica solo cuando lo indican las reglas.

2. Reglas generales de acentuación
- Palabras agudas (tónica en la última sílaba): llevan tilde si terminan en n, s o vocal. Ejemplos: canción, compás, café, colibrí. Sin tilde: reloj, pared, feliz.
- Palabras graves o llanas (tónica en la penúltima sílaba): llevan tilde si NO terminan en n, s o vocal. Ejemplos: árbol, lápiz, cárcel, fácil. Sin tilde: mesa, examen, libros.
- Palabras esdrújulas (tónica en la antepenúltima sílaba): siempre llevan tilde. Ejemplos: música, pájaro, brújula, matemática.
- Palabras sobresdrújulas (tónica antes de la antepenúltima): siempre llevan tilde. Ejemplos: entrégaselo, dígamelo, cómpratelo.

3. Diptongo, triptongo e hiato
- Vocales abiertas: a, e, o. Vocales cerradas: i, u.
- Diptongo: dos vocales juntas en una misma sílaba; se forma con abierta + cerrada átona, cerrada + abierta, o dos cerradas distintas. Ejemplos: aire, ciudad, cuidado, puerta. Sigue las reglas generales: canción, después.
- Triptongo: tres vocales en una sílaba (cerrada + abierta + cerrada). Ejemplos: Uruguay, buey, averiguáis.
- Hiato: dos vocales juntas que se pronuncian en sílabas distintas.
  - Hiato simple (dos vocales abiertas o iguales): po-e-ta, le-er, ca-os; sigue las reglas generales (león, héroe).
  - Hiato acentual (vocal cerrada tónica junto a una abierta): siempre lleva tilde sobre la cerrada, aunque no lo pidan las reglas generales. Ejemplos: día, río, baúl, maíz, oído.

4. Tilde diacrítica
Distingue palabras que se escriben igual pero tienen distinta función:
- tú (pronombre) / tu (posesivo): Tú tienes tu libro.
- él (pronombre) / el (artículo): Él trajo el cuaderno.
- mí (pronombre) / mi (posesivo): Es para mí, es mi regalo.
- sí (afirmación o pronombre) / si (condicional): Si vienes, te diré que sí.
- té (bebida) / te (pronombre): ¿Te sirvo un té?
- dé (verbo dar) / de (preposición): Que me dé un vaso de agua.
- sé (verbo saber o ser) / se (pronombre): No sé si se fue.
- más (cantidad) / mas (pero): Quiero más, mas no puedo.
- Interrogativos y exclamativos llevan tilde: qué, quién, cuál, cómo, cuándo, dónde, cuánto. Ejemplo: ¿Dónde vives? / Vivo donde nací.

5. Casos especiales
- Los monosílabos no llevan tilde salvo la diacrítica: fue, fui, dio, vio, ti, pie.
- Según la Ortografía de la RAE (2010), "solo" y los demostrativos (este, ese, aquel) se escriben sin tilde.
- Los adverbios terminados en -mente conservan la tilde del adjetivo: rápido → rápidamente; fácil → fácilmente.`,
  }),
  book({
    id: "comprension-lectora",
    category: "comunicacion",
    title: "Técnicas de Comprensión Lectora",
    author: "Área: Comunicación",
    synopsis:
      "Pasos prácticos para leer de forma activa: identificar el tema y la idea principal, distinguir ideas secundarias y detalles, deducir información implícita, reconocer la intención del autor y elaborar resúmenes claros.",
    themes: ["Tema e idea principal", "Ideas secundarias", "Inferencias", "Intención del autor", "Resumen"],
    content: `Técnicas de Comprensión Lectora

1. ¿Qué es comprender un texto?
Es construir el significado de lo que leemos relacionando la información del texto con lo que ya sabemos. Se trabaja en tres niveles:
- Nivel literal: reconocer lo que el texto dice de manera explícita (datos, personajes, hechos, lugares).
- Nivel inferencial: deducir lo que no está escrito directamente (causas, consecuencias, significados, conclusiones).
- Nivel crítico: opinar y valorar el texto con argumentos.

2. Lectura activa en tres momentos
- Antes de leer: fijar el propósito, observar el título, las imágenes y hacer predicciones.
- Durante la lectura: subrayar, hacer preguntas, releer partes difíciles y buscar palabras desconocidas por el contexto.
- Después de leer: resumir, organizar la información y comprobar las predicciones.

3. Tema e idea principal
- Tema: responde a la pregunta "¿de qué trata el texto?". Se expresa en una frase corta. Ejemplo: "La deforestación en la Amazonía".
- Idea principal: responde a "¿qué es lo más importante que se dice del tema?". Es una oración completa; puede estar al inicio, al medio, al final o estar implícita.

4. Ideas secundarias y detalles
Las ideas secundarias amplían, explican o dan ejemplos de la idea principal. Los detalles son datos específicos (fechas, cifras, ejemplos) que apoyan a las ideas secundarias. Técnica: si quito una idea y el texto sigue teniendo sentido, probablemente es secundaria.

5. Información implícita (inferencias)
Inferir es deducir algo que el autor no dice directamente, usando pistas del texto y nuestros conocimientos. Ejemplo: "Juan llegó empapado y dejó el paraguas roto en la puerta" permite inferir que llovía fuerte.

6. Intención o propósito del autor
- Informar: dar datos o explicar (noticias, textos científicos).
- Persuadir o convencer: dar opiniones y argumentos (artículos de opinión, avisos publicitarios).
- Entretener: narrar historias (cuentos, novelas).
- Expresar sentimientos: poemas, cartas personales.

7. Técnicas de estudio para comprender mejor
- Subrayado: resaltar solo las ideas clave.
- Sumillado: escribir al margen una palabra o frase que resuma cada párrafo.
- Organizadores visuales: mapas conceptuales, esquemas de llaves, cuadros comparativos.
- Parafraseo: decir con tus propias palabras lo que entendiste.

8. Cómo elaborar un resumen claro
1) Lee todo el texto y reconoce el tema. 2) Identifica la idea principal de cada párrafo. 3) Elimina ejemplos y repeticiones. 4) Une las ideas con conectores (además, por eso, sin embargo, finalmente). 5) Redacta con tus palabras, de forma breve y fiel al texto original.`,
  }),
];

/** Cuaderno listo para estudiar: el contenido del libro va a los apuntes y como fuente. */
export function notebookFromBook(b: LibraryBook, id: string, companion = "cloud"): Notebook {
  const content = cleanImportedText(b.content);
  return {
    id,
    name: b.title,
    subject: b.author,
    tone: b.tone,
    companion,
    points: 0,
    streak: 0,
    notes: content,
    tasks: [],
    sources: [{ id: `${id}-src`, title: `${b.title} — ${b.author}`, kind: "texto", ...digestSource(content) }],
    libraryId: b.id,
  };
}

/** Texto propio del estudiante, guardado localmente en la Biblioteca. */
export function ownBook(id: string, title: string, text: string): LibraryBook {
  const content = cleanImportedText(text).slice(0, 20000);
  const firstLine = content.split(/\n+/).find((l) => l.trim().length > 20) ?? content;
  return {
    id,
    title: title.trim() || "Mi texto",
    author: "Mi texto propio",
    category: "propios",
    tone: "yellow",
    synopsis: firstLine.length > 220 ? `${firstLine.slice(0, 217).trimEnd()}…` : firstLine,
    themes: [],
    content,
  };
}
