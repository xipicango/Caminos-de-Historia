import type { CharacterEpisode } from "@/data/episodes";
import type { QuizQuestion } from "@/data/history";

export function createYoungMidshipman(quizXp: number, completionXp: number): CharacterEpisode {
  const question = (id: string, prompt: string, labels: string[], correctIndex: number, correctFeedback: string, incorrectFeedback: string): QuizQuestion => ({
    id: `blas-1704-${id}`, prompt, xp: quizXp,
    answers: labels.map((label, index) => ({ id: `blas-1704-${id}-${index}`, label, correct: index === correctIndex, feedback: index === correctIndex ? correctFeedback : incorrectFeedback })),
  });
  return {
    id: "blas-1704", number: 1, title: "El joven guardiamarina", setting: "1704 · Vélez-Málaga", kind: "story", completionXp,
    pages: [
      { id: "nino", kind: "story", title: "Un niño junto al mar", paragraphs: [
        "Hace mucho tiempo, en el año 1689, nació un niño llamado Blas en un pueblecito de marineros llamado Pasajes, en el País Vasco, justo al lado del mar.",
        "Desde la ventana de su casa, Blas veía entrar y salir los barcos del puerto. Olía a sal, a pescado y a madera mojada. Los marineros contaban historias de tormentas y de tierras lejanas, y Blas escuchaba con los ojos muy abiertos. Tenía clarísimo lo que quería ser de mayor: marino, como esos hombres que conocían todos los secretos del mar.",
        "Pero para ser un buen marino había que estudiar mucho. Así que, siendo todavía muy joven, Blas viajó a Francia para aprender el oficio. En aquellos años, España y Francia eran amigas, y sus barcos navegaban juntos.",
      ], fact: "Pasajes sigue siendo un puerto hoy en día. En euskera se llama Pasaia." },
      { id: "gigante", kind: "story", title: "Un gigante de madera", illustration: "ship", paragraphs: [
        "Blas empezó como guardiamarina. ¿Sabes lo que es eso? Un guardiamarina es un joven aprendiz que estudia para llegar a ser oficial de un barco. Aprende a leer mapas, a mirar las estrellas para saber hacia dónde navegar y a mantener la calma cuando todo se pone difícil.",
        "Cuando tenía solo quince años, Blas subió a bordo del Foudroyant, el barco más importante de toda la flota francesa. Era un auténtico gigante de madera. Tenía más de cien cañones, mástiles altos como un edificio de varios pisos y velas blancas enormes que se hinchaban con el viento. Dentro vivían cientos de marineros, soldados, carpinteros y cocineros, como si fuera un pueblo que flotaba sobre el mar.",
      ], fact: "«Foudroyant» es una palabra francesa que significa «fulminante», como un rayo." },
      { id: "guerra", kind: "story", title: "¿Por qué había una guerra?", paragraphs: [
        "Pero, ¿por qué navegaban aquellos barcos hacia una batalla?",
        "Todo empezó porque el rey de España, Carlos II, no tenía hijos. Cuando murió, nadie sabía con seguridad quién debía ser el siguiente rey. Había dos candidatos: Felipe, que era nieto del rey de Francia, y Carlos, un príncipe de Austria. Cada uno tenía amigos poderosos. Francia apoyaba a Felipe. Inglaterra, Holanda y Austria apoyaban a Carlos.",
        "Lo que empezó como una gran discusión sobre quién tenía que ser rey se convirtió en una guerra enorme, que duró más de diez años. La llamamos la Guerra de Sucesión española, porque trataba de quién iba a «suceder», es decir, de quién iba a heredar la corona.",
        "Blas navegaba con los barcos de Francia y de España, así que estaba en el bando de Felipe.",
      ] },
      { id: "malaga", kind: "story", title: "Rumbo a Málaga", paragraphs: [
        "En el verano de 1704, la flota de Felipe salió a buscar a los barcos ingleses y holandeses. Ese mismo verano los ingleses habían conquistado Gibraltar, y los barcos de Felipe querían impedir que se quedaran con él.",
        "El 24 de agosto de 1704, las dos flotas se encontraron en el mar, frente a la costa de Málaga, cerca de un pueblo llamado Vélez-Málaga. Había unos cincuenta barcos grandes de cada bando, colocados en dos largas filas, como dos hileras de gigantes a punto de empezar una pelea.",
      ] },
      { id: "banderas", kind: "choice", title: "¿Cómo se hablaban los barcos?", paragraphs: [
        "Con tantos barcos, tan separados unos de otros y con tanto ruido, había un problema muy grande: ¿cómo hacía el almirante para dar órdenes a los demás barcos? Gritar no servía de nada, ¡nadie podía oírlo desde tan lejos!",
      ], question: question("banderas", "¿Qué crees que usaban los barcos para entenderse?", ["Palomas mensajeras", "Banderas de colores colgadas de los mástiles", "Gritar lo más fuerte posible."], 1,
        "¡Exacto! Cada bandera, o cada combinación de banderas, significaba una orden: «avanzar», «girar», «disparar». Los guardiamarinas como Blas tenían que aprender todas esas señales.",
        "Buena idea, pero las palomas no sirven en alta mar y los gritos no llegan tan lejos. Los barcos se hablaban con banderas de colores colgadas de los mástiles: cada bandera, o cada combinación de banderas, significaba una orden. Los guardiamarinas como Blas tenían que aprender todas esas señales.") },
      { id: "estruendo", kind: "story", title: "El día del estruendo", illustration: "battle", paragraphs: [
        "La batalla empezó por la mañana. Los barcos se colocaron en fila y empezaron a disparar sus cañones. ¡BUM! ¡BUM! El ruido se oía desde muy lejos y el humo gris tapaba el sol. Los marineros corrían de un lado a otro, las velas se llenaban de agujeros y la madera crujía.",
        "Blas, con solo quince años, estaba en medio de todo aquello, en el barco más importante de la flota, haciendo su trabajo con valentía. Y en uno de esos momentos, una bala de cañón le alcanzó en una pierna.",
        "Fue una herida muy grave. Los cirujanos del barco lo atendieron enseguida, con las pocas medicinas que había entonces, y para salvarle la vida tuvieron que operarlo. A partir de ese día, a Blas le faltaría una pierna y tendría que caminar con una pierna de madera.",
        "Fue un día muy duro para un chico de quince años.",
      ] },
      { id: "noche", kind: "story", title: "Cuando llegó la noche", paragraphs: [
        "La batalla duró todo el día. Cuando se hizo de noche, los dos grupos de barcos se separaron. Los barcos de los dos bandos estaban muy dañados, y cada flota volvió a su puerto para repararse. Los historiadores dicen que fue una batalla sin un vencedor claro.",
        "Blas, mientras tanto, empezaba un largo camino de recuperación.",
      ] },
      { id: "decision", kind: "choice", title: "Una decisión muy difícil", paragraphs: [
        "Blas tardó mucho tiempo en recuperarse. Imagina que alguien le dijo entonces que ya no hacía falta que siguiera en la Armada, que podía quedarse en tierra, tranquilo y a salvo.",
      ], question: question("decision", "Imagina que eres Blas. Tienes quince años, te falta una pierna y has visto lo duro que es el mar. ¿Qué haces?", ["Dejo el mar para siempre", "Vuelvo a navegar"], 1,
        "¡Eso fue lo que hizo Blas! Volvió a la mar y siguió navegando durante casi cuarenta años. Llegó a ser uno de los marinos más famosos de España. Desde entonces lo llamaron «Patapalo», por su pierna de madera.",
        "Es una decisión muy comprensible, y muchas personas habrían elegido eso. Pero Blas decidió lo contrario: volvió a la mar y siguió navegando durante casi cuarenta años. Llegó a ser uno de los marinos más famosos de España. Desde entonces lo llamaron «Patapalo», por su pierna de madera.") },
      { id: "recap", kind: "recap", title: "Lo que hemos aprendido", items: [
        "Blas de Lezo nació en 1689 en Pasajes, un pueblo de marineros del País Vasco.",
        "Un guardiamarina es un aprendiz que estudia para ser oficial de un barco.",
        "La Guerra de Sucesión española fue una guerra por decidir quién sería el rey de España.",
        "El 24 de agosto de 1704 se libró la batalla de Vélez-Málaga, frente a la costa de Málaga.",
        "Los barcos se daban órdenes con banderas de colores.",
        "Blas fue herido, pero volvió a navegar. Por eso lo llamaron «Patapalo».",
      ] },
      { id: "quiz", kind: "quiz", title: "Mini reto", questions: [
        question("pueblo", "¿En qué pueblo nació Blas de Lezo?", ["Barcelona", "Cartagena de Indias", "Pasajes"], 2, "¡Muy bien! Blas nació en Pasajes, un pueblo de marineros del País Vasco.", "Buena tentativa. Blas nació en Pasajes, junto al mar, en el País Vasco."),
        question("barco", "¿Cómo se llamaba el gran barco en el que navegaba Blas?", ["Foudroyant", "Santa María", "Nautilus"], 0, "¡Exacto! El Foudroyant era el gran barco de la flota francesa.", "El nombre era Foudroyant. Era un gigante de madera con enormes velas."),
        question("apodo", "¿Qué apodo recibió Blas por su pierna de madera?", ["Ojo de águila", "Patapalo", "Barbarroja"], 1, "¡Eso es! Lo llamaron «Patapalo» por su pierna de madera.", "Lo llamaron «Patapalo» por su pierna de madera. Y siguió navegando."),
      ] },
    ],
  };
}
