import type { Tossup } from '../../types';
import { lt, tu } from '../helpers';

const C = 'Fine Arts';
const T = (n: number, sub: string, q: string, a: string, d = 3) => tu(`art2-${n}`, C, sub, q, a, d);
const L = (n: number, sub: string, q: string, a: string, d: number) => lt(`art2-${n}`, C, sub, q, a, d);
const VI = 'Visual Fine Arts', AU = 'Auditory Fine Arts', OT = 'Other Fine Arts';

export const TOSSUPS: Tossup[] = [
  T(1, VI, `This artist filled notebooks with mirror writing and designs for flying machines and a giant crossbow. He painted the Virgin of the Rocks in two versions and drew the Vitruvian Man. His mural on a refectory wall in Milan began flaking soon after he finished it, because he painted on dry plaster. (*) That mural shows the moment Jesus announces one of his apostles will betray him. For 10 points, name this Renaissance polymath who painted The Last Supper and the Mona Lisa.`,
    '<b><u>Leonardo</u></b> da Vinci'),
  T(2, VI, `This artist sent his brother Theo hundreds of letters, and he once painted a series of sunflowers to decorate a room for Paul Gauguin in Arles. He painted The Potato Eaters early in his career and many self-portraits, including one with a bandaged ear. (*) While in an asylum at Saint-Rémy, he painted swirling skies over a village beside a flame-like cypress tree. For 10 points, name this Dutch painter of The Starry Night.`,
    'Vincent <b><u>van Gogh</u></b>'),
  T(3, VI, `This artist painted a series of the facade of Rouen Cathedral at different times of day, and another of haystacks. In his late years he built a Japanese footbridge over a pond at his garden in Giverny. (*) A hostile critic coined the name of an art movement after this painter's view of a hazy harbor, Impression, Sunrise. For 10 points, name this French Impressionist known for his many paintings of water lilies.`,
    'Claude <b><u>Monet</u></b> [or Oscar-Claude <b><u>Monet</u></b>]'),
  T(4, VI, `This artist painted himself many times, ending with somber self-portraits after his bankruptcy. He painted The Anatomy Lesson of Dr. Tulp. A darkened varnish led one of his paintings to be wrongly thought a night scene. (*) That huge group portrait shows the militia company of Captain Frans Banninck Cocq marching out with a bright girl in the middle. For 10 points, name this Dutch Golden Age master of The Night Watch.`,
    '<b><u>Rembrandt</u></b> Harmenszoon van Rijn'),
  T(5, VI, `This artist's Pietà in St. Peter's Basilica is the only work he ever signed, carving his name on a sash after hearing it credited to another sculptor. He also designed the dome of that basilica. (*) He carved a seventeen-foot marble statue of a young biblical hero who killed Goliath, and he painted the ceiling of the Sistine Chapel. For 10 points, name this Florentine Renaissance artist of the statue David.`,
    '<b><u>Michelangelo</u></b> Buonarroti'),
  T(6, VI, `This artist worked with Luis Buñuel on the film Un Chien Andalou, which opens with an eye being sliced. He designed a sofa shaped like Mae West's lips and a telephone with a lobster for a receiver. (*) His best-known painting shows soft pocket watches draped over a branch and a strange melting face on a beach in Catalonia. For 10 points, name this mustached Spanish Surrealist who painted The Persistence of Memory.`,
    'Salvador <b><u>Dalí</u></b> [or Salvador <b><u>Dali</u></b>]'),
  T(7, AU, `This composer wrote a letter to his brothers, the Heiligenstadt Testament, describing despair over his failing hearing. He scratched out a dedication to Napoleon on his third symphony, the "Eroica." (*) His ninth symphony ends with a chorus setting Friedrich Schiller's "Ode to Joy," and his fifth opens with a famous four-note motif. For 10 points, name this German composer who wrote "Für Elise" and the "Moonlight" Sonata.`,
    'Ludwig van <b><u>Beethoven</u></b>'),
  T(8, AU, `This composer's catalog was organized by Ludwig von Köchel, so his works have K numbers. He was commissioned to write a Requiem by a mysterious messenger and died before completing it. (*) This child prodigy from Salzburg toured Europe with his father Leopold and later wrote the operas Don Giovanni, The Marriage of Figaro, and The Magic Flute. For 10 points, name this Classical-era Austrian composer.`,
    'Wolfgang Amadeus <b><u>Mozart</u></b>'),
  T(9, AU, `This composer walked over 250 miles to hear the organist Dietrich Buxtehude play. He served for decades as cantor of the St. Thomas Church in Leipzig. His works include the Goldberg Variations, the six Brandenburg Concertos, the St. (*) Matthew Passion, and The Well-Tempered Clavier, written for keyboards in all twenty-four keys. For 10 points, name this German Baroque composer.`,
    'Johann Sebastian <b><u>Bach</u></b>'),
  T(10, AU, `This composer's sixth symphony, the "Pathétique," premiered nine days before his death. His 1812 Overture calls for real cannon fire and quotes "La Marseillaise." He wrote the ballet Swan Lake and (*) another ballet, set on Christmas Eve, that features a Sugar Plum Fairy and a toy that comes to life. For 10 points, name this Russian composer of The Nutcracker.`,
    'Pyotr Ilyich <b><u>Tchaikovsky</u></b>'),
  T(11, VI, `This artist made several versions of an image, including painted, pastel, and lithograph versions, one of which was stolen from Oslo's National Gallery in 1994. He wrote that he felt an infinite cry passing through nature while walking at sunset. (*) That painting shows a figure clutching its face on a bridge under a blood-red sky. For 10 points, name this Norwegian Expressionist who painted The Scream.`,
    'Edvard <b><u>Munch</u></b>'),
  T(12, VI, `This artist was shot by Valerie Solanas in 1968 and survived. He managed the rock band the Velvet Underground and called his studio "The Factory." He predicted that everyone would one day be world-famous for fifteen minutes. (*) He made silkscreen prints of Marilyn Monroe and thirty-two canvases of Campbell's Soup cans. For 10 points, name this leading American Pop artist.`,
    'Andy <b><u>Warhol</u></b> [or Andrew <b><u>Warhola</u></b>]'),
  T(13, VI, `This artist co-founded the Vienna Secession in 1897. His Beethoven Frieze was painted for one of its exhibitions. His portrait of Adele Bloch-Bauer was at the center of a lawsuit and the film Woman in Gold. (*) He used real gold leaf in his "Golden Phase," which produced a painting of a couple embracing in patterned robes on a flowered meadow. For 10 points, name this Austrian painter of The Kiss.`,
    'Gustav <b><u>Klimt</u></b>'),
  T(14, AU, `This composer's chorus "Va, pensiero," sung by Hebrew slaves, became an unofficial anthem of Italian unification, and his name was used as an acronym for King Victor Emmanuel. (*) He wrote the opera Aida for an opera house in Cairo, as well as La traviata and Rigoletto, which contains the aria "La donna è mobile." For 10 points, name this Italian opera composer.`,
    'Giuseppe <b><u>Verdi</u></b>'),
  T(15, AU, `This composer, called "the Red Priest" for his hair, taught music at an orphanage for girls in Venice, the Ospedale della Pietà. His concertos were published in sets like L'estro armonico. (*) Four of his violin concertos are each paired with a sonnet describing spring, summer, autumn, or winter. For 10 points, name this Italian Baroque composer of The Four Seasons.`,
    'Antonio <b><u>Vivaldi</u></b>'),
];

export const LIGHTNING: Tossup[] = [
  L(1, VI, 'Which Renaissance artist painted "The Last Supper"?', '<b><u>Leonardo</u></b> da Vinci', 2),
  L(2, VI, 'Which French Impressionist painted many pictures of water lilies at Giverny?', 'Claude <b><u>Monet</u></b>', 3),
  L(3, VI, 'Which American Pop artist made prints of Campbell\'s Soup cans?', 'Andy <b><u>Warhol</u></b>', 3),
  L(4, VI, 'Which Austrian painter covered "The Kiss" in gold leaf?', 'Gustav <b><u>Klimt</u></b>', 5),
  L(5, VI, 'Which Dutch master painted "The Night Watch"?', '<b><u>Rembrandt</u></b>', 4),
  L(6, VI, 'Which Italian Renaissance painter created "The Birth of Venus"?', 'Sandro <b><u>Botticelli</u></b>', 5),
  L(7, VI, 'In which city is the Louvre museum?', '<b><u>Paris</u></b>', 1),
  L(8, VI, 'Which primary color mixes with yellow to make green?', '<b><u>blue</u></b>', 1),
  L(9, VI, 'Which French sculptor made "The Thinker"?', 'Auguste <b><u>Rodin</u></b>', 5),
  L(10, VI, 'Which American painter dripped and splattered paint in works like "Number 1"?', 'Jackson <b><u>Pollock</u></b>', 6),
  L(11, VI, 'Which British street artist shredded his own "Girl with Balloon" right after it sold?', '<b><u>Banksy</u></b>', 4),
  L(12, AU, 'How many lines are on a standard musical staff?', '<b><u>five</u></b> [or <b><u>5</u></b>]', 2),
  L(13, AU, 'Which composer wrote the "Ode to Joy" in his ninth symphony?', 'Ludwig van <b><u>Beethoven</u></b>', 2),
  L(14, AU, 'Which Baroque composer wrote the "Brandenburg Concertos"?', 'Johann Sebastian <b><u>Bach</u></b>', 4),
  L(15, AU, 'Which Italian composer wrote the opera "Aida"?', 'Giuseppe <b><u>Verdi</u></b>', 5),
  L(16, AU, 'Which brass instrument uses a slide to change pitch?', '<b><u>trombone</u></b>', 2),
  L(17, AU, 'Which Italian word tells musicians to play loudly?', '<b><u>forte</u></b>', 4),
  L(18, AU, 'Which composer wrote the "Hallelujah" chorus in "Messiah"?', 'George Frideric <b><u>Handel</u></b>', 5),
  L(19, AU, 'Which Polish-born composer wrote mainly for solo piano, including many nocturnes and mazurkas?', 'Frédéric <b><u>Chopin</u></b>', 5),
  L(20, OT, 'Which Paris opera house is the setting of "The Phantom of the Opera"?', 'Palais <b><u>Garnier</u></b> [or Paris <b><u>Opera</u></b> House; or Opéra <b><u>Garnier</u></b>]', 7),
];
