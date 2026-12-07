import type { Tossup } from '../../types';
import { lt, tu } from '../helpers';

const C = 'Pop Culture';
const T = (n: number, sub: string, q: string, a: string, d = 3, topics?: string[]) => tu(`pop3-${n}`, C, sub, q, a, d, topics);
const L = (n: number, sub: string, q: string, a: string, d: number, topics?: string[]) => lt(`pop3-${n}`, C, sub, q, a, d, topics);
const MO = 'Movies', MU = 'Music', SP = 'Sports', TV = 'Television', VG = 'Video Games', OT = 'Other Pop Culture';

export const TOSSUPS: Tossup[] = [
  // Movies
  T(1, MO, `This film's cinematographer Gregg Toland used deep-focus photography to keep both foreground and background sharp. Much of its story is told through interviews by a reporter named Jerry Thompson, who speaks with the title character's second wife Susan Alexander, a failed opera singer. (*) Its main character, a newspaper publisher partly modeled on William Randolph Hearst, dies alone at his estate Xanadu, dropping a snow globe and whispering "Rosebud." For 10 points, name this 1941 film directed by and starring Orson Welles.`,
    '<b><u>Citizen Kane</u></b>', 3),
  T(2, MO, `This film's mechanical star, nicknamed "Bruce" by the crew, broke down so often in the salt water off Martha's Vineyard that its director kept it mostly off screen. Its composer won an Oscar for a score built on a menacing two-note figure. (*) In it, police chief Martin Brody, oceanographer Matt Hooper and the fisherman Quint hunt a great white off Amity Island, and Brody warns "You're gonna need a bigger boat." For 10 points, name this 1975 Steven Spielberg thriller about a giant shark.`,
    '<b><u>Jaws</u></b>', 2),
  T(3, MO, `Its director John Lasseter received a Special Achievement Academy Award for this film, and Randy Newman wrote its song "You've Got a Friend in Me." Its villain is the neighbor boy Sid, who blows up and rebuilds playthings. Released in 1995, it was the first feature film made entirely with computer animation. (*) In it, a pull-string cowboy named Woody, voiced by Tom Hanks, grows jealous when Andy gets a space ranger action figure who believes he is real. For 10 points, name this Pixar film featuring Buzz Lightyear.`,
    '<b><u>Toy Story</u></b>', 2),
  T(4, MO, `Bernard Herrmann scored this film for strings alone, including shrieking violins in its most famous scene. It was based on a Robert Bloch novel inspired by the murderer Ed Gein, and its director bought up copies of that novel to keep the twist secret and barred latecomers from screenings. (*) Its heroine, Marion Crane, steals $40,000 and is stabbed in a shower at a roadside motel run by the taxidermy hobbyist Norman Bates. For 10 points, name this 1960 Alfred Hitchcock thriller.`,
    '<b><u>Psycho</u></b>', 3),
  T(5, MO, `This director's film Ikiru follows a dying bureaucrat who pushes to build a children's park. His late epic Ran moved King Lear to feudal Japan, as his earlier Throne of Blood did with Macbeth. His film in which four witnesses give conflicting accounts of a killing in a forest won the Golden Lion at Venice, (*) and his film about villagers who hire warriors to defend their harvest from bandits was remade as The Magnificent Seven. For 10 points, name this Japanese director of Rashomon and Seven Samurai.`,
    'Akira <b><u>Kurosawa</u></b>', 4),

  // Music
  T(6, MU, `This performer first showed off the moonwalk on a 1983 television special for Motown's 25th anniversary, while singing "Billie Jean." As a child he sang lead in a family group with his brothers whose hits included "ABC" and "I Want You Back." (*) His 1982 album produced with Quincy Jones, which includes "Beat It," is often called the best-selling album of all time, and its title track's video features dancing zombies. For 10 points, name this "King of Pop" who recorded Thriller.`,
    'Michael <b><u>Jackson</u></b> [or Michael Joseph <b><u>Jackson</u></b>]', 2),
  T(7, MU, `This musician served briefly as a paratrooper in the 101st Airborne and first found fame in London after the Animals' bassist Chas Chandler brought him there. At the 1967 Monterey Pop Festival he knelt and set his guitar on fire. (*) His band the Experience recorded "Purple Haze," and he covered Bob Dylan's "All Along the Watchtower." At Woodstock he played a howling, feedback-laden "Star-Spangled Banner." For 10 points, name this left-handed rock guitarist who died in 1970 at age 27.`,
    'Jimi <b><u>Hendrix</u></b> [or James Marshall <b><u>Hendrix</u></b>]', 3),
  T(8, MU, `This singer recorded a series of "Songbook" albums for Norman Granz's Verve label, each devoted to a composer such as Cole Porter or Duke Ellington. She got her start by winning an amateur night at the Apollo Theater and then joined drummer Chick Webb's band. (*) Her first big hit was a swinging version of the nursery rhyme "A-Tisket, A-Tasket," and she was famed for her wordless scat singing. For 10 points, name this jazz vocalist known as the "First Lady of Song."`,
    'Ella <b><u>Fitzgerald</u></b> [or Ella Jane <b><u>Fitzgerald</u></b>]', 4),
  T(9, MU, `This band was founded in London in 1967 as a blues group by guitarist Peter Green, who named it after its rhythm section. After a California duo joined in the mid-1970s, the band recorded an album amid breakups, including the divorce of its bassist and keyboardist Christine. (*) That 1977 album, Rumours, includes "Dreams," sung by Stevie Nicks, and "Go Your Own Way," written by Lindsey Buckingham. For 10 points, name this band named for its drummer Mick and its bassist John McVie.`,
    '<b><u>Fleetwood Mac</u></b>', 4),
  T(10, MU, `This band's drummer Keith Moon was notorious for wrecking hotel rooms, and its guitarist popularized a "windmill" strum and often smashed instruments on stage. Their 1969 "rock opera" Tommy follows a "deaf, dumb and blind" boy who becomes a pinball champion. (*) Their song "My Generation" includes the line "hope I die before I get old," and their song "Baba O'Riley" is often mistakenly called "Teenage Wasteland." For 10 points, name this British band of Pete Townshend and Roger Daltrey.`,
    '<b><u>The Who</u></b>', 3),

  // Sports
  T(11, SP, `This player won the 2017 Australian Open while about eight weeks pregnant, without dropping a set. Twice she held all four major singles titles at once, a run nicknamed after her first name. Her 23 Grand Slam singles titles are the most by any woman in the Open Era, (*) and she won four Olympic gold medals, three of them in doubles with her older sister Venus. For 10 points, name this American tennis superstar whose last match came at the 2022 U.S. Open.`,
    'Serena <b><u>Williams</u></b> [or Serena Jameka <b><u>Williams</u></b>; prompt on <u>Williams</u>]', 3),
  T(12, SP, `This player won two NCAA titles at the University of San Francisco and an Olympic gold medal in 1956 before turning pro. In 1966 he became the NBA's first Black head coach, serving as a player-coach. (*) A defensive center famed for blocking shots, he won 11 championships in 13 seasons with the Boston Celtics, often battling Wilt Chamberlain. For 10 points, name this basketball legend for whom the NBA Finals Most Valuable Player award is named.`,
    'Bill <b><u>Russell</u></b> [or William Felton <b><u>Russell</u></b>]', 4),
  T(13, SP, `This athlete was the first president of the American Professional Football Association, which became the NFL. He starred at the Carlisle Indian Industrial School under coach Pop Warner. At the 1912 Stockholm Olympics he won both the pentathlon and decathlon, (*) but his medals were taken away because he had been paid to play minor-league baseball; in 2022 the IOC restored him as sole champion. For 10 points, name this Sac and Fox athlete who supposedly heard Sweden's king say "You, sir, are the greatest athlete in the world."`,
    'Jim <b><u>Thorpe</u></b> [or James Francis <b><u>Thorpe</u></b>]', 4),
  T(14, SP, `A horse named Aristides won the first running of this event in 1875. Since 1896 it has been run at a mile and a quarter, and its fans traditionally sip mint juleps. Its winner is draped in a blanket of red roses, giving it the nickname "the Run for the Roses." (*) Held at Churchill Downs in Louisville on the first Saturday in May, it is the first leg of the Triple Crown. For 10 points, name this famous American horse race.`,
    '<b><u>Kentucky Derby</u></b>', 2),
  T(15, SP, `The women's singles champion at this event receives the Venus Rosewater Dish. A retractable roof was added over its Centre Court in 2009, and fans without seats watch on a big screen from a slope nicknamed "Henman Hill." (*) Players here must dress almost entirely in white, and spectators traditionally eat strawberries and cream. First held in 1877, it is the oldest tennis tournament in the world and the only Grand Slam still played on grass. For 10 points, name this tournament run by the All England Club in southwest London.`,
    '<b><u>Wimbledon</u></b> [or <b><u>The Championships</u></b>]', 2),

  // Television
  T(16, TV, `This show's producer, the Children's Television Workshop, was co-founded by Joan Ganz Cooney, and it used research to shape its fast-paced educational segments. In 2016, its new episodes began premiering first on HBO. (*) Its puppeteers originally included Jim Henson, who performed Kermit the Frog and Ernie, and its characters include Big Bird, Oscar the Grouch, and Cookie Monster. For 10 points, name this PBS children's show, first aired in 1969, whose episodes are "brought to you by" letters and numbers.`,
    '<b><u>Sesame Street</u></b>', 2),
  T(17, TV, `This show's 2017 revival, subtitled The Return, ran for 18 parts on Showtime. In its original run, a dwarf called the Man from Another Place speaks backward in a room lined with red curtains. (*) Its FBI agent Dale Cooper loves cherry pie and "damn fine coffee" while investigating the murder of homecoming queen Laura Palmer, whose body is found "wrapped in plastic." For 10 points, name this 1990 ABC drama by Mark Frost and David Lynch, set in a Washington logging town.`,
    '<b><u>Twin Peaks</u></b>', 4),
  T(18, TV, `This show's creator, a former Baltimore Sun reporter, set its final season partly in that newspaper's newsroom. Earlier seasons examined the city's port and a stevedores' union, then its public schools through four boys at a middle school. (*) Its characters include the shotgun-wielding stickup man Omar Little, the drug dealer Stringer Bell, and the detective Jimmy McNulty, whose unit investigates the Barksdale gang. For 10 points, name this HBO crime drama by David Simon set in Baltimore.`,
    '<b><u>The Wire</u></b>', 4),
  T(19, TV, `This show's theme song, "Thank You for Being a Friend," was originally a 1978 hit for Andrew Gold. One of its characters tells long stories about her hometown of St. Olaf, Minnesota, and another, Sophia, came from Sicily. (*) Its four main characters, played by Bea Arthur, Betty White, Rue McClanahan and Estelle Getty, often gather in their kitchen over cheesecake. For 10 points, name this 1985 NBC sitcom about four older women sharing a house in Miami.`,
    '<b><u>The Golden Girls</u></b>', 3),
  T(20, TV, `This show's catchphrase "And now for something completely different" became the title of a 1971 film. In one of its sketches, a café serves nearly every dish with Spam while Vikings sing about it, inspiring the term for junk email. (*) Terry Gilliam made its cut-out animations, and its sketches include the Ministry of Silly Walks, the "Dead Parrot," and the Spanish Inquisition, which nobody expects. For 10 points, name this BBC sketch comedy show that debuted in 1969 with John Cleese and Michael Palin.`,
    '<b><u>Monty Python\'s Flying Circus</u></b> [or <b><u>Monty Python</u></b>]', 4),

  // Video Games
  T(21, VG, `Universal Studios sued Nintendo over this game, claiming it copied a famous movie monster, but lost. Its hero, originally called Jumpman, later became a famous plumber. Designed by Shigeru Miyamoto for 1981 arcades, (*) it has players climb girders and leap over barrels thrown by a giant ape who has carried off a woman named Pauline. For 10 points, name this arcade game that introduced Mario.`,
    '<b><u>Donkey Kong</u></b>', 3),
  T(22, VG, `This game's creator, Tomohiro Nishikado, considered tanks and planes as enemies before switching to aliens inspired by The War of the Worlds. Its enemies speed up as their numbers fall, a side effect of the hardware having fewer sprites to draw. (*) Released by Taito in 1978, it has players slide a laser cannon side to side behind crumbling bunkers, shooting descending rows of aliens and a bonus mystery ship. For 10 points, name this classic arcade shooter.`,
    '<b><u>Space Invaders</u></b>', 3),
  T(23, VG, `In this series, the yoga master Dhalsim can stretch his limbs and breathe fire, and the boss M. Bison leads the criminal group Shadaloo. Its second installment, released in 1991, set off a boom in arcade one-on-one combat games. (*) Its playable characters include the Chinese Interpol agent Chun-Li, the U.S. Air Force major Guile, and the rival martial artists Ryu and Ken, who throw fireballs with the Hadouken. For 10 points, name this Capcom fighting series.`,
    '<b><u>Street Fighter</u></b> [or <b><u>Street Fighter II</u></b>]', 3),
  T(24, VG, `This character's 2020 film had his look redesigned after fans mocked his human-like teeth in its first trailer. He was designed by Naoto Ohshima, with programming by Yuji Naka, to give his company a mascot to rival Nintendo's. (*) He collects golden rings and Chaos Emeralds, races through the Green Hill Zone, and battles Doctor Robotnik, also called Eggman, alongside his two-tailed fox friend Tails. For 10 points, name this speedy blue Sega character.`,
    '<b><u>Sonic the Hedgehog</u></b> [or <b><u>Sonic</u></b>]', 2),
  T(25, VG, `Characters in this series speak a nonsense language called Simlish, and a green diamond called a plumbob floats above the one being controlled. Players notoriously trap characters by removing the ladder from a swimming pool. (*) Created by Will Wright at Maxis, whose earlier city-builder was SimCity, it debuted in 2000 as a "life simulation" in which players build houses and guide virtual people's careers and relationships. For 10 points, name this best-selling Electronic Arts franchise.`,
    '<b><u>The Sims</u></b>', 3),

  // Other Pop Culture
  T(26, OT, `This company's name combines the Danish words "leg godt," meaning "play well." Its founder, a carpenter named Ole Kirk Christiansen, began by making wooden toys in the town of Billund. (*) In 1958 it patented its stud-and-tube coupling system, and in 1978 it introduced the minifigure, later the hero of a 2014 animated film featuring the song "Everything Is Awesome!" For 10 points, name this Danish toy company famous for its interlocking plastic bricks.`,
    '<b><u>LEGO</u></b> [or The <b><u>LEGO</u></b> Group]', 2),
  T(27, OT, `This product was inspired by Bild Lilli, a German doll based on a newspaper comic character. It was introduced at the 1959 American International Toy Fair by Mattel co-founder Ruth Handler. (*) Its full name is Barbara Millicent Roberts, after Handler's daughter, and its boyfriend Ken was named after Handler's son. Greta Gerwig directed a 2023 film about this doll starring Margot Robbie. For 10 points, name this blonde fashion doll.`,
    '<b><u>Barbie</u></b> [or Barbara Millicent <b><u>Roberts</u></b>]', 2),
  T(28, OT, `In this work, Peppermint Patty calls her friend "Chuck," and Linus waits each Halloween for the Great Pumpkin. Its 1965 Christmas television special features jazz by the Vince Guaraldi Trio. (*) In it, Lucy runs a psychiatric booth charging five cents, and a beagle sits atop his doghouse imagining dogfights with the Red Baron. For 10 points, name this comic strip by Charles Schulz featuring Charlie Brown and Snoopy.`,
    '<b><u>Peanuts</u></b>', 3),
  T(29, OT, `This designer was raised partly in an orphanage at Aubazine, where she learned to sew, and took her nickname from songs she sang in cafés. She popularized jersey fabric in womenswear and the collarless tweed suit. (*) A 1926 Vogue drawing of her simple "little black dress" compared it to Ford's Model T, and her 1921 perfume was named No. 5. For 10 points, name this French designer born Gabrielle, whose fashion house uses interlocking C's as its logo.`,
    'Coco <b><u>Chanel</u></b> [or Gabrielle <b><u>Chanel</u></b>]', 4),
  T(30, OT, `In 2010, researchers using computer time donated by Google proved that this object's "God's number" is 20 moves. It has over 43 quintillion possible positions. It was invented in 1974 by a Hungarian design professor, who first sold it in Hungary as the Bűvös kocka, and it has six faces of nine colored stickers that twist around a central mechanism. (*) For 10 points, name this puzzle in which every face must be turned to show a single color.`,
    '<b><u>Rubik\'s Cube</u></b> [or <b><u>Magic Cube</u></b>]', 2),
];

export const LIGHTNING: Tossup[] = [
  L(1, MO, 'In which Pixar film does a rat named Remy secretly cook at a Paris restaurant?', '<b><u>Ratatouille</u></b>', 1),
  L(2, MO, 'In the 1939 film "The Wizard of Oz," Dorothy\'s magic slippers are made of what gemstone?', '<b><u>ruby</u></b> [or <b><u>rubies</u></b>]', 2),
  L(3, MO, 'Which 1982 Ridley Scott film follows Rick Deckard as he hunts escaped replicants in Los Angeles?', '<b><u>Blade Runner</u></b>', 4),
  L(4, MO, 'Who wrote and directed the 2017 horror film "Get Out," winning the Oscar for Best Original Screenplay?', 'Jordan <b><u>Peele</u></b>', 4),
  L(5, MO, 'Which actress played Hermione Granger in all eight Harry Potter films?', 'Emma <b><u>Watson</u></b>', 2),
  L(6, MU, 'Which singer, known as the "Godfather of Soul," recorded "I Got You (I Feel Good)"?', 'James <b><u>Brown</u></b>', 3),
  L(7, MU, 'Which K-pop girl group has the members Jisoo, Jennie, Rosé and Lisa?', '<b><u>BLACKPINK</u></b>', 3),
  L(8, MU, 'Michael Jackson and Lionel Richie wrote what 1985 charity single recorded by USA for Africa?', '"<b><u>We Are the World</u></b>"', 4),
  L(9, MU, 'Which Canadian singer recorded "My Heart Will Go On" for the film "Titanic"?', 'Céline <b><u>Dion</u></b>', 2),
  L(10, MU, 'Which American rock band recorded the 1976 song "Hotel California"?', 'the <b><u>Eagles</u></b>', 3),
  L(11, SP, 'In bowling, what bird name is given to three strikes in a row?', '<b><u>turkey</u></b>', 3),
  L(12, SP, 'Which Brazilian city hosted the 2016 Summer Olympics?', '<b><u>Rio de Janeiro</u></b> [or <b><u>Rio</u></b>]', 2),
  L(13, SP, 'The Ryder Cup pits teams from the United States and Europe against each other in what sport?', '<b><u>golf</u></b>', 3),
  L(14, SP, 'Which heavyweight boxer was nicknamed "Iron Mike"?', 'Mike <b><u>Tyson</u></b> [or Michael Gerard <b><u>Tyson</u></b>]', 2),
  L(15, SP, 'In snooker, what is the standard maximum break, scored by potting every red with a black and then all the colors?', '<b><u>147</u></b>', 6),
  L(16, TV, 'Which game show, long hosted by Bob Barker, invites contestants to "come on down"?', '<b><u>The Price Is Right</u></b>', 2),
  L(17, TV, 'Which sitcom family, including Herman and Lily, lived at 1313 Mockingbird Lane?', 'The <b><u>Munsters</u></b>', 5),
  L(18, TV, 'In "Breaking Bad," what alias does chemistry teacher Walter White use in the drug trade?', '<b><u>Heisenberg</u></b>', 2),
  L(19, TV, 'What animated "modern Stone Age family" lives in the town of Bedrock?', 'The <b><u>Flintstones</u></b>', 1),
  L(20, TV, 'Who hosted NBC\'s "The Tonight Show" from 1962 to 1992?', 'Johnny <b><u>Carson</u></b>', 3),
  L(21, VG, 'What is the name of Mario\'s brother, who wears green?', '<b><u>Luigi</u></b>', 1),
  L(22, VG, 'Which company makes the PlayStation game consoles?', '<b><u>Sony</u></b>', 1),
  L(23, VG, 'In "Pac-Man," what is the name of the red ghost?', '<b><u>Blinky</u></b>', 4),
  L(24, VG, 'What 1972 Atari arcade game simulates table tennis with two paddles and a ball?', '<b><u>Pong</u></b>', 2),
  L(25, VG, 'What Nintendo handheld console, launched in 1989, came bundled with "Tetris" in North America?', '<b><u>Game Boy</u></b>', 3),
  L(26, OT, 'In standard English-language Scrabble, how many points is the letter Q worth?', '<b><u>10</u></b> [or <b><u>ten</u></b>]', 4),
  L(27, OT, 'In which board game do players solve a murder by naming a suspect such as Colonel Mustard, a weapon and a room?', '<b><u>Clue</u></b> [or <b><u>Cluedo</u></b>]', 2),
  L(28, OT, 'Which Italian fashion house uses the head of Medusa as its logo?', '<b><u>Versace</u></b>', 5),
  L(29, OT, 'Who created the comic strip "Calvin and Hobbes"?', 'Bill <b><u>Watterson</u></b>', 4),
  L(30, OT, 'What toy and game company owns Parker Brothers and makes Monopoly and Play-Doh?', '<b><u>Hasbro</u></b>', 4),
];
