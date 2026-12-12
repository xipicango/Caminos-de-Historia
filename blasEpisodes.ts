import type { CharacterEpisode, EpisodePage } from "@/data/episodes";
import type { QuizQuestion } from "@/data/history";

/** Pregunta con una única respuesta correcta y un único mensaje de fallo (como en el episodio 1). */
function makeQuestion(prefix: string, quizXp: number) {
  return (id: string, prompt: string, labels: string[], correctIndex: number, correctFeedback: string, incorrectFeedback: string): QuizQuestion => {
    // Reparte la respuesta correcta entre posiciones (siempre igual para una misma pregunta).
    const shift = id.length % labels.length;
    const rotated = labels.map((_, index) => labels[(index + shift) % labels.length] as string);
    const rotatedCorrect = rotated.indexOf(labels[correctIndex] as string);
    return {
      id: `${prefix}-${id}`,
      prompt,
      xp: quizXp,
      answers: rotated.map((label, index) => ({
        id: `${prefix}-${id}-${index}`,
        label,
        correct: index === rotatedCorrect,
        feedback: index === rotatedCorrect ? correctFeedback : incorrectFeedback,
      })),
    };
  };
}

/** Episodio 2 · Tolón, 1707. */
export function createToulon1707(quizXp: number, completionXp: number): CharacterEpisode {
  const q = makeQuestion("blas-1707", quizXp);
  const pages: EpisodePage[] = [
    { id: "mar", kind: "story", title: "De vuelta al mar", paragraphs: [
      "Habían pasado tres años desde la batalla de Vélez-Málaga. Blas ya no era un niño: tenía dieciocho años, caminaba con su pierna de madera y seguía siendo marino. Nadie le había obligado a volver al mar. Había vuelto porque quería.",
      "La guerra por el trono de España continuaba. Francia y España eran amigas, y sus soldados y marinos luchaban juntos contra los ejércitos que apoyaban al príncipe Carlos de Austria. Aquel verano de 1707, la guerra llevó a Blas a un lugar muy importante: una gran ciudad con puerto, al sur de Francia, llamada Tolón.",
    ], fact: "Tolón, que en francés se escribe Toulon, sigue siendo hoy un puerto muy importante para los barcos de la marina de Francia." },
    { id: "puerto", kind: "story", title: "El puerto de los barcos de guerra", paragraphs: [
      "Tolón estaba junto al mar Mediterráneo, en una bahía grande y tranquila. Allí tenía Francia sus barcos de guerra más importantes. Los barcos se guardaban en el puerto y los carpinteros los reparaban en grandes talleres junto al agua.",
      "Alrededor de la ciudad había colinas y montes. Y en las alturas, los defensores habían construido fuertes de piedra, con cañones, para vigilar los caminos y proteger el puerto. Quien dominaba las alturas veía todo lo que se movía por el valle.",
    ] },
    { id: "enemigo", kind: "story", title: "Un enemigo por tierra y por mar", paragraphs: [
      "En julio de 1707, un gran ejército aliado llegó desde Italia y rodeó la ciudad por tierra. Al mando estaban el príncipe Eugenio de Saboya y el duque de Saboya. Al mismo tiempo, una flota de barcos ingleses, mandada por el almirante Shovell, se acercó por el mar.",
      "Querían conquistar Tolón y destruir los barcos de guerra de Francia. Pero los defensores no estaban solos. El mariscal Tessé mandaba a las tropas francesas y llegaron refuerzos a tiempo para ayudar. Entre los defensores también había españoles, como Blas.",
    ] },
    { id: "alturas", kind: "choice", title: "¿Por qué defender las alturas?", paragraphs: [
      "Los defensores sabían que la batalla se decidiría en las colinas, donde estaban los fuertes. El jefe se preguntó dónde era mejor colocar a sus mejores soldados: abajo, en el valle, o arriba, en las alturas.",
    ], question: q("alturas", "¿Por qué crees que era tan importante defender las alturas?",
      ["Porque desde arriba se ve venir al enemigo desde lejos y es más difícil atacar", "Porque en las colinas hacía menos calor", "Porque allí había más pájaros"], 0,
      "¡Exacto! Desde un lugar alto se ve a lo lejos todo el camino del enemigo, y a quien sube por la cuesta le cuesta mucho más atacar. Usar el terreno a tu favor es una de las ideas más antiguas de la estrategia.",
      "Buena idea, pero la razón era otra. Desde un lugar alto se ve venir al enemigo desde lejos, y a quien sube por la cuesta le cuesta mucho más atacar. Por eso las alturas eran tan valiosas.") },
    { id: "fuerte", kind: "story", title: "El fuerte de Santa Catalina", paragraphs: [
      "Blas estaba en uno de esos puestos de las alturas: el fuerte de Santa Catalina. Mandaba a un grupo de soldados que tenía que defenderlo, y su misión era muy clara: que el enemigo no se quedara con la colina.",
      "Durante días hubo combates por aquellas alturas. Los cañones disparaban sin parar y los soldados subían y bajaban por las laderas. Los enemigos llegaron a ocupar las colinas, pero los defensores las recuperaron.",
      "Si el enemigo se quedaba con aquellas alturas, podría disparar sobre el puerto y sobre los barcos. Por eso eran decisivas.",
    ], fact: "El sitio de Tolón duró casi un mes, desde finales de julio hasta el 21 de agosto de 1707." },
    { id: "esquirla", kind: "story", title: "Una esquirla", paragraphs: [
      "En uno de esos días de combate, un cañonazo golpeó el muro del fuerte donde estaba Blas. Cuando una bala de cañón choca contra la piedra, salen disparados muchos trocitos duros, como astillas. Se llaman esquirlas.",
      "Una de ellas alcanzó a Blas en el ojo izquierdo. Fue una herida muy seria: desde aquel día, Blas ya no pudo ver con ese ojo. Otra vez, un golpe muy duro para un chico de dieciocho años.",
      "Pero Blas no abandonó. Se recuperó y siguió en la Armada. Cualquiera que ve con un solo ojo tiene que aprender a mirar con más atención, y a fijarse mucho en los detalles.",
    ] },
    { id: "barcos", kind: "choice", title: "Los barcos hundidos", paragraphs: [
      "Mientras tanto, en el puerto había un problema. Los barcos de guerra franceses estaban amarrados, y el enemigo quería capturarlos o destruirlos. Los jefes franceses tomaron entonces una decisión muy extraña: hundieron ellos mismos algunos de sus propios barcos en el puerto.",
    ], question: q("barcos", "¿Por qué crees que hicieron eso?",
      ["Para que el enemigo no pudiera capturarlos", "Porque los barcos estaban viejos y ya no servían", "Para construir una isla en el puerto"], 0,
      "¡Eso es! Si los barcos no podían caer en manos del enemigo, el enemigo no ganaba nada atacando el puerto. Era una decisión difícil, pero muy lista.",
      "No era por eso. Los jefes hundieron sus propios barcos para que el enemigo no pudiera capturarlos. Era una decisión difícil, pero muy lista.") },
    { id: "retirada", kind: "story", title: "El enemigo se marcha", paragraphs: [
      "Tolón resistió. Después de casi un mes de combates, los aliados comprendieron que no iban a conquistar la ciudad. A finales de agosto de 1707 dieron la orden de retirarse y volvieron por donde habían venido, al otro lado del río Var.",
      "Para Francia y España fue una gran victoria. Los enemigos no pudieron hacerse con el gran puerto de los barcos de guerra de Francia.",
      "Blas había perdido la vista de un ojo, pero había ayudado a defender una colina muy importante. Las colinas fortificadas volverían a ser decisivas en su vida: años después, en Cartagena de Indias, el cerro de San Lázaro sería clave en la defensa de la ciudad.",
    ] },
    { id: "recap", kind: "recap", title: "Lo que hemos aprendido", items: [
      "Tolón es un puerto del sur de Francia donde se guardaban los barcos de guerra franceses.",
      "En el verano de 1707, un ejército y una flota enemigos intentaron conquistarlo.",
      "Las colinas con fuertes eran muy valiosas porque desde arriba se ve venir al enemigo.",
      "Blas defendió el fuerte de Santa Catalina y perdió la vista del ojo izquierdo.",
      "Tolón resistió y los enemigos se retiraron en agosto de 1707.",
    ] },
    { id: "quiz", kind: "quiz", title: "Mini reto", questions: [
      q("donde", "¿Dónde está Tolón?", ["En el sur de Francia", "En Cartagena de Indias", "En el País Vasco"], 0,
        "¡Muy bien! Tolón es un gran puerto del sur de Francia.", "Buena tentativa. Tolón está en el sur de Francia, junto al Mediterráneo."),
      q("perdio", "¿Qué perdió Blas en Tolón?", ["La vista de un ojo", "Su barco", "Su mapa"], 0,
        "¡Eso es! Una esquirla le dañó el ojo izquierdo, pero siguió en la Armada.", "No fue eso. Una esquirla le dañó el ojo izquierdo, y siguió en la Armada."),
      q("colinas", "¿Por qué eran tan valiosas las colinas?", ["Porque desde arriba se ve venir al enemigo", "Porque eran muy bonitas", "Porque allí había tesoros"], 0,
        "¡Exacto! Desde lo alto se ve el camino del enemigo desde lejos.", "No era por eso. Desde lo alto se ve venir al enemigo desde lejos."),
    ] },
  ];
  return { id: "blas-1707", number: 2, title: "El defensor de Tolón", setting: "1707 · Tolón", kind: "story", completionXp, pages };
}

/** Episodio 3 · Barcelona, 1714. */
export function createBarcelona1714(quizXp: number, completionXp: number): CharacterEpisode {
  const q = makeQuestion("blas-1714", quizXp);
  const pages: EpisodePage[] = [
    { id: "vecinos", kind: "story", title: "Una guerra entre vecinos", paragraphs: [
      "La guerra que había empezado cuando Blas era un niño seguía viva. Había cambiado de forma: ya no se luchaba en todas partes, pero todavía quedaba una gran ciudad que no había aceptado al rey Felipe V. Era Barcelona.",
      "Muchos barceloneses apoyaban al príncipe Carlos de Austria, y no querían rendirse. Era una guerra muy dolorosa, porque personas de la misma tierra luchaban en bandos distintos. Blas era soldado del rey Felipe V, y su deber era cumplir las órdenes que recibía.",
    ], fact: "Esta guerra se llama Guerra de Sucesión española, porque se luchaba para decidir quién sería el sucesor del rey Carlos II, que murió sin hijos." },
    { id: "rodeada", kind: "story", title: "Una ciudad rodeada", paragraphs: [
      "El ejército del rey, mandado por el duque de Berwick, rodeó Barcelona por tierra. Y por el mar, los barcos del rey cerraron la entrada del puerto, para que no llegaran ni comida ni refuerzos a los de dentro. A esto se le llama bloquear un puerto.",
      "Blas servía en esos barcos. No era un trabajo de grandes batallas, sino de paciencia. Tenía que vigilar día y noche el mar, siempre atento a cualquier barco que quisiera entrar o salir.",
    ] },
    { id: "muralla", kind: "choice", title: "La ciudad amurallada", paragraphs: [
      "Barcelona, en aquella época, estaba rodeada por una gran muralla de piedra. Dentro vivían familias, niños, panaderos y comerciantes. Fuera, los soldados esperaban.",
    ], question: q("muralla", "¿Para qué sirve una muralla alrededor de una ciudad?",
      ["Para proteger a las personas de los ejércitos que quieren entrar", "Para que los coches no atropellen a nadie", "Para que no se cuele el viento"], 0,
      "¡Muy bien! Las murallas eran como un escudo gigante de piedra. Por eso conquistar una ciudad amurallada llevaba tanto tiempo.",
      "Casi. Una muralla servía para proteger a las personas de los ejércitos. Eran como un escudo gigante de piedra, y por eso conquistar una ciudad amurallada llevaba tanto tiempo.") },
    { id: "cerco", kind: "story", title: "Un cerco muy largo", paragraphs: [
      "El cerco duró mucho: más de un año. Dentro de la ciudad escaseaban la comida y el material, y los barceloneses resistieron con enorme valor. Fuera, los soldados del rey también pasaron meses duros, con frío, calor y cansancio.",
      "En una guerra así no hay héroes de un solo lado: había gente valiente en los dos bandos. Los historiadores de hoy respetan a todos los que lucharon con coraje, y por eso esta historia también quiere hacerlo.",
    ] },
    { id: "brazo", kind: "story", title: "El brazo herido", paragraphs: [
      "En aquellos meses, Blas volvió a resultar herido. Esta vez fue en un brazo, el derecho. Una bala de mosquete le alcanzó y la herida fue tan seria que su brazo perdió casi toda su fuerza y su movimiento.",
      "Ahora faltaban tres cosas: una pierna, la vista de un ojo y casi todo un brazo. Muchos habrían dicho: «Ya es suficiente. Me voy a casa». Pero Blas era distinto. Él sabía hacer muchas cosas con una mano, y además sabía pensar, mandar y decidir, que es lo más importante para un capitán.",
    ], fact: "Los historiadores no se ponen de acuerdo en el lugar exacto donde Blas fue herido en el brazo, ni en la fecha. Pero casi todos coinciden en que ocurrió durante esta guerra." },
    { id: "descanso", kind: "choice", title: "¿Qué harías tú?", paragraphs: [
      "Blas estaba cansado y herido. En el barco había un médico que le dijo que descansara unos días. Pero Blas quería seguir en su puesto.",
    ], question: q("descanso", "¿Qué crees que fue lo mejor que podía hacer Blas?",
      ["Descansar y curarse para poder seguir sirviendo después", "Ignorar al médico y no descansar nada", "Irse a su casa para siempre"], 0,
      "¡Exacto! Ser valiente también es cuidarse y escuchar a quien sabe. Blas descansó, se recuperó, y volvió al trabajo cuando estuvo mejor.",
      "Lo mejor era descansar y curarse. Ser valiente también es cuidarse y escuchar a quien sabe. Blas descansó, se recuperó y volvió al trabajo cuando estuvo mejor.") },
    { id: "once", kind: "story", title: "El once de septiembre", paragraphs: [
      "El cerco terminó el 11 de septiembre de 1714. Ese día, el ejército del rey entró en Barcelona después de un duro ataque. Fue un día muy triste para muchos barceloneses, que habían defendido su ciudad con todas sus fuerzas.",
      "Hoy esa fecha se recuerda cada año en Cataluña, y es una parte importante de la historia de España. Con la paz, las ciudades y los pueblos pudieron empezar a reconstruirse.",
    ] },
    { id: "adelante", kind: "story", title: "Un marino que sigue adelante", paragraphs: [
      "La guerra que había durado trece años por fin había acabado. Blas tenía veinticinco años, una pierna de madera, un ojo que no veía y un brazo casi sin fuerza.",
      "Pero tenía algo que nadie le había quitado: su decisión de seguir sirviendo a su país. Sus jefes lo notaron, y le fueron dando más responsabilidad. El joven guardiamarina estaba en camino de convertirse en un gran capitán.",
    ] },
    { id: "recap", kind: "recap", title: "Lo que hemos aprendido", items: [
      "La Guerra de Sucesión se luchaba para decidir quién sería rey de España.",
      "Barcelona estuvo rodeada por tierra y por mar durante más de un año.",
      "Una muralla protege a las personas de los ejércitos.",
      "Blas resultó herido en un brazo y su brazo perdió casi toda su fuerza.",
      "El cerco terminó el 11 de septiembre de 1714, una fecha que hoy se recuerda en Cataluña.",
    ] },
    { id: "quiz", kind: "quiz", title: "Mini reto", questions: [
      q("bloqueo", "¿Qué es un bloqueo de un puerto?", ["Cerrar la entrada para que no lleguen barcos", "Pintar el puerto de colores", "Construir un puerto nuevo"], 0,
        "¡Muy bien! Los barcos del rey cerraron la entrada del puerto de Barcelona.", "No era eso. Bloquear un puerto es cerrar su entrada para que no pasen barcos."),
      q("herida", "¿Qué le pasó a Blas en esta guerra?", ["Una bala le hirió un brazo", "Se le rompió el sombrero", "Perdió su barco"], 0,
        "¡Eso es! Su brazo derecho perdió casi toda su fuerza, pero Blas siguió adelante.", "No fue eso. Una bala le hirió un brazo, pero Blas siguió adelante."),
      q("fecha", "¿Qué fecha terminó el cerco de Barcelona?", ["El 11 de septiembre de 1714", "El 25 de diciembre de 1714", "El 1 de enero de 1700"], 0,
        "¡Exacto! Ese día terminó el cerco de Barcelona.", "No fue esa. El cerco terminó el 11 de septiembre de 1714."),
    ] },
  ];
  return { id: "blas-1714", number: 3, title: "El capitán que no se rinde", setting: "1714 · Barcelona", kind: "story", completionXp, pages };
}

/** Episodio 4 · Perú, 1720-1730. */
export function createSouthSea(quizXp: number, completionXp: number): CharacterEpisode {
  const q = makeQuestion("blas-piratas", quizXp);
  const pages: EpisodePage[] = [
    { id: "destino", kind: "story", title: "Un destino muy lejano", paragraphs: [
      "Terminada la guerra en Europa, Blas siguió en la Armada. Pasaron los años, ascendió y le dieron nuevas órdenes: debía viajar muy lejos, al otro lado del océano, hasta un lugar llamado el Virreinato del Perú.",
      "En aquella época, España gobernaba grandes territorios en América del Sur. Había ciudades, puertos y caminos, y los barcos llevaban de un lugar a otro mercancías, cartas y personas. Alguien tenía que proteger esas rutas del mar.",
    ], fact: "En aquel tiempo, un viaje de España a Perú podía durar muchos meses, y no existían los aviones ni los motores. Solo había velas y viento." },
    { id: "callao", kind: "story", title: "Al otro lado de América", paragraphs: [
      "Blas llegó al puerto de El Callao, junto a la ciudad de Lima, a principios de 1720. Allí estaba el gran puerto del océano Pacífico, que entonces se llamaba el Mar del Sur.",
      "Desde El Callao salían los barcos con productos del Perú. Y a lo largo de aquellas costas largas y soleadas, había otro peligro: los corsarios y los piratas. Eran marineros de otros países o sin bandera que atacaban los barcos para quedarse con lo que llevaban.",
    ] },
    { id: "guardian", kind: "choice", title: "¿Para qué un barco guardián?", paragraphs: [
      "Para defender las costas, la Armada tenía barcos de vigilancia, que recorrían la costa y acompañaban a los barcos de mercancías. Blas servía en esa labor.",
    ], question: q("guardian", "¿Para qué crees que servía un barco de vigilancia?",
      ["Para acompañar y proteger a los barcos de mercancías", "Para pescar peces gigantes", "Para llevar turistas"], 0,
      "¡Muy bien! Los barcos de vigilancia eran como los guardianes del mar. Con ellos cerca, a los piratas les costaba mucho más atacar.",
      "Casi. Los barcos de vigilancia acompañaban y protegían a los barcos de mercancías, y eran como guardianes del mar.") },
    { id: "anos", kind: "story", title: "Muchos años en el mar", paragraphs: [
      "Blas pasó en el Pacífico varios años, vigilando las costas y cumpliendo las órdenes de sus jefes. Fue una época de trabajo constante: patrullar, proteger, informar y, cuando hacía falta, luchar contra los barcos que se acercaban a atacar.",
      "Los historiadores cuentan que fue un capitán muy respetado. Sus compañeros confiaban en él porque, aunque su cuerpo estaba herido, su cabeza y su carácter eran firmes. Los detalles de cada combate no se conocen con seguridad, pero se sabe que sirvió con valor.",
    ] },
    { id: "lima", kind: "story", title: "Una ciudad llamada Lima", paragraphs: [
      "Lima era entonces una de las ciudades más importantes de América del Sur. Tenía plazas, iglesias, mercados y jardines. Blas, que llevaba muchos años lejos de su casa en Pasajes, encontró allí un lugar donde sentirse en familia.",
      "El 5 de mayo de 1725 se casó en Lima. Con el tiempo, tuvo hijos. Su vida de marino se mezcló con la vida de un padre de familia: estaba casi siempre en el mar, pero también volvía a su hogar.",
    ] },
    { id: "cartas", kind: "choice", title: "Lejos de casa", paragraphs: [
      "Estar lejos de la familia y de la tierra donde naciste es difícil. Blas había vivido muchos años lejos de Pasajes, su pueblo de la costa vasca, y escribía cartas para mantener el contacto.",
    ], question: q("cartas", "¿Cómo crees que se enviaban las cartas entre Perú y España en aquel tiempo?",
      ["En barcos que cruzaban el océano, y tardaban meses", "Por correo electrónico", "Con palomas mensajeras que cruzaban el mar"], 0,
      "¡Eso es! Las cartas viajaban en barcos y tardaban meses en llegar. Por eso cada carta era muy valiosa.",
      "Las cartas viajaban en barcos y tardaban meses en llegar. Todavía no existía el correo electrónico, así que cada carta era muy valiosa.") },
    { id: "vuelta", kind: "story", title: "De vuelta a casa", paragraphs: [
      "Después de unos diez años fuera, a Blas le llegó una orden de volver a España. Hizo el largo viaje de vuelta y, el 18 de agosto de 1730, llegó a Cádiz, un gran puerto del sur de España.",
      "Ya no era un joven guardiamarina: era un oficial experimentado, con mucha historia a sus espaldas. Y le esperaban nuevas misiones, cada vez más importantes.",
    ] },
    { id: "cartagena", kind: "story", title: "El camino hacia Cartagena", paragraphs: [
      "Blas seguía sirviendo al rey, y venían aún muchos años de servicio. El capitán que había defendido un fuerte en Tolón, bloqueado un puerto en Barcelona y patrullado el Pacífico se preparaba, sin saberlo, para la prueba más grande de su vida.",
      "Todo lo que había aprendido, las colinas, los puertos, los barcos, la paciencia, lo necesitaría en una lejana ciudad del mar Caribe llamada Cartagena de Indias. Pero eso, ¡es otra aventura!",
    ] },
    { id: "recap", kind: "recap", title: "Lo que hemos aprendido", items: [
      "Blas viajó al Virreinato del Perú y llegó a El Callao a principios de 1720.",
      "En el océano Pacífico, entonces llamado Mar del Sur, los barcos de vigilancia protegían las rutas de los piratas.",
      "Se casó en Lima el 5 de mayo de 1725.",
      "Volvió a Cádiz el 18 de agosto de 1730.",
    ] },
    { id: "quiz", kind: "quiz", title: "Mini reto", questions: [
      q("puerto", "¿Cómo se llamaba el puerto de Lima donde llegó Blas?", ["El Callao", "Pasajes", "Cartagena"], 0,
        "¡Muy bien! El Callao es el puerto de Lima, la capital.", "No, Pasajes era el pueblo de Blas en España y Cartagena está en el Caribe. El puerto de Lima es El Callao."),
      q("vigilancia", "¿Para qué servían los barcos de vigilancia?", ["Para proteger a los barcos de mercancías", "Para pescar", "Para llevar turistas"], 0,
        "¡Eso es! Eran los guardianes del mar.", "No era para eso. Eran guardianes del mar que protegían a otros barcos."),
      q("cartas", "¿Cuánto tardaban las cartas entre Perú y España?", ["Meses", "Un segundo", "Un día"], 0,
        "¡Exacto! Viajaban en barco y tardaban meses.", "No. Viajaban en barco y tardaban meses."),
    ] },
  ];
  return { id: "blas-piratas", number: 4, title: "Guardián del Mar del Sur", setting: "1720-1730 · Perú", kind: "story", completionXp, pages };
}
