// Alle Texte der Webseite – übernommen von seetal-print.ch, wo nötig sprachlich angepasst
// (Schweizer Schreibweise "ss", Tippfehler korrigiert, Wiederholungen gekürzt).

export const firma = {
  name: 'Seetal-Print',
  inhaberin: 'Jasmin Fischbacher',
  strasse: 'Seematte 2a',
  plz: '6295',
  ort: 'Mosen',
  tel: '+41 76 499 62 95',
  telHref: 'tel:+41764996295',
  mail: 'info@seetal-print.ch',
  url: 'https://www.seetal-print.ch',
  maps: 'https://www.google.com/maps/search/?api=1&query=Seematte+2a%2C+6295+Mosen',
  // Anfrageformular: Web3Forms leitet Anfragen per E-Mail weiter.
  // Zugangsschlüssel ("Access Key") für info@seetal-print.ch auf https://web3forms.com erstellen und hier eintragen.
  // Solange der Schlüssel leer ist, öffnet das Formular das E-Mail-Programm mit der fertigen Anfrage.
  formular: {
    key: '',
    endpoint: 'https://api.web3forms.com/submit',
    name: 'Web3Forms der Web3Creative, Kerala (Indien)',
    ort: 'Die Server des Anbieters befinden sich in den USA.',
    datenschutz: 'https://web3forms.com/privacy',
  },
  // Hosting-Anbieter der Website, z. B. 'GitHub Pages (GitHub, Inc., USA)' – leer lassen, solange noch nicht festgelegt.
  hosting: 'Vercel Inc., USA',
  social: {
    instagram: 'https://www.instagram.com/seetal_print.ch/',
    facebook: 'https://www.facebook.com/JCUT.Beschriftung.Textildruck.Banner.Aufkleber',
    linkedin: 'https://www.linkedin.com/company/seetal-print',
  },
};

export const nav = [
  {
    key: 'textil', label: 'Textildruck', href: 'textildruck/', title: 'Textildruck & Stickereien',
    text: 'Von Kleidungen bis Mützen zu Taschen – wir bedrucken alles!', img: 'textil/verein-heuroepfel-set',
    items: 'T-Shirt, Hoodies, Taschen', rowImg: 'textil/hoodie-golden-dream',
    subs: [
      { id: 't-shirt', label: 'T-Shirt bedrucken', note: 'Für Firmen, Vereine oder private Designs', old: 'textildruck/t-shirt-druck' },
      { id: 'vereinsbekleidung', label: 'Vereinsbekleidung', note: 'Einheitlich, mit Logo oder Namen', old: 'textildruck/vereinsbekleidung-drucken' },
      { id: 'arbeitskleider', label: 'Arbeitskleider', note: 'Bedruckt oder bestickt mit Logo', old: 'textildruck/arbeitskleider-drucken' },
      { id: 'jacken', label: 'Jacken', note: 'Softshell-, Regen- oder Fleecejacken', old: 'textildruck/jacken-drucken' },
      { id: 'hoodies', label: 'Hoodies & Pullover', note: 'Starke Farben, bequemer Tragekomfort', old: 'textildruck/hoodie-pullover-druck' },
    ],
  },
  {
    key: 'beschriftung', label: 'Beschriftungen', href: 'beschriftungen/', title: 'Beschriftungen für Fahrzeuge & Schaufenster',
    text: 'Von Autos bis Schaufenster zu Booten – wir beschriften alles!', img: 'beschriftung/auto-trias-canis',
    items: 'Schaufenster, Auto, Firmen', rowImg: 'beschriftung/auto-trias-canis',
    subs: [
      { id: 'autobeschriftung', label: 'Autobeschriftung', note: 'Für Firmen & Privat, rückstandsfrei entfernbar', old: 'beschriftungen/autobeschriftung' },
      { id: 'boote', label: 'Boote beschriften', note: 'Motor-, Segel- und Schlauchboote', old: 'beschriftungen/boote-beschriften' },
      { id: 'flotten', label: 'Flottenbeschriftung', note: 'Einheitlich auf jedem Firmenfahrzeug', old: 'beschriftungen/flottenbeschriftung' },
      { id: 'schaufenster', label: 'Schaufensterbeschriftung', note: 'Aufmerksamkeitsstark & verkaufsfördernd', old: 'beschriftungen/schaufensterbeschriftung' },
    ],
  },
  {
    key: 'banner', label: 'Banner / Blachen', href: 'banner-blachen-drucken/', title: 'Banner, Blachen & Werbeblachen',
    text: 'Von Bauzäunen bis Events zu Gerüsten – wir bedrucken alle Banner!', img: 'banner/bogenschuetzen',
    items: 'Werbung, Bau, Zaun', rowImg: 'banner/bogenschuetzen',
    subs: [
      { id: 'vereinsbanner', label: 'Vereinsbanner', note: 'Für Sportanlässe, Feste & Jubiläen', old: 'banner-blachen-drucken/vereinsbanner-bedrucken' },
      { id: 'werbebanner', label: 'Werbebanner', note: 'Für Events, Messen & Aussenwerbung', old: 'banner-blachen-drucken/werbebanner-drucken' },
      { id: 'baustellenbanner', label: 'Baustellenbanner', note: 'Werbung & Sichtschutz am Bauzaun', old: 'banner-blachen-drucken/baustellenbanner-drucken' },
    ],
  },
  {
    key: 'aufkleber', label: 'Aufkleber', href: 'aufkleber-drucken/', title: 'Individuelle Aufkleber & Etiketten',
    text: 'Von Autos bis Flaschen zu Verpackungen – wir drucken Ihre Aufkleber!', img: 'aufkleber/etikett-doming-jcut',
    items: 'Etiketten, Logoaufkleber', rowImg: 'aufkleber/etikett-doming-jcut',
    subs: [
      { id: 'etiketten', label: 'Etiketten', note: 'Für Flaschen, Produkte & Adressen', old: 'aufkleber-drucken/etiketten' },
      { id: 'autoaufkleber', label: 'Autoaufkleber', note: 'Wetterfest & UV-geschützt', old: 'aufkleber-drucken/autoaufkleber' },
      { id: 'logoaufkleber', label: 'Logoaufkleber', note: 'Ihr Firmenlogo als Aufkleber', old: 'aufkleber-drucken/logoaufkleber' },
    ],
  },
  { key: 'ueber', label: 'Über uns', href: 'ueber-uns/' },
  { key: 'kontakt', label: 'Kontakt', href: 'kontakt/' },
];

export const warum = [
  { icon: 'drucker', h: 'Topaktuelle Drucker', p: 'Wir setzen auf innovative Druckverfahren für präzise und langlebige Ergebnisse.' },
  { icon: 'schnell', h: 'Schnell & zuverlässig', p: 'Kurze Produktionszeiten und termingerechte Lieferung für maximale Zufriedenheit.' },
  { icon: 'material', h: 'Hochwertige Materialien', p: 'Nur beste Materialien für perfekte Druckqualität und hohe Widerstandsfähigkeit.' },
  { icon: 'beratung', h: 'Individuelle Beratung', p: 'Persönlicher Service und massgeschneiderte Lösungen für jedes Projekt.' },
];

export const referenzen = [
  { text: 'Wir sind sehr froh über die unkomplizierte Zusammenarbeit mit Seetal-Print. Die Bestellung und Lieferung läuft jeweils ohne Probleme ab. Freundlicher Service und sehr gute Qualität.', name: 'Sarina Schmuki', firma: 'Randstad, 8050 Zürich' },
  { text: 'Seetal-Print ist absolut zu empfehlen! Jasmin ist eine Powerfrau 💪 ob T-Shirt-Druck oder Auto-Beschriftung, sie ist schnell, kreativ, flexibel und professionell. Ich bin HAPPY mit der qualitativ hochwertigen Arbeit!', name: 'Steffi Heim', firma: 'TriasCanis GmbH, 8471 Oberwil' },
  { text: 'Unglaublich kompetente Beratung und kaum zu übertreffende Qualität. Sie hatten unsere Artikel in top Ausführung und kürzester Zeit verarbeitet (da wir einen Engpass hatten). Sehr kundenorientiert und seriös – 10/10!', name: 'BenjiBonus', firma: 'Rapper/Songwriter, 5400 Baden' },
];

export const kunden = [
  { file: 'abfalltaucher', name: 'Abfalltaucher Schweiz' },
  { file: 'sodastream', name: 'Sodastream' },
  { file: 'ssi-schaefer', name: 'SSI Schäfer' },
  { file: 'dancers-world', name: 'Dancers World' },
  { file: 'randstad', name: 'Randstad' },
];

export const laufband = ['Textildruck', 'Stickerei', 'Autobeschriftung', 'Schaufenster', 'Banner & Blachen', 'Aufkleber', 'Etiketten', 'Bootsbeschriftung', 'Vereinsbekleidung', 'Arbeitskleider', 'Flottenbeschriftung', 'Logoaufkleber'];

export const galerie = [
  { img: 'textil/hoodie-golden-dream', cat: 'textil', catLabel: 'Textildruck', t: 'Merch-Hoodies für Benji Bonus', alt: 'Zwei Personen in schwarzen Hoodies mit «Golden Dream»-Rückendruck vor dem Seetal-Print-Banner' },
  { img: 'beschriftung/auto-trias-canis', cat: 'beschriftung', catLabel: 'Autobeschriftung', t: 'Bus für Trias Canis', alt: 'Dunkler Bus mit Wolfskopf-Logo und Schriftzug Trias Canis' },
  { img: 'banner/bogenschuetzen', cat: 'banner', catLabel: 'Vereinsbanner', t: 'Banner für die Bogenschützen Uttigen', alt: 'Rundes Vereinslogo der Bogenschützen Uttigen auf einem Banner' },
  { img: 'beschriftung/fenster-zauberfaden', cat: 'beschriftung', catLabel: 'Schaufensterbeschriftung', t: 'Schaufenster für Zauberfaden', alt: 'Beleuchtetes Schaufenster des Nähgeschäfts Zauberfaden mit Folienbeschriftung' },
  { img: 'textil/verein-heuroepfel-set', cat: 'textil', catLabel: 'Vereinsbekleidung', t: 'Set für die Guggenmusik Heuröpfel', alt: 'Halstücher, Taschen, Caps und Shirts mit dem Logo der Guggenmusik Heuröpfel' },
  { img: 'aufkleber/etikett-doming-jcut', cat: 'aufkleber', catLabel: 'Etiketten', t: 'Doming-Etiketten mit 3D-Effekt', alt: 'Glänzende Doming-Etiketten in Regenbogenfarben' },
  { img: 'beschriftung/flotte-region-seetal', cat: 'beschriftung', catLabel: 'Flottenbeschriftung', t: 'Lieferwagen für Region Seetal', alt: 'Weisser Lieferwagen mit grosser Erdbeere und Schriftzug region seetal Lieferdienst' },
  { img: 'textil/jacke-buerinneschuel', cat: 'textil', catLabel: 'Jacken', t: 'Jacken für die Bürinneschuel Arenenberg', alt: 'Schwarze Softshelljacke mit weissem Druck: Kuh vor Bergen, Bürinneschuel Arenenberg' },
  { img: 'beschriftung/boot-belisama', cat: 'beschriftung', catLabel: 'Bootsbeschriftung', t: 'Bootsname für die Belisama', alt: 'Bootsname Belisama mit Wellenlinie auf einem Aluminiumboot' },
  { img: 'banner/schwingfest', cat: 'banner', catLabel: 'Banner', t: 'Banner fürs Frauen- und Meitli-Schwingfest', alt: 'Banner für das Frauen- und Meitli-Schwingfest in Uezwil' },
  { img: 'aufkleber/tinitus', cat: 'aufkleber', catLabel: 'Aufkleber', t: 'Sousaphon der Guggenmusik Tinitus', alt: 'Orange Folienschrift Tinitus Villmergen auf dem Schallbecher eines Sousaphons' },
  { img: 'textil/arbeit-letzhelp', cat: 'textil', catLabel: 'Arbeitskleider', t: 'Leuchtjacken für LetzHelp', alt: 'Gelbe Leuchtjacken mit Aufdruck Sanität und LetzHelp' },
];

const schritte = (was, drei) => [
  { art: 'kontakt', h: 'Kontakt aufnehmen', p: `Melden Sie sich per E-Mail oder Telefon – wir beraten Sie persönlich und finden gemeinsam die beste Lösung für ${was}.` },
  { art: 'gzd', h: 'Design abstimmen', p: 'Schicken Sie uns Ihr Logo und Ihre Texte per E-Mail. Wir gestalten einen Entwurf nach Ihren Wünschen und senden Ihnen ein «Gut zum Druck» zur Freigabe.' },
  drei,
];
const liefern = (was) => ({ art: 'paket', h: 'Produkte erhalten', p: `Sobald ${was} fertig sind, liefern wir sie Ihnen persönlich oder per Post. Dabei legen wir Wert auf eine termingerechte Übergabe – damit Sie rundum zufrieden sind.` });
const montieren = { art: 'montage', h: 'Design montieren', p: 'Sobald Ihre Beschriftung bereit ist, kontaktieren wir Sie für einen Montagetermin. Alternativ senden wir Ihnen die Beschriftung samt Anleitung zur Selbstmontage zu.' };
export const schritteStart = schritte('Ihr Projekt', liefern('Ihre Produkte'));

// ---------------------------------------------------------------------------
export const kategorien = {
  textil: {
    slug: 'textildruck', cat: 'textil', nav: 'textil',
    seoTitle: 'Textildruck & Stickereien nach Ihrer Vorstellung | Seetal-Print',
    seoDesc: 'Ob auffälliger Druck oder elegante Stickerei – wir kümmern uns darum. Ideal für T-Shirts, Hoodies, Taschen, Poloshirts, Jacken, Vereinskleidung und mehr.',
    h1: 'Textildruck & Stickereien',
    lead: 'Von Kleidungen bis Mützen zu Taschen – wir bedrucken alles!',
    hero: { img: 'textil/dtg-drucker', alt: 'Pinkes T-Shirt liegt im Textildrucker bereit' },
    intro: {
      h2: 'Über Textildruck & Stickereien',
      h3: 'Ob auffälliger Druck oder elegante Stickerei – wir veredeln Textilien genau nach Ihren Vorstellungen.',
      p: 'Vom kosteneffizienten Textildruck mit brillanten Farben und langlebiger Waschbeständigkeit bis zur hochwertigen Stickerei mit edlem Finish – ideal für T-Shirts, Hoodies, Taschen, Poloshirts, Jacken und vieles mehr. Verschiedene Techniken wie Digitaldruck, Siebdruck oder Maschinenstickerei garantieren präzise Ergebnisse für jeden Anspruch.',
    },
    band: { img: 'textil/verein-tierwaisenhaus', alt: 'Bunte Halstücher, Shirts und Hoodies mit dem Logo des Tierwaisenhauses Oberglatt' },
    methodsTitle: 'Unsere Druckverfahren',
    methodsSet: 'verfahren', methodsClass: 'methods--5',
    methods: [
      { art: 'flex', h: 'Flex- & Digitaldruck', p: 'Beim Flexdruck wird das Design mit einem Schneideplotter aus der Folie geschnitten und anschliessend unter Hitze und Druck direkt auf das Textil gepresst.' },
      { art: 'sieb', h: 'Siebdruck', p: 'Beim Siebdruck wird die Farbe mit einem Rakel durch ein feinmaschiges Gewebe auf das Material gedrückt – eine Schablone deckt dabei die nicht zu bedruckenden Bereiche ab.' },
      { art: 'dtf', h: 'DTF-Druck', p: 'Beim DTF-Verfahren (Direct to Film) wird das Design direkt auf eine Spezialfolie gedruckt und anschliessend auf das Textil übertragen – für lebendige Farben und höchste Detailgenauigkeit.' },
      { art: 'sublimation', h: 'Sublimationsdruck', p: 'Beim Sublimationsdruck werden spezielle Tinten durch Hitze gasförmig und direkt ins Polyestergewebe eingebracht – für brillante Farben ohne spürbaren Aufdruck.' },
      { art: 'stick', h: 'Textilstick', p: 'Bei der Textilstickerei werden Designs, Logos oder Muster mit farbigen Fäden direkt in den Stoff genäht – ideal für Kleidung, Accessoires und Heimtextilien.' },
    ],
    productsTitle: 'Unsere Textil- & Stickprodukte',
    productsSub: 'Textildrucklösungen für alle Anliegen.',
    products: [
      {
        id: 't-shirt', h: 'T-Shirt bedrucken',
        sub: 'T-Shirt drucken lassen bei Seetal-Print – individuell, hochwertig & langlebig.',
        p: 'T-Shirts bedrucken mit Siebdruck, Digitaldruck oder Transferdruck – ideal für Firmen, Vereine oder private Designs. Hochwertige Drucke, starke Farben, langlebige Ergebnisse.',
        staffel: { h: 'T-Shirt-Staffelpreise', p: 'Profitieren Sie von attraktiven Staffelpreisen für bedruckte T-Shirts – mehr Stück, weniger Preis! Je grösser Ihre T-Shirt-Bestellung, desto günstiger der Preis pro Stück. Ideal für Firmen, Events oder Vereinsaktionen.' },
        imgs: [
          ['textil/tshirt-golden-dream', 'Vier schwarze T-Shirts mit goldenem «Golden Dream»-Druck für Benji Bonus'],
          ['textil/tshirt-schwalben', 'Schwarzes Damen-T-Shirt mit grünen Schwalben-Motiv'],
          ['textil/tshirt-bullstaff', 'Graue T-Shirts mit Jubiläumslogo der Bullstaff-Hilfe'],
          ['textil/tshirt-dancers-world', 'Gestapelte T-Shirts mit Logo der Tanzschule Dancers World'],
          ['textil/tshirt-randstad', 'Blaue T-Shirts mit weissem Randstad-Logo'],
        ],
      },
      {
        id: 'vereinsbekleidung', h: 'Vereinsbekleidung bedrucken',
        sub: 'Vereinsjacken & Vereinskleidung gestalten – individuell, einheitlich & langlebig.',
        p: 'Vereinsbekleidung bedrucken oder besticken – mit Logo, Namen oder Wunschdesign. Für Sportvereine, Clubs oder Events.',
        staffel: { h: 'Vereinsbekleidung-Staffelpreise', p: 'Profitieren Sie von attraktiven Staffelpreisen für Vereinsbekleidung – mehr bestellen, weniger zahlen! Je grösser Ihre Vereinsbestellung, desto günstiger der Preis pro Kleidungsstück. Einheitlicher Look, höchste Qualität und clevere Ersparnis.' },
        imgs: [
          ['textil/verein-heuroepfel-set', 'Halstücher, Taschen, Caps und Shirts der Guggenmusik Heuröpfel'],
          ['textil/verein-badges', 'Gestickte runde Badges mit Schäferhund für einen Hundeverein'],
          ['textil/verein-halstuecher', 'Gestapelte Halstücher mit Logo der Guggenmusik Morf'],
          ['textil/verein-kappen', 'Gestickte Kappen und Mützen für die Abfalltaucher Schweiz'],
          ['textil/verein-hoodie-abfalltaucher', 'Dunkler Hoodie mit gesticktem Logo der Abfalltaucher Schweiz'],
        ],
      },
      {
        id: 'arbeitskleider', h: 'Arbeitskleider bedrucken',
        sub: 'Arbeitsjacken & Arbeitskleider mit Logo – besticken oder bedrucken bei Seetal-Print.',
        p: 'Arbeitskleider und Arbeitsjacken bedrucken oder besticken – mit Logo, Name oder individuellem Aufdruck. Ideal für Firmen, Teams oder Handwerksbetriebe.',
        staffel: { h: 'Arbeitskleider-Staffelpreise', p: 'Profitieren Sie von attraktiven Staffelpreisen für Arbeitskleider – mehr bestellen, weniger zahlen! Je grösser Ihre Bestellung, desto günstiger der Preis pro Kleidungsstück. Robuste Qualität, professioneller Look und attraktive Mengenrabatte.' },
        imgs: [
          ['textil/arbeit-seeberger', 'Orange Leuchtjacken, Shirts und Aufkleber für J. Seeberger Tiefbau'],
          ['textil/arbeit-letzhelp', 'Gelbe Leuchtjacken mit Aufdruck Sanität und LetzHelp'],
          ['textil/arbeit-randstad-westen', 'Blaue Westen mit weissem Randstad-Logo'],
          ['textil/arbeit-lexcoating-hose', 'Beige Arbeitshosen mit gesticktem Lexcoating-Logo'],
          ['textil/arbeit-ergocad', 'Grauer Hoodie mit gesticktem Ergocad-Logo'],
          ['textil/arbeit-latzhose', 'Navy Latzhose mit rotem Logo-Druck einer Garage'],
        ],
      },
      {
        id: 'jacken', h: 'Jacken bedrucken',
        sub: 'Jacken bedrucken & besticken bei Seetal-Print – individuell, langlebig & professionell.',
        p: 'Jacken bedrucken oder besticken – ideal für Firmen, Vereine oder Events. Ob Softshell-, Regen- oder Fleecejacke: Wir wählen das passende Verfahren für langlebige Ergebnisse.',
        staffel: { h: 'Jacken-Staffelpreise', p: 'Profitieren Sie von attraktiven Staffelpreisen für Jacken – mehr bestellen, weniger zahlen! Je grösser Ihre Bestellung, desto günstiger der Preis pro Stück. Hochwertige Qualität, einheitlicher Look und clevere Ersparnis.' },
        imgs: [
          ['textil/jacke-buerinneschuel', 'Schwarze Softshelljacke mit Rückendruck der Bürinneschuel Arenenberg'],
          ['textil/jacke-ani-active', 'Braune Softshelljacke mit grünem Ani-Active-Logo'],
          ['textil/jacke-vip-hundetraining', 'Rot-schwarze Jacke mit reflektierendem Druck für VIP Hundetraining'],
          ['textil/jacke-furter-gartenbau', 'Braune Jacke mit hellgrünem Logo von Furter Gartenbau'],
          ['textil/jacke-odins', 'Graue Jacke mit Logo der Odins Hundeschule'],
        ],
      },
      {
        id: 'hoodies', h: 'Hoodies & Pullover bedrucken',
        sub: 'Hoodies & Pullover drucken lassen bei Seetal-Print – individuell, hochwertig & bequem.',
        p: 'Hoodies und Pullover bedrucken oder besticken – ideal für Firmen, Vereine oder Ihr persönliches Design. Ob Siebdruck, Digitaldruck oder Transferdruck: Wir sorgen für starke Farben, langlebige Qualität und bequemen Tragekomfort.',
        staffel: { h: 'Hoodie-Staffelpreise', p: 'Profitieren Sie von attraktiven Staffelpreisen für Hoodies – mehr bestellen, weniger zahlen! Je grösser Ihre Bestellung, desto günstiger der Preis pro Stück. Bequeme Qualität, stylischer Look und attraktive Mengenrabatte.' },
        imgs: [
          ['textil/hoodie-gruen-pfote', 'Grüner Kapuzenpullover mit Pfoten-Logo'],
          ['textil/hoodie-golden-dream', 'Zwei Personen in Hoodies mit «Golden Dream»-Rückendruck'],
          ['textil/hoodie-ruesstalchilli', 'Schwarzer Hoodie mit rotem Rüsstalchilli-Schriftzug'],
          ['textil/hoodie-pfoten-aermel', 'Grauer Hoodie mit pinken Pfoten auf dem Ärmel'],
          ['textil/hoodie-debbys', 'Pinke Hoodies mit Logo von Debbys Apéro Traum'],
        ],
      },
    ],
    steps: schritte('Ihren Textildruck', liefern('Ihre Textilien')),
    faq: [
      { q: 'Vor- und Nachteile des Flexdrucks / Digitaldrucks auf Folie', a: `<p>Der Druckprozess beinhaltet das Ausschneiden des Designs aus Flexfolie mit einem Schneideplotter. Anschliessend wird das Design mit einer Transferpresse unter Hitze und Druck auf das Textil übertragen.</p>
<h4>Vorteile</h4><ul><li class="pro">Ideal für kleinere Auflagen und personalisierte Designs</li><li class="pro">Grosse Farbauswahl – auch in Metallic- und Neonfarben erhältlich</li><li class="pro">Langlebig und waschbeständig: Die Farben bleiben auch nach vielen Waschgängen kräftig und verblassen kaum</li></ul>
<h4>Nachteile</h4><ul><li class="con">Typische «Folienhaptik»</li><li class="con">Bei grossen Rückenprints kann es zu Hitzestau kommen</li></ul>` },
      { q: 'Vor- und Nachteile des Siebdrucks', a: `<p>Der Siebdruck ist ein Druckverfahren, bei dem Farbe durch ein feinmaschiges Gewebe auf das zu bedruckende Material aufgebracht wird. Dabei wird das Gewebe an den Stellen, die nicht bedruckt werden sollen, mit einer Schablone abgedeckt. Die Farbe wird dann mit einem Rakel durch die offenen Maschen des Gewebes gedrückt.</p><p>Der Siebdruck ist bekannt für seine Langlebigkeit und die Fähigkeit, kräftige Farben und detaillierte Designs zu erzeugen.</p>
<h4>Vorteile</h4><ul><li class="pro">Ideale Druckmethode für grössere Stückzahlen ab 25 Stück, in hochwertiger Qualität</li></ul>
<h4>Nachteile</h4><ul><li class="con">Keine Farbverläufe möglich</li><li class="con">Je mehr Farben, desto kostspieliger</li></ul>` },
      { q: 'Vor- und Nachteile des DTF-Drucks', a: `<p>DTF steht für «Direct to Film» und ist ein modernes Druckverfahren, bei dem Designs direkt auf eine spezielle Folie gedruckt und anschliessend auf Textilien übertragen werden. Besonders beliebt ist diese Technik wegen ihrer lebendigen Farben und der hohen Detailgenauigkeit.</p>
<h4>Vorteile</h4><ul><li class="pro">Kostengünstige Alternative zum Siebdruck – bereits ab 5 Stück lohnenswert</li><li class="pro">Auch Farbverläufe und Fotos können problemlos gedruckt werden</li><li class="pro">Ideal für Arbeitskleidung mit preiswertem Druckbedarf</li><li class="pro">Keine typische «Folienhaptik» – angenehm zu tragen</li></ul>
<h4>Nachteile</h4><ul><li class="con">Weniger langlebig als Siebdruck oder Stickerei, insbesondere bei häufiger Wäsche</li></ul>` },
      { q: 'Vor- und Nachteile des Sublimationsdrucks', a: `<p>Der Sublimationsdruck ist ein Verfahren, bei dem spezielle Tinten durch Hitze in die Gasphase übergehen und direkt in das Gewebe von Polyesterstoffen eindringen. Die Farbe wird somit ins Material sublimiert – der Druck ist nicht spürbar auf der Oberfläche.</p>
<h4>Vorteile</h4><ul><li class="pro">Langlebig: Die Farben sind tief im Material eingebettet und dadurch besonders wasch- und abriebfest</li><li class="pro">Farbbrillanz: Sorgt für leuchtende, detailreiche Farben, die nicht verblassen</li><li class="pro">Weiches Finish: Die Textiloberfläche bleibt glatt und angenehm, da keine Farbe aufliegt</li></ul>
<h4>Nachteile</h4><ul><li class="con">Materialbeschränkung: Nur für weisses oder sehr helles Polyester bzw. polyesterbeschichtete Materialien geeignet</li><li class="con">Farbgenauigkeit: Farben können je nach Material variieren, was eine präzise Farbabstimmung erschwert</li></ul>` },
      { q: 'Vor- und Nachteile von Textilstickereien', a: `<p>Die Textilstickerei ist eine Veredelungstechnik, bei der farbige Fäden verwendet werden, um Logos, Muster oder Schriftzüge direkt in den Stoff einzunähen. Sie kommt häufig bei Kleidung, Accessoires und Heimtextilien zum Einsatz und steht für höchste Langlebigkeit und Qualität.</p>
<h4>Vorteile</h4><ul><li class="pro">Extrem langlebig: Widersteht häufigem Waschen und Abnutzung besser als viele Druckverfahren</li><li class="pro">Edle Optik: Verleiht Textilien ein hochwertiges und professionelles Erscheinungsbild</li><li class="pro">Vielseitig einsetzbar: Auch auf Fleece oder beschichteten Stoffen möglich, wo Druck nicht hält</li></ul>
<h4>Nachteile</h4><ul><li class="con">Kostenintensiver: Höherer Preis bei kleinen Stückzahlen oder grossen Designs</li><li class="con">Begrenzung bei feinen Details: Kleine Schriftgrössen oder filigrane Elemente sind schwer darstellbar</li><li class="con">Keine Farbverläufe: Nur Vollfarben möglich – keine weichen Übergänge wie beim Druck</li></ul>` },
      { q: 'Kann auch mitgebrachtes Textil bedruckt oder bestickt werden?', a: '<p>Grundsätzlich ja, allerdings sind nicht alle Textilien für den Druck bzw. Stick geeignet. Daher entfällt jede Garantie bei einem mitgebrachten Textil.</p>' },
    ],
  },

  beschriftung: {
    slug: 'beschriftungen', cat: 'beschriftung', nav: 'beschriftung',
    seoTitle: 'Beschriftungen für Auto & Schaufenster | Seetal-Print',
    seoDesc: 'Autobeschriftung, Schaufensterbeschriftung & mehr – mit langlebiger Folie und präzisem Druck. Für mobile Werbung mit starker Wirkung.',
    h1: 'Beschriftungen für Fahrzeuge & Schaufenster',
    lead: 'Von Autos bis Schaufenster zu Booten – wir beschriften alles!',
    hero: { img: 'beschriftung/auto-trias-canis', alt: 'Dunkler Bus mit Wolfskopf-Logo und Schriftzug Trias Canis' },
    intro: {
      h2: 'Über Fahrzeug- & Schaufensterbeschriftungen',
      h3: 'Ob dezente Fensterfolierung oder auffällige Autobeschriftung – wir setzen Ihre Werbung gekonnt in Szene.',
      p: 'Unsere Beschriftungen machen aus Ihrem Fahrzeug oder Schaufenster eine mobile Werbefläche. Ob Autobeschriftung, Schaufensterbeschriftung oder Boot-Beschriftung – wir bieten langlebige, wetterfeste Lösungen mit professioneller Gestaltung. Jede Beschriftung wird individuell auf Ihre Marke abgestimmt, damit Sie im Strassenbild oder in der Fussgängerzone auffallen.',
    },
    band: { img: 'beschriftung/flotte-motorraeder', alt: 'Reihe von Rennmotorrädern mit Startnummern-Beschriftung von ADM Spritzwerk' },
    methodsTitle: 'Unsere Folientypen',
    methodsSet: 'folien', methodsClass: 'methods--3',
    methods: [
      { art: 'monomer', h: 'Monomerfolie', p: 'Diese Folie eignet sich für kurzfristige Einsätze wie saisonale Aktionen oder temporäre Werbeflächen. Sie ist kostengünstig, leicht zu verarbeiten und für eine Haltbarkeit von 1–3 Jahren ausgelegt.', life: [1, 3, '1–3 Jahre'] },
      { art: 'polymer', h: 'Polymerfolie', p: 'Für mittel- bis langfristige Projekte wie Fahrzeugbeschriftungen oder Fensterdekorationen ist die Polymerfolie ideal. Sie bietet gute Witterungsbeständigkeit und hält in der Regel 5–7 Jahre.', life: [5, 7, '5–7 Jahre'] },
      { art: 'cast', h: 'Cast-Folie', p: 'Diese gegossene Folie ist besonders flexibel und für langjährige Anwendungen gemacht. Ideal für Fahrzeugvollverklebungen oder permanente Aussenbeschriftungen mit einer Haltbarkeit von bis zu 10 Jahren.', life: [0, 10, 'bis 10 Jahre'] },
    ],
    productsTitle: 'Unsere Beschriftungslösungen',
    productsSub: 'Individuelle Beschriftungen für alle Flächen.',
    products: [
      {
        id: 'autobeschriftung', h: 'Auto & Fahrzeug beschriften',
        sub: 'Autobeschriftung für Firmen & Privat – individuell, wetterfest & rückstandsfrei.',
        p: 'Autobeschriftung mit Hochleistungsfolien – ideal für Firmenfahrzeuge, Events oder Promotions. Witterungsbeständig, individuell gestaltbar & rückstandsfrei entfernbar.',
        staffel: { h: 'Autobeschriftung-Staffelpreise', p: 'Profitieren Sie von attraktiven Staffelpreisen für Autobeschriftungen – mehr Fahrzeuge, weniger Kosten! Lassen Sie mehrere Fahrzeuge gleichzeitig beschriften und sichern Sie sich grossartige Rabatte. Je mehr Beschriftungen, desto günstiger der Preis pro Auto.' },
        imgs: [
          ['beschriftung/auto-kundenschreiner', 'Schwarzer Bus mit grossem rundem Logo des Kundenschreiners Breitenstein'],
          ['beschriftung/auto-natuerlichherz', 'Weisses Auto mit Pferdekopf-Herz-Motiv von natürlichHERZ'],
          ['beschriftung/auto-schmetterlinge', 'Dunkles Auto mit türkisen Schmetterlingen'],
          ['beschriftung/auto-gabriela', 'Autotür mit Logo von Gabriela\'s Schneiderei'],
          ['beschriftung/auto-bus-hunde', 'Schwarzer Bus mit pinken Pfoten und Hunde-Illustrationen'],
          ['beschriftung/auto-vier-korken', 'Weisses Auto mit Logo der Weinboutique Vier Korken'],
        ],
      },
      {
        id: 'boote', h: 'Boote & Schiffe beschriften',
        sub: 'Boote, Schiffe & Schlauchboote beschriften – individuell, wetterfest & hochwertig.',
        p: 'Bootsbeschriftung mit Namen, Logo oder individuellem Design – ideal für Motorboote, Segelboote, Schlauchboote oder Kajaks. Ob Bootskennzeichen, Schriftzug oder kreative 3D-Beschriftung: Unsere wetterfesten Folien sorgen für einen einzigartigen Look auf jedem Gewässer.',
        staffel: { h: 'Bootsbeschriftung-Staffelpreise', p: 'Profitieren Sie von attraktiven Staffelpreisen für Bootsbeschriftungen – mehr Boote, weniger Preis! Ideal für Bootsvermieter, Segelschulen oder Flottenbetreiber, die mehrere Wasserfahrzeuge beschriften lassen möchten.' },
        imgs: [
          ['beschriftung/boot-belisama', 'Bootsname Belisama mit Wellenlinie auf Aluminium'],
          ['beschriftung/boot-montage', 'Jasmin Fischbacher montiert eine Beschriftung am Einsatzboot'],
          ['beschriftung/boot-blue-fish', 'Fischerboot mit geschwungenem Schriftzug Blue Fish'],
          ['beschriftung/boot-blue-fish-trailer', 'Aluminiumboot Blue Fish auf dem Anhänger'],
        ],
      },
      {
        id: 'flotten', h: 'Flotten & Fahrzeuge beschriften',
        sub: 'Firmenfahrzeuge, Transporter & Flotten beschriften – einheitlich, auffällig & professionell.',
        p: 'Flottenbeschriftung macht Ihre Marke sichtbar – auf jedem Firmenfahrzeug, Transporter oder PW. Wir gestalten und montieren individuelle Fahrzeugbeschriftungen direkt bei Ihnen vor Ort. Ideal für kleine und grosse Flotten, die Wert auf einheitliches Auftreten legen.',
        staffel: { h: 'Flottenbeschriftung-Staffelpreise', p: 'Profitieren Sie von attraktiven Staffelpreisen für Flottenbeschriftungen – mehr Fahrzeuge, weniger Preis! Je grösser Ihre Flotte, desto günstiger der Preis pro Fahrzeug. Ideal für Unternehmen mit mehreren Firmenwagen oder Transportern.' },
        imgs: [
          ['beschriftung/flotte-region-seetal', 'Lieferwagen mit grosser Erdbeere und Schriftzug region seetal'],
          ['beschriftung/flotte-gartenprofi', 'Anhänger mit Schriftzug Ihr Gartenprofi und furtergartenbau.ch'],
          ['beschriftung/flotte-weibel', 'Transporter der Weibel Schreinerei AG mit Logo auf der Haube'],
          ['beschriftung/flotte-brunner', 'Lastwagen von Brunner Transport mit Schwyzerörgeli-Motiv'],
          ['beschriftung/flotte-region-seetal-heck', 'Heckscheibe mit Erdbeere und Logo region seetal'],
          ['beschriftung/flotte-abfalltaucher-anhaenger', 'Anhänger der Abfalltaucher Schweiz mit Sponsorenlogos'],
        ],
      },
      {
        id: 'schaufenster', h: 'Schaufenster beschriften',
        sub: 'Schaufenster-Aufkleber & Fensterbeschriftung – aufmerksamkeitsstark, individuell & verkaufsfördernd.',
        p: 'Schaufensterbeschriftung mit Aufklebern oder Folien – ideal für Werbung, Aktionen oder Firmenauftritt. Sichtbar, kreativ & verkaufsstark. Auch Milchglas- und Sichtschutzfolien für Türen, Duschen oder Praxisräume setzen wir um.',
        staffel: { h: 'Schaufenster-Staffelpreise', p: 'Profitieren Sie von attraktiven Staffelpreisen für Schaufensterbeschriftungen – mehr Filialen, weniger Kosten! Lassen Sie mehrere Schaufenster gleichzeitig beschriften und sichern Sie sich attraktive Rabatte. Ideal für Unternehmen mit mehreren Filialen oder wechselnden Promotions.' },
        imgs: [
          ['beschriftung/fenster-zauberfaden', 'Beleuchtetes Schaufenster des Nähgeschäfts Zauberfaden'],
          ['beschriftung/fenster-montage', 'Montage einer grossen Fotofolie am Schaufenster von Body & Soul'],
          ['beschriftung/fenster-vier-korken', 'Schaufenster der Weinboutique Vier Korken mit goldenem Logo'],
          ['beschriftung/fenster-skorpion', 'Milchglasfolie mit schwarzem Skorpion an einer Duschtür'],
          ['beschriftung/fenster-gin', 'Milchglasfolie mit Gin-Flaschen-Motiv am Fenster'],
          ['beschriftung/fenster-body-soul', 'Studiofront von Body & Soul mit Fotofolien in den Fenstern'],
        ],
      },
    ],
    steps: schritte('Ihre Beschriftung', montieren),
    faq: [
      { q: 'Wie lange hält eine Autobeschriftung?', a: '<p>Eine gut gepflegte Autobeschriftung kann je nach Folie, Witterungsbedingungen und Pflege 3 bis 10 Jahre halten.</p>' },
      { q: 'Wie lange dauert die Anbringung einer Autobeschriftung?', a: '<p>Die Dauer hängt von der Komplexität des Designs und der Grösse des Fahrzeugs ab. In der Regel dauert es zwischen 1 und 3 Stunden.</p>' },
      { q: 'Kann die Beschriftung den Lack meines Autos beschädigen?', a: '<p>Nein, bei fachgerechter Anbringung und Entfernung sollte die Beschriftung den Lack nicht beschädigen. Wir verwenden hochwertige Materialien, die schonend für den Lack sind.</p>' },
      { q: 'Sind die Schaufensterbeschriftungen wetterfest?', a: '<p>Ja, unsere Schaufensterbeschriftungen sind wetterfest und UV-beständig, um eine lange Haltbarkeit zu gewährleisten.</p>' },
      { q: 'Kann ich die Beschriftung selbst anbringen?', a: '<p>Ja, wir liefern eine Anleitung mit, aber wir empfehlen eine professionelle Anbringung für das beste Ergebnis. Zudem entfällt die Garantie bei Selbstmontage.</p>' },
      { q: 'Kann die Beschriftung rückstandslos entfernt werden?', a: '<p>Ja, unsere Beschriftungen können in der Regel ohne Rückstände entfernt werden. Bei Bedarf bieten wir auch einen Entfernungsservice an.</p>' },
      { q: 'Sind die Bootsbeschriftungen wasserfest?', a: '<p>Ja, unsere Bootsbeschriftungen sind speziell für den Einsatz auf Wasserfahrzeugen entwickelt und sind wasser- sowie UV-beständig.</p>' },
      { q: 'Wie pflege ich meine Beschriftung?', a: '<p>Verwenden Sie milde Seifenlösungen anstelle aggressiver Reinigungsmittel, um die Beschriftung zu schonen. Eine regelmässige Reinigung trägt dazu bei, die Lebensdauer der Beschriftung zu verlängern. Vermeiden Sie es, den Hochdruckreiniger direkt auf die Beschriftung zu richten.</p>' },
      { q: 'Bieten Sie Rabatte für Flottenbeschriftungen an?', a: '<p>Ja, wir bieten spezielle Konditionen und Rabatte für Flottenbeschriftungen an. Bitte kontaktieren Sie uns für ein individuelles Angebot.</p>' },
      { q: 'Wie lange dauert die Beschriftung einer ganzen Flotte?', a: '<p>Die Dauer hängt von der Grösse der Flotte und dem Design ab. Wir erstellen gerne einen Zeitplan, der auf Ihre Bedürfnisse abgestimmt ist.</p>' },
    ],
  },

  banner: {
    slug: 'banner-blachen-drucken', cat: 'banner', nav: 'banner',
    seoTitle: 'Banner & Blachen drucken lassen | Seetal-Print',
    seoDesc: 'Banner, Blachen & Werbeblachen – wetterfest, reissfest und schwer entflammbar. Für Bauzäune, Events, Vereine und Aussenwerbung aus dem Luzerner Seetal.',
    h1: 'Banner, Blachen & Werbeblachen',
    lead: 'Von Bauzäunen bis Events zu Gerüsten – wir bedrucken alle Banner!',
    hero: { video: 'drucker-banner', img: 'banner/druck-bubblewaffle', alt: 'Der Grossformatdrucker druckt ein farbiges Banner für Bubblewaffle & Pancakes' },
    intro: {
      h2: 'Über Banner & Blachen',
      h3: 'Ob Mesh-Banner oder Vinyl – wir gestalten Banner genau nach Ihren Vorstellungen.',
      p: 'Ob auffällige Werbeblachen für die Baustelle oder elegante Banner mit Druck für Ihr Event – bei uns erhalten Sie Bannerlösungen, die wirken. Wetterfest, reissfest und schwer entflammbar (nach DIN 4102-B1), ideal für Bauzäune, Fassaden oder Innenräume. Auf Wunsch gestalten wir Ihr Banner professionell und individuell – mit brillanten Farben und hochwertigem Material.',
    },
    band: { img: 'banner/bubblewaffle', alt: 'Farbenfrohes Werbebanner für Bubblewaffle & Pancakes' },
    methodsTitle: 'Unsere Bannerauswahl',
    methodsSet: 'banner', methodsClass: 'methods--3',
    methods: [
      { art: 'vinyl', h: 'Vinylbanner', p: 'Diese wetterfesten und langlebigen Banner eignen sich für den Einsatz im Innen- und Aussenbereich. Ob Werbung, Veranstaltungen oder Ankündigungen – Vinylbanner sind vielseitig einsetzbar und wirken immer professionell.' },
      { art: 'mesh', h: 'Mesh-Banner', p: 'Hergestellt aus einem netzartigen Material, sind Mesh-Banner winddurchlässig und besonders geeignet für den Einsatz im Freien – z. B. an Bauzäunen, Fassaden oder Gerüsten bei starkem Wind.' },
      { art: 'blockout', h: 'Blockout-Banner', p: 'Dank integrierter Sperrschicht sind Blockout-Banner lichtundurchlässig und können beidseitig bedruckt werden. Ideal für Werbeflächen mit zwei Sichtseiten – z. B. bei Events, Messen oder Durchgängen.' },
    ],
    productsTitle: 'Unsere Banner & Einsatzzwecke',
    productsSub: 'Bannerlösungen für alle Anliegen.',
    products: [
      {
        id: 'vereinsbanner', h: 'Vereinsbanner bedrucken',
        sub: 'Vereinsbanner für Werbung, Events & Sport – individuell, wetterfest & professionell.',
        p: 'Vereinsbanner gestalten für Sportveranstaltungen, Feste oder Jubiläen – mit Vereinslogo, Farben oder Slogan. Für drinnen & draussen.',
        staffel: { h: 'Vereinsbanner-Staffelpreise', p: 'Profitieren Sie von attraktiven Staffelpreisen für Vereinsbanner – mehr bestellen, weniger zahlen! Ob für Vereinsanlässe, Sportevents oder Jubiläen: Unsere flexiblen Mengenrabatte passen sich Ihren Bedürfnissen an – ganz gleich, ob Sie zehn oder hundert Stück benötigen.' },
        imgs: [
          ['banner/bogenschuetzen', 'Banner mit rundem Logo der Bogenschützen Uttigen'],
          ['banner/schwingfest', 'Banner für das Frauen- und Meitli-Schwingfest Uezwil'],
          ['banner/hundemilitary', 'Wegweiser-Banner Hundemilitary mit Pfeil'],
        ],
      },
      {
        id: 'werbebanner', h: 'Werbebanner bedrucken',
        sub: 'Werbebanner & Werbeblachen für starke Aussenwerbung – individuell, langlebig & sichtbar.',
        p: 'Werbebanner und Werbeblachen drucken – ideal für Events, Messen oder Aussenwerbung. Robust, wetterfest und in vielen Formaten.',
        staffel: { h: 'Werbebanner-Staffelpreise', p: 'Profitieren Sie von attraktiven Staffelpreisen für Werbebanner – mehr bestellen, weniger zahlen! Ob für Events, Promotions oder Aussenwerbung: Unsere flexiblen Mengenrabatte passen sich Ihren Bedürfnissen an.' },
        imgs: [
          ['banner/bubblewaffle', 'Farbenfrohes Werbebanner für Bubblewaffle & Pancakes'],
          ['banner/vier-korken', 'Dunkles Banner mit goldenem Logo der Weinboutique Vier Korken'],
          ['banner/paragames', 'Banner von paragames4dogs mit Hallenadresse in Menziken'],
          ['banner/abfalltaucher', 'Banner der Abfalltaucher Schweiz mit QR-Code'],
        ],
      },
      {
        id: 'baustellenbanner', h: 'Baustellenbanner bedrucken',
        sub: 'Bauzaunbanner & Baustellenbanner für Werbung & Sichtschutz – robust, wetterfest & individuell.',
        p: 'Baustellenbanner und Bauzaunbanner drucken – für Werbung, Sichtschutz oder Sicherheitsinfos direkt auf der Baustelle. Langlebig, wetterfest und einfach zu montieren.',
        staffel: { h: 'Baustellenbanner-Staffelpreise', p: 'Profitieren Sie von attraktiven Staffelpreisen für Baustellenbanner – mehr bestellen, weniger zahlen! Ob für Bauprojekte, Immobilienfirmen oder Grossbaustellen: So erhalten Sie wetterfeste Baustellenbanner zu besten Konditionen.' },
        imgs: [
          ['banner/ak-holzwerkstatt', 'Banner in Holzoptik für die AK Holzwerkstatt GmbH'],
          ['banner/mesh-detail', 'Nahaufnahme eines Mesh-Banners mit grosser Schrift'],
        ],
      },
    ],
    steps: schritte('Ihr Banner', liefern('Ihre Banner')),
    faq: [
      { q: 'In welchen Grössen sind die Blachen erhältlich?', a: '<p>Blachen sind in verschiedenen Grössen erhältlich, von kleinen Formaten (z. B. 50 × 100 cm) bis hin zu grossen Formaten (z. B. 3 × 10 m oder grösser). Wir bieten massgeschneiderte Lösungen an, um Ihren spezifischen Anforderungen gerecht zu werden.</p>' },
      { q: 'Wie lange halten Blachen im Freien?', a: '<p>Die Haltbarkeit hängt von verschiedenen Faktoren ab, einschliesslich Material, Witterungsbedingungen und Pflege. Hochwertige Vinylbanner können bei richtiger Pflege mehrere Jahre halten.</p>' },
      { q: 'Kann ich mein eigenes Design für Blachen verwenden?', a: '<p>Ja, Sie können Ihr eigenes Design einreichen! Stellen Sie sicher, dass die Datei in einem geeigneten Format (z. B. PDF, JPEG, PNG) vorliegt und die empfohlene Auflösung für den Druck hat.</p>' },
      { q: 'Wie werden Blachen befestigt?', a: '<p>Sofern nicht anders gewünscht oder besprochen, sind unsere Blachen mit einem Saum und Ösen ausgestattet. Diese können ganz einfach mit einem Gummiband-Haken, den Sie bei uns erhalten, oder mit Kabelbindern befestigt werden.</p>' },
      { q: 'Sind die Druckfarben wetterfest?', a: '<p>Unsere Druckfarben sind wetterfest und bieten einen hervorragenden Schutz gegen verschiedene Witterungsbedingungen. Allerdings möchten wir darauf hinweisen, dass bei starker und kontinuierlicher Sonneneinstrahlung die Farben im Laufe der Zeit verblassen können. Um die Lebensdauer und Farbintensität Ihrer Banner zu maximieren, empfehlen wir, sie an Orten anzubringen, wo sie nicht dauerhaft direkter Sonneneinstrahlung ausgesetzt sind.</p>' },
      { q: 'Wie kann ich meine Blachen reinigen?', a: '<p>Die Reinigung ist einfach! Verwenden Sie ein mildes Reinigungsmittel und warmes Wasser. Vermeiden Sie aggressive Chemikalien oder Scheuermittel, um das Material nicht zu beschädigen.</p>' },
      { q: 'Gibt es eine Mindestbestellmenge?', a: '<p>In der Regel gibt es bei unseren Blachen keine Mindestbestellmenge, sodass Sie ganz nach Ihren Bedürfnissen auch Einzelstücke bestellen können. Bei Bestellungen von mehreren Blachen derselben Grösse und des gleichen Designs profitieren Sie jedoch von attraktiven Mengenrabatten.</p>' },
    ],
  },

  aufkleber: {
    slug: 'aufkleber-drucken', cat: 'aufkleber', nav: 'aufkleber',
    seoTitle: 'Aufkleber drucken & gestalten lassen | Seetal-Print',
    seoDesc: 'Aufkleber, Etiketten & Auto-Sticker gestalten oder drucken lassen. Für Flaschen, Fahrzeuge & Werbung. Individuell, langlebig & wetterfest.',
    h1: 'Individuelle Aufkleber & Etiketten',
    lead: 'Von Autos bis Flaschen zu Verpackungen – wir drucken Ihre Aufkleber!',
    hero: { img: 'aufkleber/plotter-bogen', alt: 'Der Drucker produziert einen Bogen mit runden Aufklebern' },
    intro: {
      h2: 'Über unsere Aufkleber',
      h3: 'Ob Flaschenetiketten, Logo oder Autoaufkleber – wir gestalten, drucken & veredeln.',
      p: 'Unsere Aufkleber eignen sich für jede Anwendung: Adressetiketten, Etiketten für Flaschen, Sticker fürs Auto oder personalisierte Designs für Ihr Unternehmen. Ob Etiketten drucken, Sticker selber gestalten oder Aufkleber für das Auto – wir bieten wetterfeste, langlebige Lösungen mit brillanten Farben. Auf Wunsch veredeln wir Ihre Aufkleber mit Schutzlaminat gegen UV-Strahlung und Kratzer.',
    },
    band: { img: 'aufkleber/folienfarben', alt: 'Folienrollen in allen Regenbogenfarben nebeneinander' },
    methodsTitle: 'Unsere Aufkleber-Materialien',
    methodsSet: 'kleber', methodsClass: 'methods--3',
    methods: [
      { art: 'polymer', h: 'Kurzfristige & Polymer-Aufkleber', p: 'Für einfache Anwendungen bieten wir kurzfristige Aufkleber – kostengünstig, leicht entfernbar und ideal für temporäre Einsätze. Polymer-Aufkleber sind hingegen langlebig, wetterfest und bestens geeignet für dauerhafte Anwendungen im Aussenbereich.' },
      { art: 'hightack', h: 'Hightack-Aufkleber', p: 'Diese extra stark haftenden Aufkleber sind die perfekte Wahl für raue, unebene oder schwer beklebbare Untergründe. Ideal für Industrieeinsätze, Maschinen oder Untergründe mit Struktur.' },
      { art: 'doming', h: 'Doming-Aufkleber mit 3D-Effekt', p: 'Unsere Doming-Aufkleber werden mit Epoxidharz überzogen und wirken dadurch besonders edel. Der 3D-Effekt macht sie zu einem echten Blickfang – ideal für kleine Etiketten bis ca. 3 cm und hochwertige Produktkennzeichnung.' },
    ],
    productsTitle: 'Einsatzbereiche von Aufklebern',
    productsSub: 'Aufkleberlösungen für jede Branche & Idee.',
    products: [
      {
        id: 'etiketten', h: 'Etiketten drucken lassen',
        sub: 'Etiketten individuell gestalten – für Flaschen, Logos, Produkte & mehr.',
        p: 'Etiketten drucken auf A4-/A3-Bögen oder einzeln geschnitten ab 5 cm – ideal für Flaschen, Verpackungen oder Adressen. Ob rechteckig, rund oder oval: Bei Seetal-Print gestalten Sie Ihre Etiketten individuell und professionell.',
        staffel: { h: 'Etiketten-Staffelpreise', p: 'Je höher die Stückzahl, desto günstiger der Preis – dank cleverer Staffelpreise. Bei Etiketten gilt eine Mindestbestellung von 40 Stück.' },
        imgs: [
          ['aufkleber/etikett-doming-jcut', 'Glänzende Doming-Etiketten in Regenbogenfarben'],
          ['aufkleber/etikett-grillwoerzi', 'Runde Etiketten mit Chilischote für GrillWörzi'],
          ['aufkleber/etikett-doming-arachno', 'Doming-Etiketten für Arachno-Room'],
          ['aufkleber/etikett-ani-active', 'Etiketten mit grünem Ani-Active-Logo'],
          ['aufkleber/etikett-chilli', 'Bögen mit runden roten Chili-Etiketten'],
          ['aufkleber/etikett-notter', 'Produktetiketten für Notter Service'],
        ],
      },
      {
        id: 'autoaufkleber', h: 'Autoaufkleber gestalten & drucken lassen',
        sub: 'Individuelle Autoaufkleber für jedes Fahrzeug – langlebig, wetterfest & stark im Design.',
        p: 'Ob Logo, Schriftzug oder kreatives Design – mit unseren hochwertigen Autoaufklebern wird jedes Fahrzeug zur mobilen Werbefläche. Für Schriften & einfache Motive nutzen wir langlebige Vinylfolie. Komplexe Designs oder Farbverläufe drucken wir digital und schützen sie mit Laminat. Witterungsbeständig, UV-geschützt und einfach zu entfernen.',
        staffel: { h: 'Autoaufkleber-Staffelpreise', p: 'Bei Autoaufklebern entstehen Fixkosten für Einrichtung und Zuschnitt. Dank Staffelpreisen sinkt der Stückpreis bei grösserer Bestellmenge deutlich – ideal für Flotten, Vereine oder Sammelbestellungen.' },
        imgs: [
          ['aufkleber/harley-stern', 'Roter Stern-Aufkleber an der Verkleidung eines Motorrads'],
          ['aufkleber/tinitus', 'Orange Folienschrift Tinitus Villmergen auf einem Sousaphon'],
          ['aufkleber/erdbeere', 'Erdbeer-Aufkleber von Region Seetal auf Metall'],
          ['aufkleber/anker', 'Anker-Aufkleber «Ahoi» an einem Pflanzkübel'],
          ['aufkleber/totenkopf', 'Goldener Totenkopf-Aufkleber aus Vinylfolie'],
          ['aufkleber/golden-dream', 'Bogen mit «Golden Dream»-Aufklebern im Plotter'],
        ],
      },
      {
        id: 'logoaufkleber', h: 'Logoaufkleber drucken lassen',
        sub: 'Individuelle Aufkleber mit Logo – professionell, wetterfest & vielseitig einsetzbar.',
        p: 'Logoaufkleber drucken – perfekt für Firmen, Produkte, Verpackungen oder Fahrzeuge. Für Logos ohne Farbverlauf verwenden wir eingefärbte Vinylfolie: wetterfest, UV-beständig und langlebig. Bei Logos mit Farbverlauf oder komplexem Design setzen wir auf hochwertigen Digitaldruck mit Schutzlaminat.',
        staffel: { h: 'Logoaufkleber-Staffelpreise', p: 'Dank unserer Staffelpreise wird der Stückpreis mit zunehmender Auflage günstiger – ideal für Firmen, die Logoaufkleber in grösserer Menge benötigen.' },
        imgs: [
          ['aufkleber/logo-all4dogs', 'Logoaufkleber von All4Dogs an einer Scheibe'],
          ['aufkleber/logo-region-seetal', 'Logoaufkleber von Region Seetal in verschiedenen Grössen'],
          ['aufkleber/logo-seeberger', 'Logoaufkleber von J. Seeberger Tiefbau'],
          ['aufkleber/logo-leonberger', 'Heckscheiben-Aufkleber Leonberger von Feldschloss'],
          ['aufkleber/logo-abfalltaucher', 'Logoaufkleber der Abfalltaucher Schweiz auf der Heckscheibe'],
        ],
      },
    ],
    steps: schritte('Ihre Aufkleber', liefern('Ihre Aufkleber')),
    faq: [
      { q: 'Was ist der Unterschied zwischen Aufklebern und Etiketten?', a: '<p>Aufkleber und Etiketten sind sich sehr ähnlich, aber es gibt einige Unterschiede. Aufkleber sind in der Regel dekorativ und werden oft für persönliche oder kreative Zwecke verwendet, wie zum Beispiel zum Verzieren von Laptops oder Notizbüchern. Etiketten hingegen sind funktionaler und werden häufig zur Kennzeichnung von Produkten oder zur Bereitstellung von Informationen verwendet, wie zum Beispiel Inhaltsstoffe oder Gebrauchsanweisungen.</p>' },
      { q: 'Welche Materialien werden für Aufkleber und Etiketten verwendet?', a: '<p>Aufkleber und Etiketten können aus verschiedenen Materialien hergestellt werden, darunter Papier und Vinyl. Papieretiketten sind kostengünstig und ideal für den Innenbereich. Vinyl ist langlebiger und wasserfest, was es ideal für den Aussenbereich macht.</p>' },
      { q: 'Sind die Aufkleber und Etiketten wasserfest?', a: '<p>Viele unserer Aufkleber und Etiketten sind wasserfest, insbesondere diejenigen aus Vinyl. Dieses Material ist ideal für Anwendungen, bei denen Feuchtigkeit ein Faktor ist, wie zum Beispiel auf Wasserflaschen oder im Freien.</p>' },
      { q: 'Kann ich Aufkleber und Etiketten nach meinen Wünschen bestellen?', a: '<p>Ja, wir bieten die Möglichkeit, individuelle Aufkleber und Etiketten zu bestellen. Kontaktieren Sie uns für weitere Informationen zu den verfügbaren Optionen und Preisen.</p>' },
      { q: 'Kann ich Aufkleber und Etiketten in verschiedenen Formen und Grössen bestellen?', a: '<p>Absolut! Wir bieten eine Vielzahl von Formen und Grössen an, um Ihren spezifischen Anforderungen gerecht zu werden. Ob rund, quadratisch, rechteckig oder eine individuelle Form – wir können fast alles realisieren.</p>' },
      { q: 'Was bedeutet High-Tack bei Aufklebern oder Etiketten?', a: `<p>High-Tack-Aufkleber oder -Etiketten sind speziell entwickelte Klebeprodukte, die eine besonders starke Haftkraft besitzen. Sie werden häufig in Situationen eingesetzt, in denen normale Aufkleber möglicherweise nicht ausreichen würden. Typische Verwendungen:</p>
<ol><li>Raue Oberflächen: High-Tack-Aufkleber haften gut auf unebenen oder strukturierten Oberflächen, wie zum Beispiel Karton, Holz oder Beton.</li><li>Industrielle Anwendungen: In der Industrie werden sie oft verwendet, um sicherzustellen, dass Etiketten auf Maschinen oder Geräten auch unter schwierigen Bedingungen haften bleiben.</li><li>Aussenanwendungen: Aufgrund ihrer starken Haftkraft sind sie ideal für den Einsatz im Freien, wo sie Wind, Regen und anderen Witterungseinflüssen standhalten müssen.</li><li>Sicherheits- und Warnhinweise: Sie werden häufig für Sicherheits- und Warnetiketten verwendet, die dauerhaft sichtbar bleiben müssen.</li><li>Langfristige Kennzeichnung: Wenn eine dauerhafte Kennzeichnung erforderlich ist, sind High-Tack-Etiketten eine gute Wahl, da sie nicht leicht ablösbar sind.</li></ol>` },
      { q: 'Gibt es eine Mindestbestellmenge für Etiketten?', a: '<p>Ja, bei den Etiketten gibt es eine Mindestbestellung von 40 Stück.</p>' },
    ],
  },
};

export const werteListe = [
  { icon: 'qualitaet', h: 'Qualität', p: 'Höchste Standards bei Materialien, Verarbeitung und Endprodukt.' },
  { icon: 'ehrlichkeit', h: 'Ehrlichkeit', p: 'Transparente Beratung statt Verkauf um jeden Preis.' },
  { icon: 'zuverlaessigkeit', h: 'Zuverlässigkeit', p: 'Wir halten unsere Versprechen und setzen alles daran, Termine einzuhalten.' },
  { icon: 'weiterbildung', h: 'Weiterbildung', p: 'Regelmässige Schulung für Top-Ergebnisse und Dienstleistungen.' },
  { icon: 'kunden', h: 'Kundenzentrierung', p: 'Bedürfnisse erkennen, Lösungen schaffen, fair beraten.' },
];
