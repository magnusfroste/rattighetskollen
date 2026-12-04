'use strict';
// The content of Rättighetskollen. Facts checked against the texts themselves: FN:s allmänna förklaring
// om de mänskliga rättigheterna (1948), barnkonventionen (svensk lag 2020), diskrimineringslagen (2008:567)
// and brottsbalken. Anything we were unsure of was left out.

// Station 1: rights in FN:s förklaring, and situations from everyday life.
// A situation: [text, right, why, other rights it could also fit (never shown in the same round)]
const RIGHTS = {
  yttrande: { name: 'Åsikts- och yttrandefrihet', art: 'art. 19' },
  privat: { name: 'Skydd för privatlivet', art: 'art. 12' },
  utbildning: { name: 'Rätt till utbildning', art: 'art. 26' },
  vila: { name: 'Rätt till vila och fritid', art: 'art. 24' },
  religion: { name: 'Tanke-, samvets- och religionsfrihet', art: 'art. 18' },
  mote: { name: 'Mötes- och föreningsfrihet', art: 'art. 20' },
  likhet: { name: 'Lika inför lagen, utan diskriminering', art: 'art. 7' },
  rattssakerhet: { name: 'Rättvis rättegång', art: 'art. 10–11' },
  rosta: { name: 'Rätt att rösta i fria val', art: 'art. 21' },
  arbete: { name: 'Rätt till arbete och lika lön', art: 'art. 23' },
  rorelse: { name: 'Rätt att röra sig fritt', art: 'art. 13' },
  asyl: { name: 'Rätt att söka asyl', art: 'art. 14' },
};

// What each right covers, in a line: shown when a pupil picks it for a situation it does not fit,
// so the feedback explains THIS mistake and not only the right answer.
const RIGHT_WHAT = {
  yttrande: 'att ha åsikter och få säga, söka och sprida information',
  privat: 'ditt privatliv: hem, familj, brev, meddelanden och ditt rykte',
  utbildning: 'att få gå i skolan – grundskolan gratis och obligatorisk',
  vila: 'vila, fritid, rimlig arbetstid och betald semester',
  religion: 'att tänka, tro, byta tro eller inte tro – och utöva sin tro',
  mote: 'att träffas fredligt och gå med i föreningar, också fackföreningar',
  likhet: 'att alla är lika inför lagen och skyddas mot diskriminering',
  rattssakerhet: 'en rättvis rättegång och att räknas som oskyldig tills skulden är bevisad',
  rosta: 'fria, hemliga och återkommande val',
  arbete: 'arbete, rättvisa villkor och lika lön för lika arbete',
  rorelse: 'att röra sig fritt och välja var man bor inom sitt land – och att lämna det',
  asyl: 'att söka skydd i ett annat land när man förföljs',
};

const SITUATIONS = [
  ['Du skriver en insändare i lokaltidningen om att busslinjen till skolan måste vara kvar.', 'yttrande', 'Att säga och sprida sin åsikt – också kritik mot makthavare – är yttrandefrihet.'],
  ['Ett land förbjuder alla tidningar som kritiserar regeringen.', 'yttrande', 'Censur av kritik är ett av de vanligaste angreppen på yttrandefriheten.'],
  ['Ni bildar en förening för att rädda den lokala badplatsen och håller ert första möte.', 'mote', 'Att gå samman med andra och träffas fredligt är mötes- och föreningsfrihet.'],
  ['Polisen skingrar en fredlig demonstration mot klimatpolitiken.', 'mote', 'En fredlig demonstration är ett möte. Att stoppa den utan skäl kränker mötesfriheten.', ['yttrande']],
  ['Arbetare som går med i en fackförening blir avskedade.', 'mote', 'Rätten att bilda och gå med i fackföreningar är en del av föreningsfriheten (den står också i art. 23).', ['arbete']],
  ['Någon läser din dagbok och lägger ut bilder på sidorna.', 'privat', 'Din dagbok, dina brev och dina meddelanden hör till ditt privatliv.'],
  ['En app säljer dina meddelanden till ett annat företag utan att fråga dig.', 'privat', 'Ingen får godtyckligt lägga sig i din korrespondens – det gäller också digitala meddelanden.'],
  ['Polisen läser alla mejl i ett land utan beslut från en domstol.', 'privat', 'Övervakning utan gränser och kontroll är ett ingrepp i privatlivet.'],
  ['Ett land stänger flickors skolor efter lågstadiet.', 'utbildning', 'Alla har rätt till utbildning, och grundutbildningen ska vara gratis och obligatorisk.', ['likhet']],
  ['Alla barn i landet får gå i grundskolan utan att betala.', 'utbildning', 'Så ser artikel 26 ut i praktiken: grundläggande utbildning ska vara avgiftsfri.'],
  ['En arbetsgivare låter personalen jobba tolv timmar om dagen, utan lediga dagar och utan semester.', 'vila', 'Alla har rätt till vila, fritid, rimlig arbetstid och betald semester.', ['arbete']],
  ['Du har semester och lediga helger från ditt sommarjobb.', 'vila', 'Lediga dagar och semester är rätten till vila och fritid.'],
  ['Ett land förbjuder en religion och stänger dess kyrkor, moskéer och tempel.', 'religion', 'Alla får tro – och utöva sin tro – ensam eller tillsammans med andra.'],
  ['Du byter religion, eller väljer att inte tro på någon gud alls.', 'religion', 'Religionsfriheten omfattar också rätten att byta tro eller att inte tro.'],
  ['En restaurang släpper inte in gäster med en viss hudfärg.', 'likhet', 'Alla är lika i värde och ska skyddas mot diskriminering.'],
  ['En person sitter två år i fängelse utan att ha fått någon rättegång.', 'rattssakerhet', 'Den som anklagas har rätt till en rättvis och offentlig rättegång inför en opartisk domstol.'],
  ['En tidning skriver att en granne "är skyldig" till ett brott innan domstolen har dömt.', 'rattssakerhet', 'Den som anklagas räknas som oskyldig tills skulden är bevisad (art. 11).'],
  ['En ung kvinna i fängelse får aldrig veta vad hon är anklagad för.', 'rattssakerhet', 'Utan att veta anklagelsen går det inte att försvara sig – en grund för rättssäkerhet.'],
  ['Vid valet får alla vuxna medborgare rösta, i hemliga och fria val.', 'rosta', 'Folket ska styra genom fria, hemliga och återkommande val.'],
  ['Regeringspartiet räknar rösterna själv, och resultatet är bestämt i förväg.', 'rosta', 'Ett val där resultatet är bestämt är inte ett fritt val.'],
  ['Två personer gör samma jobb, men den ena får lägre lön för att hon är kvinna.', 'arbete', 'Artikel 23 säger uttryckligen: lika lön för lika arbete.', ['likhet']],
  ['Du flyttar från Malmö till Luleå utan att be någon om lov.', 'rorelse', 'Alla får röra sig fritt och välja var de bor inom sitt land.'],
  ['Ett land kräver tillstånd för att resa mellan städerna inom landet.', 'rorelse', 'Krav på tillstånd för att resa inom landet begränsar rörelsefriheten.'],
  ['En familj flyr från krig och ber om skydd i ett annat land.', 'asyl', 'Den som förföljs har rätt att söka skydd – asyl – i andra länder.'],
];

// Station 2: barnkonventionen – a right, or a wish? [text, true if a right, why]
const CRC = [
  ['Gå i grundskolan utan att betala.', true, 'Artikel 28: grundskolan ska vara obligatorisk och gratis för alla barn.'],
  ['Få säga vad du tycker när vuxna fattar beslut om dig – och bli lyssnad på.', true, 'Artikel 12, en av de fyra grundprinciperna. Din åsikt ska väga mer ju äldre och mognare du är.'],
  ['Alltid få som du vill när du sagt din mening.', false, 'Artikel 12 ger rätt att bli hörd och tagen på allvar – inte rätt att alltid bestämma.'],
  ['Ha tid för vila, lek och fritid.', true, 'Artikel 31: vila, fritid, lek och att få vara med i kultur och konstnärligt liv.'],
  ['Få vård när du är sjuk.', true, 'Artikel 24: rätt till bästa möjliga hälsa och tillgång till hälso- och sjukvård.'],
  ['Skyddas från våld – också hemma.', true, 'Artikel 19: skydd mot alla former av våld, också från föräldrar.'],
  ['Ha ett namn och ett medborgarskap.', true, 'Artikel 7: barnet ska registreras när det föds och har rätt till namn och medborgarskap.'],
  ['Tänka och tro som du vill.', true, 'Artikel 14: tanke-, samvets- och religionsfrihet. Föräldrarna får vägleda dig efter din ålder.'],
  ['Skyddas från arbete som skadar din hälsa eller hindrar din skolgång.', true, 'Artikel 32: skydd mot ekonomiskt utnyttjande och skadligt arbete.'],
  ['Behandlas lika, oavsett vem dina föräldrar är eller var du kommer ifrån.', true, 'Artikel 2, en grundprincip: inget barn får diskrimineras.'],
  ['Använda ditt språk och din kultur om du tillhör en minoritet eller ett urfolk.', true, 'Artikel 30: barn i minoriteter och urfolk har rätt till sitt språk, sin kultur och sin religion.'],
  ['Ha ett privatliv – ingen får godtyckligt lägga sig i dina brev och meddelanden.', true, 'Artikel 16: rätt till privatliv, familj, hem och korrespondens.'],
  ['Träffa båda dina föräldrar regelbundet om de bor isär – om det inte är dåligt för dig.', true, 'Artikel 9: kontakt med båda föräldrarna, så länge det är för barnets bästa.'],
  ['Gå med i föreningar och vara med på fredliga möten.', true, 'Artikel 15: förenings- och mötesfrihet gäller också barn.'],
  ['Få skydd och hjälp om du flyr från krig.', true, 'Artikel 22: barn på flykt har rätt till skydd och hjälp.'],
  ['Få en egen mobiltelefon.', false, 'Trevligt, men ingen rättighet. Konventionen handlar om det alla barn behöver för att leva och utvecklas.'],
  ['Bestämma själv när du ska lägga dig.', false, 'Ingen rättighet. Föräldrarna har ansvar för din uppfostran och utveckling (artikel 18).'],
  ['Få veckopeng.', false, 'Ingen rättighet i konventionen. Den talar om skälig levnadsstandard (artikel 27) – inte om fickpengar.'],
  ['Slippa läxor.', false, 'Ingen rättighet. Konventionen ger rätt till utbildning – hur skolan lägger upp den bestämmer skolan.'],
  ['Ha ett eget rum.', false, 'Ingen rättighet. Artikel 27 kräver en skälig levnadsstandard, men inte ett eget rum.'],
  ['Rösta i riksdagsvalet när du är 15.', false, 'Inte i konventionen. I Sverige är rösträttsåldern 18 år. Men du har rätt att bli hörd i frågor som rör dig.'],
  ['Slippa gå i skolan om du inte har lust.', false, 'Tvärtom: artikel 28 säger att grundskolan ska vara obligatorisk – för att alla barn ska få utbildning.'],
  ['Spela datorspel så länge du vill.', false, 'Rätten till lek och fritid (artikel 31) betyder inte obegränsad skärmtid.'],
];

// Station 3: where does freedom of speech end? [post, true if protected, label, why]
const POSTS = [
  ['Jag tycker att statsministern gör ett uselt jobb. Byt regering!', true, 'Kritik av makthavare', 'Att kritisera makthavare är kärnan i yttrandefriheten – även hårt.'],
  ['Nya skollunchen är det sämsta jag ätit. 1/10.', true, 'En åsikt', 'En åsikt om maten skadar ingen person. Den är skyddad.'],
  ['Jag tror inte på någon gud, och religion borde hållas utanför politiken.', true, 'En åsikt om religion', 'Att ha och säga en åsikt om religion är skyddat – åt båda hållen.'],
  ['Jag håller inte med dig. Dina siffror om klimatet stämmer inte, kolla källan.', true, 'En debatt', 'Att säga emot och granska fakta är precis vad yttrandefriheten är till för.'],
  ['En satirisk teckning som driver med en känd politiker.', true, 'Satir', 'Satir om makthavare är skyddad. Skämt om makt har en lång tradition i demokratier.'],
  ['Skolan borde ha kortare dagar. Skriv på vår namninsamling!', true, 'Påverkan', 'Att samla namn och påverka är ett sätt att använda sin yttrandefrihet.'],
  ['Boken vi läste var tråkig och förutsägbar. Läs något annat.', true, 'En recension', 'En recension av ett verk är en åsikt och är skyddad.'],
  ['Jag är emot jakt och tycker att den borde förbjudas.', true, 'En politisk åsikt', 'Att tycka att en lag borde ändras är en skyddad åsikt.'],
  ['En nyhetsartikel granskar hur kommunen har använt skattepengar.', true, 'Granskning', 'Fria medier ska kunna granska makten – det är tryck- och yttrandefrihet.'],
  ['Jag är vegan och tycker att alla borde sluta äta kött.', true, 'En åsikt', 'En åsikt om hur andra borde leva skadar ingen och är skyddad.'],
  ['Jag ska slå ihjäl dig efter skolan.', false, 'Olaga hot', 'Ett hot som kan göra någon allvarligt rädd är olaga hot. Rätten att vara trygg väger tyngre.'],
  ['Alla ska veta att [klasskompis namn] har stulit pengar från kiosken. (Det är inte sant.)', false, 'Förtal', 'Att peka ut någon som brottslig så att andra ser ner på hen kan vara förtal.'],
  ['En nakenbild på en klasskompis delas i en gruppchatt.', false, 'Olaga integritetsintrång', 'Att sprida nakenbilder på någon kan vara olaga integritetsintrång – ett brott sedan 2018.'],
  ['Ett inlägg som kallar en hel folkgrupp för ohyra.', false, 'Hets mot folkgrupp', 'Att uttrycka missaktning för en grupp på grund av t.ex. etnicitet eller religion är hets mot folkgrupp.'],
  ['En skärmdump av en klasskompis diagnos från en privat chatt, utlagd för att håna.', false, 'Olaga integritetsintrång', 'Uppgifter om någons hälsa som sprids och kan skada allvarligt kan vara olaga integritetsintrång.'],
  ['Ett falskt konto i en klasskompis namn som lägger ut pinsamma saker.', false, 'Olovlig identitetsanvändning', 'Att utge sig för att vara någon annan så att hen tar skada kan vara olovlig identitetsanvändning.'],
  ['En bild på ditt hus med texten "vi vet var du bor" – om och om igen.', false, 'Olaga hot eller ofredande', 'Upprepade meddelanden för att skrämma någon kan vara olaga hot eller ofredande.'],
  ['Till en journalist: "Skriv en rad till om oss så hittar vi dig."', false, 'Olaga hot', 'Hot mot journalister är olaga hot – och ett angrepp på allas rätt att få veta.'],
  ['Ett meddelande till en klasskompis: "Du är äcklig, ingen vill ha dig här."', false, 'Kränkning – kan vara förolämpning', 'Att kränka någon med ord kan vara förolämpning, och i skolan är det kränkande behandling som skolan måste stoppa.'],
];

// Station 4: the seven grounds in diskrimineringslagen and four of its forms
const GROUNDS = [
  ['kon', 'Kön'], ['trans', 'Könsöverskridande identitet eller uttryck'], ['etnisk', 'Etnisk tillhörighet'],
  ['religion', 'Religion eller annan trosuppfattning'], ['funktion', 'Funktionsnedsättning'], ['sexuell', 'Sexuell läggning'],
  ['alder', 'Ålder'], ['ingen', 'Ingen av grunderna'],
];
const FORMS = [
  ['direkt', 'Direkt diskriminering', 'sämre behandlad än andra i samma läge'],
  ['indirekt', 'Indirekt diskriminering', 'en regel som verkar lika för alla men missgynnar en grupp'],
  ['trakasserier', 'Trakasserier', 'kränkningar som har med en grund att göra'],
  ['tillganglighet', 'Bristande tillgänglighet', 'rimliga åtgärder saknas för den som har en funktionsnedsättning'],
];
// [case, ground, form (null when no ground), why]
const CASES = [
  ['En nattklubb släpper inte in Ali och hans kompisar. Vakten säger att "sådana som ni" inte kommer in. Deras andra kompisar kommer in.', 'etnisk', 'direkt', 'De behandlas sämre än andra i samma läge, på grund av etnisk tillhörighet. Det är direkt diskriminering.'],
  ['Ett företag vill bara anställa personer under 30 till ett kontorsjobb, fast åldern inte spelar någon roll för jobbet.', 'alder', 'direkt', 'Äldre sökande sorteras bort bara för sin ålder. Det är direkt diskriminering.'],
  ['En stor butikskedja har bara trappor in, fast en ramp vore lätt att bygga. Den som har rullstol kan inte handla där.', 'funktion', 'tillganglighet', 'En rimlig åtgärd saknas för den som har en funktionsnedsättning: bristande tillgänglighet.'],
  ['På idrotten kallar några killar en klasskompis för nedsättande ord om homosexuella, varje lektion.', 'sexuell', 'trakasserier', 'Kränkande ord kopplade till sexuell läggning är trakasserier – oavsett vilken läggning den utsatte har.'],
  ['En skola förbjuder all huvudbonad på lektionerna – även slöja och kippa.', 'religion', 'indirekt', 'Regeln ser lika ut för alla, men slår hårt mot elever som bär huvudbonad av religiösa skäl: indirekt diskriminering, om regeln inte har ett godtagbart syfte.'],
  ['En hyresvärd säger nej till Fatima direkt när hon berättar att hon är muslim.', 'religion', 'direkt', 'Hon får nej just för sin religion. Det är direkt diskriminering.'],
  ['På sommarjobbet får en tjej lägre lön än killen som gör exakt samma sak.', 'kon', 'direkt', 'Sämre lön för samma arbete på grund av kön är direkt diskriminering.'],
  ['Kollegor kallar med flit en transperson vid hens gamla namn, för att håna hen.', 'trans', 'trakasserier', 'Kränkningar som har med könsöverskridande identitet att göra är trakasserier.'],
  ['Ett jobb kräver att alla sökande är minst 1,80 lång, fast längden inte behövs i jobbet.', 'kon', 'indirekt', 'Kravet gäller alla, men betydligt fler kvinnor än män sorteras bort. Det är indirekt diskriminering på grund av kön.'],
  ['En man på 75 får inte teckna ett mobilabonnemang. Butiken säger att han är för gammal.', 'alder', 'direkt', 'Han nekas en tjänst bara för sin ålder: direkt diskriminering.'],
  ['I klassens gruppchatt skämtar några hela tiden om en klasskompis hudfärg, trots att hon har sagt ifrån.', 'etnisk', 'trakasserier', 'Kränkningar kopplade till etnisk tillhörighet – hudfärg räknas dit – är trakasserier.'],
  ['En kvinna får inte sin anställning förlängd när chefen får veta att hon är gravid.', 'kon', 'direkt', 'Att missgynnas för att man är gravid räknas som diskriminering på grund av kön.'],
  ['Elin blir utfryst för att hon har rött hår.', 'ingen', null, 'Hårfärg är ingen diskrimineringsgrund. Men det är kränkande behandling, och skolan måste enligt skollagen utreda och stoppa det.'],
  ['En klasskompis blir retad för att han håller på ett visst fotbollslag.', 'ingen', null, 'Fotbollslag är ingen diskrimineringsgrund. Men retandet är kränkande behandling som skolan måste stoppa.'],
  ['Simon kommer inte med i skolans schacklag, eftersom fem andra vann uttagningen.', 'ingen', null, 'En uttagning där alla får samma chans är inte diskriminering – och inte heller kränkande.'],
];

// Station 5: the timeline [year, event, what it led to]
const EVENTS = [
  [1945, 'FN bildas', 'efter andra världskriget, för att bevara fred och främja mänskliga rättigheter'],
  [1948, 'FN antar den allmänna förklaringen om de mänskliga rättigheterna', '30 artiklar som gäller alla människor'],
  [1950, 'Europakonventionen skrivs under', 'den gav senare Europadomstolen, där enskilda kan klaga på ett land'],
  [1961, 'Amnesty International grundas', 'en fristående organisation som arbetar för fångar och mot tortyr'],
  [1965, 'FN antar konventionen mot rasdiskriminering', 'länder som skriver under förbinder sig att motverka rasism'],
  [1966, 'FN antar två konventioner om medborgerliga och sociala rättigheter', 'förklaringens idéer blir bindande för de länder som anslutit sig'],
  [1979, 'FN antar kvinnokonventionen', 'mot diskriminering av kvinnor'],
  [1989, 'FN antar barnkonventionen', '54 artiklar om barns rättigheter'],
  [1990, 'Sverige ratificerar barnkonventionen', 'Sverige lovar att följa den'],
  [1995, 'Europakonventionen blir svensk lag', 'svenska domstolar ska följa den direkt'],
  [2002, 'Internationella brottmålsdomstolen (ICC) börjar arbeta', 'personer kan dömas för folkmord och krigsbrott'],
  [2006, 'FN antar konventionen om rättigheter för personer med funktionsnedsättning', 'tillgänglighet blir en mänsklig rättighet'],
  [2009, 'Diskrimineringslagen börjar gälla i Sverige', 'sju grunder samlas i en lag, med DO som tillsyn'],
  [2018, 'Olaga integritetsintrång blir ett brott', 'att sprida t.ex. nakenbilder för att skada blir straffbart'],
  [2020, 'Barnkonventionen blir svensk lag', 'domstolar och myndigheter ska tillämpa den direkt'],
];

// The final quiz: [question, right answer, three wrong, explanation]
const BANK = [
  ['När antog FN den allmänna förklaringen om de mänskliga rättigheterna?', '1948', '1945', '1989', '1918', 'Den 10 december 1948, tre år efter andra världskriget. Den 10 december är de mänskliga rättigheternas dag.'],
  ['Hur många artiklar har FN:s allmänna förklaring?', '30', '10', '54', '100', 'Förklaringen har 30 artiklar. Barnkonventionen har 54.'],
  ['Sedan när är barnkonventionen svensk lag?', '1 januari 2020', '1989', '1948', '2009', 'Sverige anslöt sig 1990, men först 2020 blev konventionen lag – så att domstolar och myndigheter ska följa den direkt.'],
  ['Vem räknas som barn i barnkonventionen?', 'Alla under 18 år', 'Alla under 15 år', 'Alla som går i grundskolan', 'Alla under 12 år', 'Konventionen gäller varje människa under 18 år.'],
  ['Vilken är INTE en av barnkonventionens fyra grundprinciper?', 'Rätten till en egen mobil', 'Barnets bästa', 'Inget barn får diskrimineras', 'Rätten att säga sin mening och bli hörd', 'De fyra är: icke-diskriminering (art. 2), barnets bästa (art. 3), liv och utveckling (art. 6) och rätten att bli hörd (art. 12).'],
  ['Vad betyder "barnets bästa" (artikel 3)?', 'I beslut som rör barn ska man först tänka på vad som är bäst för barnet', 'Barnet bestämmer alltid själv', 'Föräldrarna bestämmer alltid', 'Det barn som sköter sig bäst får mest', 'Barnets bästa ska komma i första rummet vid alla åtgärder som rör barn.'],
  ['Vad innebär rätten att bli hörd (artikel 12)?', 'Du får säga din mening, och den ska tas på allvar efter ålder och mognad', 'Du bestämmer alltid själv', 'Vuxna måste göra som du säger', 'Bara barn över 15 får säga något', 'Du har rätt att bli lyssnad på – inte rätt att alltid få som du vill.'],
  ['Hur många diskrimineringsgrunder finns i diskrimineringslagen?', 'Sju', 'Tre', 'Tolv', 'Fem', 'Kön, könsöverskridande identitet eller uttryck, etnisk tillhörighet, religion eller annan trosuppfattning, funktionsnedsättning, sexuell läggning och ålder.'],
  ['Vilken av dessa är en diskrimineringsgrund?', 'Funktionsnedsättning', 'Hårfärg', 'Vilket fotbollslag man håller på', 'Klädstil', 'Funktionsnedsättning är en av de sju. Att bli retad för hår eller kläder är ändå kränkande behandling som skolan måste stoppa.'],
  ['Vilken myndighet tar emot anmälningar om diskriminering?', 'Diskrimineringsombudsmannen (DO)', 'Skatteverket', 'Försäkringskassan', 'Trafikverket', 'DO har tillsyn över diskrimineringslagen och tar emot anmälningar.'],
  ['Vad skyddar INTE yttrandefriheten?', 'Hot mot en person', 'Kritik mot regeringen', 'En dålig recension', 'Att säga att man tycker annorlunda', 'Hot kan vara olaga hot. Yttrandefriheten får begränsas för att skydda andra.'],
  ['Vad är olaga integritetsintrång?', 'Att sprida t.ex. nakenbilder eller uppgifter om någons hälsa så att personen kan skadas allvarligt', 'Att kritisera en politiker', 'Att starta en förening', 'Att skriva en insändare', 'Det blev ett brott 2018 – bland annat för att stoppa spridning av nakenbilder på nätet.'],
  ['Vad är skillnaden mellan förklaringen från 1948 och en konvention?', 'En konvention är bindande för de länder som har anslutit sig', 'Förklaringen är lag i alla länder', 'Det finns ingen skillnad', 'En konvention gäller bara i Europa', 'Förklaringen är inte juridiskt bindande. En konvention är ett avtal som länderna lovar att följa.'],
  ['Vad gör FN:s råd för mänskliga rättigheter?', 'Granskar hur länder följer de mänskliga rättigheterna', 'Dömer enskilda brottslingar', 'Stiftar svenska lagar', 'Delar ut Nobels fredspris', 'Rådet i Genève granskar alla FN:s medlemsländer och kan peka ut kränkningar.'],
  ['Vilken internationell domstol i Haag dömer personer för folkmord och krigsbrott?', 'Internationella brottmålsdomstolen (ICC)', 'Europadomstolen', 'Högsta domstolen', 'FN:s generalförsamling', 'ICC började arbeta 2002 och dömer enskilda personer, inte länder.'],
  ['Vad gör Europadomstolen?', 'Prövar klagomål på att ett land brutit mot Europakonventionen', 'Dömer i svenska trafikmål', 'Stiftar EU:s lagar', 'Bestämmer över FN', 'Den som anser att ett land kränkt hens rättigheter kan till slut klaga hos Europadomstolen i Strasbourg.'],
  ['Vad är Amnesty International?', 'En fristående organisation som arbetar mot kränkningar av mänskliga rättigheter', 'En del av Sveriges regering', 'En FN-domstol', 'Ett politiskt parti', 'Amnesty grundades 1961 och är fristående från stater och partier.'],
  ['Vad är indirekt diskriminering?', 'En regel som ser lika ut för alla men missgynnar en viss grupp', 'Att någon säger något elakt en gång', 'Att bli sämre behandlad öppet på grund av sitt kön', 'Att bli retad för sin hårfärg', 'Till exempel ett längdkrav som inte behövs i jobbet – det sorterar bort fler kvinnor.'],
  ['En elev blir retad för sin klädstil. Vad gäller?', 'Skolan måste utreda och stoppa den kränkande behandlingen', 'Skolan behöver inte göra något, eftersom det inte är diskriminering', 'Eleven måste själv anmäla till polisen', 'Bara föräldrarna får göra något', 'Skollagen kräver att skolan utreder och stoppar kränkande behandling, oavsett orsak.'],
  ['Yttrandefrihet krockar med skydd för privatlivet. Vem avgör var gränsen går i Sverige?', 'Lagar som riksdagen stiftar, och domstolarna', 'Den som skriver inlägget', 'Den som har flest följare', 'Skolan', 'Riksdagen sätter gränserna i lag, och domstolarna avgör i det enskilda fallet.'],
  ['Varför bildades FN 1945?', 'För att bevara fred och säkerhet efter andra världskriget', 'För att skapa en gemensam valuta', 'För att ordna olympiska spel', 'För att ersätta ländernas regeringar', 'FN:s syfte är fred och säkerhet, samarbete mellan länder och respekt för de mänskliga rättigheterna.'],
  ['Vilken rättighet handlar artikel 19 i förklaringen om?', 'Åsikts- och yttrandefrihet', 'Rätt till utbildning', 'Rätt till vila', 'Rätt att söka asyl', 'Artikel 19: att ha åsikter och att söka, ta emot och sprida information.'],
  ['Kan rättigheter begränsas i Sverige?', 'Ja, vissa kan begränsas genom lag, men bara av vissa skäl', 'Nej, aldrig', 'Ja, om en polis tycker det', 'Ja, av vem som helst', 'Regeringsformen säger när t.ex. yttrandefriheten får begränsas. Andra, som förbudet mot tortyr, får aldrig begränsas.'],
  ['Vilken av dessa är en kränkning av mänskliga rättigheter?', 'Ett land fängslar journalister för att de kritiserat makthavare', 'En skola har läxor', 'Man måste vara 18 för att rösta', 'Det kostar pengar att gå på bio', 'Att straffa kritik kränker yttrandefriheten och pressfriheten.'],
  ['Vad betyder det att rättigheterna är universella?', 'De gäller alla människor, överallt', 'De gäller bara i Europa', 'De gäller bara vuxna', 'De gäller bara medborgare', 'Artikel 1: alla människor är födda fria och lika i värde och rättigheter.'],
  ['Barnkonventionen säger att barn ska skyddas från arbete som …', 'skadar hälsan eller hindrar skolgången', 'görs på sommarlovet', 'betalas med lön', 'man gör hemma', 'Artikel 32 förbjuder inte allt arbete – bara det som utnyttjar barn, är farligt eller tar skolan ifrån dem.'],
];
