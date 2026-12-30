/* Inhalte W. Rokitzky AG. Fakten aus rokitzky.ch und den Unterlagen von Rokitzky, keine erfundenen Angaben. */
window.SITE = {
  /* Adresse für canonical, og:url, og:image, JSON-LD und sitemap.xml. Beim Livegang auf https://www.rokitzky.ch setzen
     und danach scripts/prerender.mjs laufen lassen (README). */
  siteUrl: 'https://rokitzky-website.vercel.app',

  company: {
    name: 'W. Rokitzky AG',
    phone: '044 312 34 41', phoneHref: '+41443123441',
    pikett: '076 434 17 17', pikettHref: '+41764341717',
    mail: 'info@rokitzky.ch', serviceMail: 'service@rokitzky.ch',
    /* Markenversprechen nach Michele Fiorito (22.12.2026): immer PERSÖNLICH / VERBINDLICH, in Grossbuchstaben und mit Schrägstrich. */
    claim: 'PERSÖNLICH / VERBINDLICH',
    /* Zahlen aus der Besprechung vom 14.12.2026: über 100 Mitarbeitende, über 20 Lernende in sieben Berufen.
       Verwendet auf Startseite, Unternehmen, Mitarbeitende und Karriere. */
    staff: 'über 100',
    lernende: { satz: 'Aktuell bilden wir über 20 Lernende in sieben Berufen aus.', titel: 'Über 20 Lernende in sieben Berufen' }
  },

  /* Adressen Hinwil und Zürich bestätigt in der Besprechung vom 14.12.2026, Telefon über den Hauptsitz. */
  locations: [
    { id: 'wallisellen', name: 'Wallisellen', role: 'Hauptsitz', street: 'Kriesbachstrasse 3b', city: '8304 Wallisellen', phone: '044 312 34 41', href: '+41443123441', img: 'buero-wallisellen-saal', imgPos: '50% 55%' },
    { id: 'winterthur', name: 'Winterthur', role: 'Standort', street: 'Riedhofstrasse 67', city: '8408 Winterthur', phone: '052 551 88 99', href: '+41525518899', img: 'buero-winterthur-sitzung', imgPos: '50% 55%' },
    { id: 'hinwil', name: 'Hinwil', role: 'Standort', street: 'Wässeristrasse 25', city: '8340 Hinwil', phone: '044 312 34 41', href: '+41443123441' },
    { id: 'zuerich', name: 'Zürich', role: 'Standort', street: 'Winterthurerstrasse 284', city: '8057 Zürich', phone: '044 312 34 41', href: '+41443123441', img: 'standort-zuerich', imgPos: '50% 50%', imgAlt: 'Eingang der W. Rokitzky AG in Zürich' }
  ],

  /* Die fünf Bereiche. Aufbau je Seite: Slogan (band), Intro (lead), Schwerpunkte mit dem eigenen Gewerk zuerst und
     Service und Wartung zuletzt (related), passendes Bild, Kontakt. */
  // cardImg und cardPos: Bereichsbild auf der Startseite und der Seite Leistungen (img ist das Titelbild der Bereichsseite).
  // Felder je Bereich und Schwerpunkt: lead = Einleitung auf der Seite; desc = Beschreibung für Google und Vorschauen
  // (120 bis 155 Zeichen); seo = Thema im Seitentitel, falls es vom Titel abweicht (Titel höchstens 60 Zeichen).
  areas: [
    {
      slug: 'heizung-kaelte', zu: 'zu Heizung und Kälte', no: '01', band: 'Warm im Winter, kühl im Sommer.', title: 'Heizung und Kälte', img: 'rueckkuehler-montage', pos: '50% 25%', mpos: '50% 50%', cardImg: 'rueckkuehler-montage-nah', cardPos: '60% 50%', bandImg: 'heizverteilung-stellantriebe', bandMpos: '50% 50%', cta: ['manometer-helm-t', '50% 50%', 'manometer-helm', '50% 55%'],
      short: 'Neue Anlagen planen und bauen, bestehende modernisieren, ersetzen und instand halten.',
      lead: 'Ob Neubau, Modernisierung oder Ersatz: Wir planen und bauen Heizungsanlagen und Kälteanlagen, modernisieren bestehende Anlagen, ersetzen sie, wenn es nötig ist, und halten sie instand. Wir konzipieren Heizsysteme und stehen Kunden und Projektpartnern als Experten und Berater zur Seite.',
      desc: 'Heizung und Kälte im Kanton Zürich: Wir bauen neue Heizungsanlagen und Kälteanlagen, modernisieren und ersetzen bestehende und halten sie instand.',
      items: ['Wir planen und bauen neue Heizungsanlagen und Kälteanlagen', 'Wir modernisieren, sanieren und ersetzen bestehende Anlagen', 'Wir halten Heizungsanlagen und Kälteanlagen instand', 'Wir reparieren Anlagen für Heizung und Kälte, auch die, die nicht von uns installiert wurden', 'Wir konzipieren Heizsysteme und stehen Kunden und Projektpartnern als Experten und Berater zur Seite'],
      related: ['heizungsanlagen', 'kaelteanlagen', 'retrofit', 'sanierungen', 'waermepumpen-service', 'service-wartung']
    },
    {
      slug: 'lueftung-klima', zu: 'zu Lüftung und Klima', no: '02', band: 'Seit 1970 für ein gutes Gebäudeklima.', title: 'Lüftung und Klima', img: 'lueftungszentrale-team', pos: '50% 30%', mpos: '50% 50%', cardImg: 'lueftungsgeraet-erklaeren', cardPos: '50% 40%', bandImg: 'luftauslass-decke', bandMpos: '50% 50%', cta: ['aussengeraet-montage-logo-t', '50% 30%', 'aussengeraet-montage-logo', '50% 50%'],
      short: 'Neue Anlagen, Retrofit und Umbau bestehender Anlagen für ein gutes Raumklima.',
      lead: 'Wir konzipieren und bauen neue Lüftungsanlagen und Klimaanlagen. Genauso kümmern wir uns um bestehende Anlagen: Wir bauen sie um, modernisieren sie mit einem Retrofit, optimieren sie und betreuen sie langfristig. Zudem verbessern wir das Raumklima in bestehenden Gebäuden, beraten und erstellen Expertisen.',
      desc: 'Lüftung und Klima im Kanton Zürich: neue Lüftungsanlagen und Klimaanlagen, Retrofit und Umbau bestehender Anlagen, Wärmerückgewinnung und Wartung.',
      items: ['Wir konzipieren und bauen neue Lüftungsanlagen und Klimaanlagen', 'Wir sanieren bestehende Anlagen, bauen sie um und modernisieren sie mit einem Retrofit', 'Wir optimieren bestehende Anlagen und betreuen sie langfristig', 'Wir warten Lüftungsanlagen und Klimaanlagen, auch Anlagen anderer Installateure', 'Wir planen Wärmerückgewinnung, Befeuchtung und Entfeuchtung', 'Wir überprüfen und verbessern das Raumklima', 'Wir beraten und erstellen Expertisen'],
      related: ['lueftungsanlagen', 'klimaanlagen', 'retrofit', 'umbauten', 'lueftungsreinigung', 'brandschutzklappen', 'service-wartung']
    },
    {
      slug: 'sanitaer', zu: 'zu Sanitär', no: '03', band: 'Sauberes Trinkwasser, vom Keller bis unters Dach.', title: 'Sanitär', img: 'leitungen-edelstahl-decke', pos: '50% 60%', mpos: '50% 50%', cardImg: 'trinkwasser-leitungen', cardPos: '50% 50%', bandImg: 'steigzone-weste', bandMpos: '40% 50%', cta: ['weste-waschraum-t', '50% 100%', 'weste-waschraum', '50% 50%'],
      short: 'Sanitäranlagen vom Einfamilienhaus bis zum Quartier, Trinkwasserhygiene und Boilerentkalkung.',
      lead: 'Wir planen Sanitäranlagen für ein Einfamilienhaus oder ein ganzes Quartier und installieren sie in einer einzelnen Nasszelle oder in einer ganzen Überbauung. Danach unterhalten wir die Systeme und sorgen für hygienisches Trinkwasser. Als eigene Dienstleistung entkalken wir Boiler, auch solche, die nicht von uns eingebaut wurden.',
      desc: 'Sanitär im Kanton Zürich: Wir planen und installieren Sanitäranlagen, sorgen für Trinkwasserhygiene, entkalken Boiler und unterhalten die Systeme.',
      items: ['Wir planen und konzipieren Sanitäranlagen für ein Einfamilienhaus oder ein ganzes Quartier', 'Wir installieren Sanitäranlagen in einer einzigen Nasszelle oder in einer ganzen Überbauung', 'Wir entkalken Boiler als eigene Dienstleistung, auch Boiler anderer Installateure', 'Wir sorgen für hygienisches Trinkwasser', 'Wir sorgen für Warmwasser, Kaltwasser und Abwasser', 'Wir unterhalten die Systeme', 'Wir erstellen Gutachten und überprüfen Konzepte'],
      related: ['boilerentkalkung', 'trinkwasserhygiene', 'sanierungen', 'umbauten', 'service-wartung']
    },
    {
      slug: 'erneuerbare-energien', zu: 'zu erneuerbaren Energien', no: '04', band: 'Die Energiewende beginnt im Heizungskeller.', title: 'Erneuerbare Energien', img: 'plan-lesen-baustelle', pos: '50% 30%', mpos: '50% 50%', cardImg: 'photovoltaik-dach-team', cardPos: '40% 50%', bandImg: 'speicher-waermepumpe-logo', bandMpos: '70% 50%', cta: ['anlieferung-dach-logo-t', '50% 60%', 'anlieferung-dach-logo', '50% 50%'],
      short: 'Wärmepumpen, Speicher und Solarthermie, im Neubau und beim Retrofit bestehender Anlagen.',
      lead: 'Wir setzen erneuerbare Energien in der Haustechnik ein, im Neubau ebenso wie beim Retrofit bestehender Anlagen. Wir bauen Wärmepumpen, Speicher und thermische Solaranlagen ein, schliessen Gebäude an Wärmeverbünde an und nutzen Wärme, die sonst verloren geht. Mit Energiesimulationen und Gebäudesimulationen zeigen wir vorab, was eine Massnahme bringt.',
      desc: 'Erneuerbare Energien im Kanton Zürich: Wärmepumpen, Speicher, Solarthermie und Wärmeverbünde, im Neubau und beim Retrofit bestehender Anlagen.',
      items: ['Wir bauen Wärmepumpen ein, die Wärme aus der Umgebung zum Heizen und für Warmwasser nutzen', 'Wir bauen Speicher ein, die Wärme und Warmwasser bereithalten, bis sie gebraucht werden', 'Wir bauen thermische Solaranlagen ein, die mit Sonnenenergie Wasser erwärmen', 'Wir binden erneuerbare Energien beim Retrofit in bestehende Anlagen für Heizung, Lüftung und Klima ein', 'Wir schliessen Gebäude an Wärmeverbünde an und kennen uns mit Nahwärmeverbünden und Spezialanlagen aus', 'Wir bauen Anlagen zur Energierückgewinnung, die Wärme nutzen, die sonst verloren geht', 'Wir erstellen Energiesimulationen und Gebäudesimulationen und zeigen vorab, was eine Massnahme bringt', 'Wir beraten Sie und zeigen, welche Lösung zu Ihrem Gebäude passt'],
      related: ['energetische-modernisierung', 'retrofit', 'waermepumpen-service', 'service-wartung']
    },
    {
      slug: 'service-unterhalt', zu: 'zu Service und Unterhalt', no: '05', band: 'Wir reparieren auch Anlagen, die nicht von uns sind.', title: 'Service und Unterhalt', img: 'team-korridor', pos: '50% 45%', mpos: '50% 40%', cardImg: 'wartung-lueftungsgeraet-logo', cardPos: '40% 50%', bandImg: 'tablet-leitung', bandMpos: '45% 50%', cta: ['servicefahrzeug-t', '50% 45%', 'servicefahrzeug', '50% 50%'], service: true,
      short: 'Wartung, Reparaturen, Retrofit und Pikettdienst rund um die Uhr, alles aus einer Hand.',
      lead: 'Wir bauen Anlagen nicht nur, wir betreuen sie über ihren ganzen Lebenszyklus. Für Heizung, Lüftung, Klima, Kälte und Sanitär übernehmen wir Wartung und Unterhalt, Reparaturen und Instandhaltung sowie Retrofit, Modernisierungen und Umbauten, bei unseren eigenen Anlagen ebenso wie bei Anlagen anderer Installateure. So haben Sie einen verlässlichen Partner, der sich langfristig um alles kümmert.',
      desc: 'Service und Unterhalt im Kanton Zürich: Wartung, Reparaturen, Retrofit und Umbauten über den ganzen Lebenszyklus, auch für Fremdanlagen. Pikett 24/7.',
      items: ['Wartung und Unterhalt unserer Anlagen und von Anlagen anderer Installateure', 'Reparaturen und Instandhaltung', 'Retrofit, Modernisierungen und Umbauten', 'Sorglospaket: Wir betreuen bestehende Anlagen langfristig, über den ganzen Lebenszyklus', 'Ein umfassendes Serviceangebot aus einer Hand für Heizung, Lüftung, Klima, Kälte und Sanitär', 'Filterwechsel, Reinigungen, Hygienemessungen im Trinkwasser und Inspektionen', 'Pikettdienst rund um die Uhr: 076 434 17 17'],
      related: ['service-wartung', 'wartungsvertraege', 'retrofit', 'stoerungsdienst-pikett', 'lueftungsreinigung', 'trinkwasserhygiene', 'boilerentkalkung', 'waermepumpen-service']
    }
  ],

  /* Schwerpunkte für Google und KI Suche */
  groups: [
    { id: 'heizung', title: 'Heizung und Kälte', items: ['heizungsanlagen', 'kaelteanlagen'] },
    { id: 'klima', title: 'Klima', items: ['klimaanlagen'] },
    { id: 'lueftung', title: 'Lüftung', items: ['lueftungsanlagen', 'lueftungsreinigung', 'brandschutzklappen'] },
    { id: 'sanitaer', title: 'Sanitär', items: ['trinkwasserhygiene', 'boilerentkalkung'] },
    { id: 'service', title: 'Service', items: ['service-wartung', 'wartungsvertraege', 'stoerungsdienst-pikett', 'waermepumpen-service'] },
    { id: 'sanierung', title: 'Sanierung', items: ['retrofit', 'sanierungen', 'umbauten', 'energetische-modernisierung'] }
  ],

  /* Schwerpunktseiten. area = Bereich, unter dem die Seite steht (Brotkrumen und Kicker). teaser = Kurztext auf der
     Seite des Bereichs; lead, items und body stehen nur auf der Schwerpunktseite, damit sich nichts wiederholt.
     Neue Texte vom 15.12.2026, Freigabe durch die W. Rokitzky AG ausstehend. */
  focus: {
    'heizungsanlagen': {
      title: 'Heizungsanlagen', zu: 'zu Heizungsanlagen', group: 'heizung', area: 'heizung-kaelte', img: 'speicher-zentrale', m: 'speicher-zentrale-t', pos: '50% 50%', mpos: '50% 50%', cta: ['weste-speicher-t', '50% 55%', 'weste-speicher', '50% 50%'],
      h1: 'Heizungsanlagen', sub: 'Planung, Bau, Ersatz und Service',
      teaser: 'Neue Heizungen planen und bauen, bestehende ersetzen und warten, vom Einfamilienhaus bis zur Überbauung.',
      lead: 'Wir planen und bauen Heizungsanlagen für Neubauten und bestehende Gebäude, ersetzen alte Anlagen und halten sie danach instand. Kunden und Projektpartnern stehen wir als Experten und Berater zur Seite.',
      seo: 'Heizungsanlagen und Heizungsersatz',
      desc: 'Heizungsanlagen im Kanton Zürich: Wir planen, bauen, ersetzen und warten Heizungen, mit Wärmepumpe oder Anschluss an einen Wärmeverbund.',
      items: ['Planung und Bau neuer Heizungsanlagen', 'Heizungsersatz in bestehenden Gebäuden', 'Wärmepumpen, Speicher und Anschluss an Wärmeverbünde', 'Instandhaltung und Reparaturen', 'Beratung für Kunden und Projektpartner'],
      body: [
        ['Heizungsersatz im Kanton Zürich', 'Seit dem 1. September 2022 gilt im Kanton Zürich das revidierte Energiegesetz: Ölheizungen und Gasheizungen in bestehenden Gebäuden werden am Ende ihrer Lebensdauer durch klimafreundliche Heizungen ersetzt, wenn das technisch möglich und finanziell tragbar ist. Wir zeigen Ihnen, welche Lösung zu Ihrem Gebäude passt, zum Beispiel eine Wärmepumpe oder der Anschluss an einen Wärmeverbund, und setzen sie um.'],
        ['Von der Planung bis zum Service', 'Wir prüfen den Bestand vor Ort, planen die neue Anlage und bauen sie ein. Nach der Inbetriebnahme kümmern wir uns um Wartung und Service. Bei einer Störung erreichen Sie unseren Pikettdienst rund um die Uhr.']
      ],
      faq: [
        ['Muss ich meine Ölheizung oder Gasheizung ersetzen?', 'Im Kanton Zürich gilt seit dem 1. September 2022: Wird eine Ölheizung oder Gasheizung in einem bestehenden Gebäude ersetzt, kommt in der Regel eine klimafreundliche Heizung zum Einsatz, sofern das technisch möglich und finanziell tragbar ist. Wir beraten Sie zu den Möglichkeiten.'],
        ['Planen Sie die neue Heizung auch?', 'Ja. Wir planen und bauen Heizungsanlagen und stehen Kunden und Projektpartnern als Experten und Berater zur Seite.'],
        ['Reparieren Sie auch Heizungen anderer Installateure?', 'Ja. Wir reparieren und warten auch Anlagen, die nicht von uns gebaut wurden.']
      ]
    },
    'kaelteanlagen': {
      title: 'Kälteanlagen', zu: 'zu Kälteanlagen', group: 'heizung', area: 'heizung-kaelte', img: 'team-einsatz-strasse', m: 'team-einsatz-strasse-t', pos: '50% 25%', mpos: '50% 50%', cta: ['geruest-team-rohre-t', '50% 80%', 'geruest-team-rohre', '50% 50%'],
      h1: 'Kälteanlagen', sub: 'Planung, Bau, Wartung und Sanierung',
      teaser: 'Kälteanlagen planen, bauen, warten und sanieren, auch Anlagen anderer Installateure.',
      lead: 'Wir planen, bauen, warten und sanieren Kälteanlagen und reparieren auch Anlagen, die nicht von uns stammen.',
      desc: 'Wir planen, bauen, warten und sanieren Kälteanlagen und reparieren auch Anlagen anderer Installateure. Pikettdienst rund um die Uhr.',
      items: ['Planung und Bau', 'Wartung und Service', 'Sanierung bestehender Kälteanlagen', 'Reparaturen an Fremdanlagen', 'Pikettdienst rund um die Uhr'],
      body: [
        ['Kälte, die zuverlässig läuft', 'Kälteanlagen kühlen Räume, Lager und technische Anlagen. Damit sie zuverlässig und effizient laufen, planen wir sie passend zum Gebäude, bauen sie ein und warten sie regelmässig. Bestehende Anlagen prüfen wir und zeigen, ob sich eine Sanierung oder ein Retrofit lohnt.'],
        ['Wartung und Störungen', 'Regelmässige Wartung hält Kälteanlagen effizient und verlängert ihre Lebensdauer. Fällt eine Anlage aus, ist unser Pikettdienst rund um die Uhr erreichbar: 076 434 17 17.']
      ],
      faq: [
        ['Reparieren Sie auch Kälteanlagen anderer Installateure?', 'Ja. Wir reparieren und warten auch Anlagen, die nicht von uns gebaut wurden.'],
        ['Lohnt sich die Sanierung einer bestehenden Kälteanlage?', 'Das hängt vom Zustand der Anlage ab. Wir prüfen den Bestand vor Ort und zeigen Ihnen, ob eine Sanierung, ein Retrofit oder ein Ersatz sinnvoll ist.'],
        ['Was tun bei einer Störung ausserhalb der Bürozeiten?', 'Unser Pikettdienst ist rund um die Uhr unter 076 434 17 17 erreichbar.']
      ]
    },
    'retrofit': {
      title: 'Retrofit', zu: 'zu Retrofit', group: 'sanierung', area: 'service-unterhalt', img: 'technikraum-team', m: 'technikraum-team-t', pos: '50% 45%', mpos: '50% 50%', cta: ['schema-wand-t', '50% 60%', 'schema-wand', '50% 50%'],
      h1: 'Retrofit', sub: 'Bestehende Anlagen modernisieren',
      teaser: 'Bestehende Anlagen für Lüftung, Klima, Heizung und Kälte gezielt modernisieren, statt sie ganz zu ersetzen.',
      lead: 'Nicht jede Anlage muss ersetzt werden. Bei Lüftungsanlagen und Klimaanlagen ebenso wie bei Heizungsanlagen und Kälteanlagen prüfen wir den Bestand, bauen gezielt um, modernisieren und binden neue Komponenten und erneuerbare Energien sauber ein. Danach betreuen wir die Anlage langfristig.',
      seo: 'Retrofit bestehender Anlagen',
      desc: 'Retrofit für Lüftung, Klima, Heizung und Kälte: Wir prüfen den Bestand, bauen bestehende Anlagen gezielt um und binden erneuerbare Energien ein.',
      items: ['Analyse der bestehenden Anlage', 'Retrofit und Umbau von Lüftungsanlagen und Klimaanlagen', 'Retrofit und Umbau von Heizungsanlagen und Kälteanlagen', 'Gezielte Erweiterung bestehender Haustechnik', 'Einbindung erneuerbarer Energien', 'Service und Betreuung nach dem Umbau'],
      body: [
        ['Wann sich ein Retrofit lohnt', 'Ein Retrofit lohnt sich, wenn wichtige Teile einer Anlage noch gut sind, einzelne Komponenten aber veraltet, ineffizient oder schwer zu ersetzen sind. Wir prüfen den Bestand, zeigen die Möglichkeiten und erneuern gezielt, was nötig ist.'],
        ['Ablauf', 'Zuerst analysieren wir die bestehende Anlage vor Ort. Danach besprechen wir mit Ihnen, was erneuert wird, planen den Umbau und führen ihn aus. Nach dem Umbau übernehmen wir den Service.']
      ],
      faq: [
        ['Lohnt sich ein Retrofit statt einer neuen Anlage?', 'Das hängt vom Zustand der Anlage ab. Wir prüfen den Bestand vor Ort und besprechen mit Ihnen, was sinnvoll ist.'],
        ['Binden Sie bei einem Retrofit erneuerbare Energien ein?', 'Ja. Wir binden neue Komponenten und erneuerbare Energien in bestehende Haustechnik ein.'],
        ['Arbeiten Sie auch an Anlagen anderer Hersteller?', 'Ja. Wir arbeiten auch an Anlagen, die nicht von uns gebaut wurden.']
      ]
    },
    'lueftungsanlagen': {
      title: 'Lüftungsanlagen', zu: 'zu Lüftungsanlagen', group: 'lueftung', area: 'lueftung-klima', img: 'lueftungsgeraet-oeffnen', m: 'lueftungsgeraet-oeffnen-t', pos: '50% 40%', mpos: '50% 50%', cta: ['montage-lueftungsgeraet-t', '50% 45%', 'montage-lueftungsgeraet', '50% 50%'],
      h1: 'Lüftungsanlagen', sub: 'Planung, Bau, Retrofit und Service',
      teaser: 'Lüftungsanlagen mit Wärmerückgewinnung planen und bauen, bestehende Anlagen umbauen, modernisieren und warten.',
      lead: 'Wir planen und bauen neue Lüftungsanlagen, bauen bestehende um, modernisieren sie mit einem Retrofit und betreuen sie im Service. Zudem verbessern wir das Raumklima in bestehenden Gebäuden, beraten und erstellen Gutachten.',
      desc: 'Lüftungsanlagen im Kanton Zürich: Planung, Bau, Retrofit und Service, mit Wärmerückgewinnung, Befeuchtung und Entfeuchtung, auch im Bestand.',
      items: ['Planung und Bau', 'Retrofit und Umbau bestehender Lüftungsanlagen', 'Wärmerückgewinnung', 'Befeuchtung und Entfeuchtung', 'Service und Wartung', 'Verbesserung des Raumklimas', 'Beratung und Gutachten'],
      body: [
        ['Frische Luft mit wenig Energie', 'Eine Lüftungsanlage ersetzt verbrauchte Raumluft durch frische Aussenluft. Mit Wärmerückgewinnung nutzt sie die Wärme der Abluft, um die frische Luft vorzuwärmen. Wo es nötig ist, befeuchten oder entfeuchten wir die Luft, damit das Raumklima stimmt.'],
        ['Für Neubau und Bestand', 'Wir planen Lüftungsanlagen für Neubauten und verbessern das Raumklima in bestehenden Gebäuden. Bestehende Lüftungsanlagen bauen wir um oder modernisieren sie mit einem Retrofit. Nach der Inbetriebnahme warten wir die Anlage, wechseln Filter und reinigen sie bei Bedarf.']
      ],
      faq: [
        ['Modernisieren Sie auch bestehende Lüftungsanlagen?', 'Ja. Wir bauen bestehende Lüftungsanlagen um, modernisieren sie mit einem Retrofit und betreuen sie danach im Service.'],
        ['Können Sie das Raumklima in einem bestehenden Gebäude verbessern?', 'Ja. Die Verbesserung des Raumklimas in bestehenden Gebäuden gehört zu unseren Aufgaben, inklusive Beratung und Gutachten.'],
        ['Bauen Sie auch Lüftungsanlagen mit Wärmerückgewinnung?', 'Ja. Wärmerückgewinnung ist Teil unserer Leistungen.'],
        ['Können Sie die Luft auch befeuchten oder entfeuchten?', 'Ja. Wo es nötig ist, planen wir Befeuchtung und Entfeuchtung mit ein.']
      ]
    },
    'klimaanlagen': {
      title: 'Klimaanlagen', zu: 'zu Klimaanlagen', group: 'klima', area: 'lueftung-klima', img: 'kassette-service', m: 'kassette-service-t', pos: '50% 50%', mpos: '50% 50%', cta: ['klimageraet-montage-lachen-t', '50% 20%', 'klimageraet-montage-lachen', '50% 50%'],
      h1: 'Klimaanlagen', sub: 'Planung, Einbau und Service',
      teaser: 'Klimaanlagen und Splitanlagen planen, einbauen und warten.',
      lead: 'Wir konzipieren und bauen Klimaanlagen und Splitanlagen, warten sie und verbessern das Raumklima in bestehenden Gebäuden.',
      desc: 'Klimaanlagen und Splitanlagen im Kanton Zürich: Beratung, Planung, Einbau und Wartung. Störungen beheben wir über den Pikettdienst rund um die Uhr.',
      items: ['Beratung und Planung', 'Klimaanlagen und Splitanlagen', 'Einbau und Inbetriebnahme', 'Wartung und Service', 'Ersatz und Modernisierung bestehender Anlagen', 'Störungsbehebung über den Pikettdienst'],
      body: [
        ['Klimaanlage oder Splitanlage', 'Eine Splitanlage kühlt einzelne Räume: Das Innengerät im Raum ist mit einem Aussengerät verbunden. Für ganze Gebäude oder grössere Flächen planen wir zentrale Klimaanlagen, oft zusammen mit der Lüftung. Welche Lösung passt, hängt vom Gebäude und von der Nutzung ab.'],
        ['Wartung', 'Regelmässige Wartung sorgt dafür, dass Klimaanlagen zuverlässig und sparsam laufen. Wir planen die Servicezyklen, auch für Anlagen, die nicht von uns gebaut wurden.']
      ],
      faq: [
        ['Übernehmen Sie Planung, Einbau und Service?', 'Ja. Wir konzipieren, bauen und warten Klimaanlagen und begleiten die Anlage über die ganze Lebensdauer.'],
        ['Bauen Sie auch Splitanlagen für einzelne Räume ein?', 'Ja. Wir planen und bauen Splitanlagen für einzelne Räume und Klimaanlagen für ganze Gebäude.'],
        ['Warten Sie auch Klimaanlagen, die Sie nicht selbst eingebaut haben?', 'Ja. Wir planen die Servicezyklen auch für Anlagen, die nicht von uns gebaut wurden.']
      ]
    },
    'lueftungsreinigung': {
      title: 'Lüftungsreinigung', zu: 'zur Lüftungsreinigung', group: 'lueftung', area: 'lueftung-klima', img: 'lueftungsrohre', m: 'lueftungsrohre-t', pos: '50% 50%', mpos: '50% 50%', cta: ['lueftungsgeraet-wartung-team-t', '50% 45%', 'lueftungsgeraet-wartung-team', '50% 50%'],
      h1: 'Lüftungsreinigung', sub: 'Reinigung, Filterwechsel und Dokumentation',
      teaser: 'Lüftungsanlagen reinigen, Filter wechseln und den Zustand dokumentieren.',
      lead: 'Wir reinigen Lüftungsanlagen, wechseln Filter und dokumentieren den Zustand Ihrer Anlage.',
      desc: 'Wir reinigen Lüftungsanlagen, wechseln Filter und dokumentieren den Zustand Ihrer Anlage. Reinigung und Wartung stimmen wir aufeinander ab.',
      items: ['Reinigung von Lüftungsanlagen', 'Filterwechsel', 'Kontrolle und Dokumentation', 'Empfehlungen für die nächsten Servicezyklen'],
      body: [
        ['Warum reinigen?', 'Mit der Zeit lagern sich in Lüftungsanlagen Staub und Schmutz ab. Das belastet die Luft und kostet Energie. Regelmässige Reinigungen und Filterwechsel halten die Anlage hygienisch und effizient.'],
        ['So gehen wir vor', 'Wir kontrollieren die Anlage, reinigen Geräte und Leitungen, wechseln die Filter und dokumentieren den Zustand. Reinigung und Wartung stimmen wir aufeinander ab und empfehlen die nächsten Servicezyklen.']
      ],
      faq: [
        ['Wie oft muss eine Lüftungsanlage gereinigt werden?', 'Das hängt von der Anlage und ihrer Nutzung ab. Wir kontrollieren den Zustand und empfehlen Ihnen die passenden Servicezyklen.'],
        ['Kann die Reinigung mit der Wartung kombiniert werden?', 'Ja. Wir stimmen Reinigung und Wartung aufeinander ab.'],
        ['Reinigen Sie auch Anlagen, die Sie nicht gebaut haben?', 'Ja. Wir betreuen auch Anlagen anderer Installateure.']
      ]
    },
    'brandschutzklappen': {
      title: 'Brandschutzklappen', zu: 'zu Brandschutzklappen', group: 'lueftung', area: 'lueftung-klima', img: 'brandschutz-decke', m: 'brandschutz-decke-t', pos: '50% 50%', mpos: '50% 50%', cta: ['team-gang-t', '50% 45%', 'team-gang', '50% 45%'],
      h1: 'Brandschutzklappen', sub: 'Kontrolle und Instandhaltung',
      teaser: 'Brandschutzklappen in Lüftungsanlagen kontrollieren, dokumentieren und instand setzen.',
      lead: 'Brandschutzklappen müssen im Ernstfall funktionieren. Wir kontrollieren Brandschutzklappen in Lüftungsanlagen, dokumentieren den Zustand und beheben Mängel.',
      desc: 'Brandschutzklappen müssen im Ernstfall funktionieren. Wir kontrollieren sie in Lüftungsanlagen, dokumentieren den Zustand und beheben Mängel.',
      items: ['Funktionskontrolle', 'Dokumentation', 'Instandsetzung bei Mängeln', 'Abstimmung mit Service und Lüftungsreinigung'],
      body: [
        ['Vorgeschrieben und wichtig', 'Brandschutzklappen verhindern im Brandfall, dass sich Feuer und Rauch über die Lüftung in andere Brandabschnitte ausbreiten. Die Brandschutzvorschriften der VKF verlangen, dass sie regelmässig kontrolliert und gewartet werden.'],
        ['Kontrolle mit dem Lüftungsservice', 'Wir prüfen die Funktion der Klappen, dokumentieren den Zustand und beheben Mängel. Die Kontrolle stimmen wir mit Service und Lüftungsreinigung ab.']
      ],
      faq: [
        ['Kann die Kontrolle mit dem Lüftungsservice kombiniert werden?', 'Ja. Wir stimmen die Kontrolle der Brandschutzklappen mit Service und Reinigung ab.'],
        ['Erhalte ich eine Dokumentation?', 'Ja. Wir dokumentieren den Zustand der kontrollierten Brandschutzklappen.']
      ]
    },
    'trinkwasserhygiene': {
      title: 'Trinkwasserhygiene', zu: 'zur Trinkwasserhygiene', group: 'sanitaer', area: 'sanitaer', img: 'regulierventil', m: 'regulierventil-t', pos: '50% 50%', mpos: '50% 50%', cta: ['beratung-tisch-anzug-t', '50% 40%', 'beratung-tisch-anzug', '50% 50%'], service: true,
      h1: 'Trinkwasserhygiene', sub: 'Kontrolle, Hygienemessung und Leitungsreinigung',
      teaser: 'Hygienisches Trinkwasser: Kontrollen, Hygienemessungen und Leitungsreinigungen.',
      lead: 'Sauberes Trinkwasser ist das Wichtigste an einer Sanitäranlage. Wir kontrollieren Trinkwasserinstallationen, messen die Hygiene, reinigen Leitungen und beheben Schwachstellen.',
      seo: 'Trinkwasserhygiene und Legionellen',
      desc: 'Trinkwasserhygiene im Kanton Zürich: Wir kontrollieren Trinkwasserinstallationen, messen die Hygiene, reinigen Leitungen und entkalken Boiler.',
      items: ['Kontrolle von Trinkwasserinstallationen', 'Hygienemessungen', 'Leitungsreinigungen', 'Beheben von Schwachstellen wie stehendem Wasser', 'Boilerentkalkung'],
      body: [
        ['Warum Hygiene wichtig ist', 'Legionellen und andere Keime vermehren sich vor allem in stehendem, lauwarmem Wasser. Kritisch sind deshalb wenig genutzte Leitungen, zu tiefe Temperaturen im Warmwasser und verkalkte Boiler. Eine gut geplante und gewartete Installation beugt dem vor.'],
        ['Was wir tun', 'Wir prüfen die Installation vor Ort, messen die Hygiene, reinigen Leitungen und entkalken Boiler. Schwachstellen wie Leitungen ohne Durchfluss beheben wir. Bei einer Sanierung planen wir die Installation so, dass das Wasser nicht stehen bleibt.']
      ],
      faq: [
        ['Wie entstehen Legionellen im Trinkwasser?', 'Legionellen vermehren sich vor allem in stehendem, lauwarmem Wasser, zum Beispiel in wenig genutzten Leitungen oder in Boilern mit zu tiefer Temperatur.'],
        ['Messen Sie die Hygiene in meinem Gebäude?', 'Ja. Hygienemessungen gehören zu unserem Service. Wir besprechen mit Ihnen, was gemessen wird, und zeigen die nächsten Schritte.'],
        ['Reinigen Sie auch Leitungen?', 'Ja. Wir führen Leitungsreinigungen durch und entkalken Boiler.']
      ]
    },
    'boilerentkalkung': {
      title: 'Boilerentkalkung', zu: 'zur Boilerentkalkung', group: 'sanitaer', area: 'sanitaer', img: 'technikzentrale-jacke-logo', m: 'technikzentrale-jacke-logo-t', pos: '50% 40%', mpos: '50% 50%', cta: ['speicher-blau-logo-t', '50% 70%', 'speicher-blau-logo', '50% 60%'], service: true,
      h1: 'Boilerentkalkung', sub: 'Entkalken, kontrollieren und warten',
      teaser: 'Boiler entkalken, damit das Warmwasser hygienisch bleibt und weniger Energie braucht.',
      lead: 'Kalk im Boiler kostet Energie und kann die Hygiene beeinträchtigen. Wir entkalken Boiler, kontrollieren die Anlage und sorgen dafür, dass Ihr Warmwasser sauber bleibt.',
      desc: 'Boilerentkalkung im Kanton Zürich: Wir entkalken Boiler, kontrollieren die Anlage und sorgen für hygienisches Warmwasser, auch bei Fremdanlagen.',
      items: ['Entkalkung des Boilers', 'Kontrolle der Anlage', 'Empfehlung für die nächste Entkalkung', 'Auch für Boiler anderer Installateure'],
      body: [
        ['Warum entkalken?', 'Je nach Wasserhärte lagert sich im Boiler Kalk ab. Die Kalkschicht verschlechtert die Wärmeübertragung, das kostet Energie und verkürzt die Lebensdauer. Zudem bietet Kalk Keimen eine Oberfläche. Eine regelmässige Entkalkung hält den Boiler sauber und effizient.'],
        ['Wie oft?', 'Wie oft ein Boiler entkalkt werden muss, hängt von der Wasserhärte und vom Verbrauch ab. Wir kontrollieren Ihren Boiler und empfehlen Ihnen den passenden Rhythmus.']
      ],
      faq: [
        ['Wie oft muss ein Boiler entkalkt werden?', 'Das hängt von der Wasserhärte und vom Verbrauch ab. Wir kontrollieren Ihren Boiler und empfehlen Ihnen den passenden Rhythmus.'],
        ['Entkalken Sie auch Boiler, die Sie nicht eingebaut haben?', 'Ja. Wir übernehmen den Service auch für Anlagen anderer Installateure.'],
        ['Wie erreiche ich den Service?', 'Per Mail an service@rokitzky.ch oder telefonisch unter 044 312 34 41.']
      ]
    },
    'service-wartung': {
      title: 'Service und Wartung', zu: 'zu Service und Wartung', group: 'service', area: 'service-unterhalt', img: 'besprechung-zentrale', m: 'besprechung-zentrale-t', pos: '50% 50%', mpos: '55% 50%', cta: ['team-technikraum-logo-t', '50% 50%', 'team-technikraum-logo', '50% 50%'], service: true,
      h1: 'Service und Wartung', sub: 'Für Heizung, Lüftung, Klima, Kälte und Sanitär',
      teaser: 'Regelmässige Wartung für Heizung, Lüftung, Klima, Kälte und Sanitär, auch für Fremdanlagen.',
      lead: 'Nach der Inbetriebnahme kümmern wir uns um Service und Unterhalt. Wir warten Ihre Anlagen regelmässig, planen die Servicezyklen über die ganze Lebensdauer und sind bei Störungen rund um die Uhr erreichbar.',
      desc: 'Wir warten Anlagen für Heizung, Lüftung, Klima, Kälte und Sanitär regelmässig, auch Anlagen anderer Installateure. Pikettdienst rund um die Uhr.',
      items: ['Regelmässige Wartung', 'Servicezyklen über die ganze Lebensdauer', 'Service auch für Fremdanlagen', 'Pikettdienst rund um die Uhr'],
      body: [
        ['Für alle Gewerke', 'Wir warten Anlagen für Heizung, Lüftung, Klima, Kälte und Sanitär. Dazu gehören Filterwechsel und Reinigungen bei Lüftungsanlagen, Leitungsreinigungen, Hygienemessungen im Trinkwasser und regelmässige Inspektionen.'],
        ['Auch für Fremdanlagen', 'Wir übernehmen den Service auch für Anlagen, die wir nicht installiert haben, und planen die Servicezyklen über die ganze Lebensdauer.']
      ],
      faq: [
        ['Was gehört zur Wartung?', 'Je nach Anlage Kontrolle, Reinigung, Filterwechsel, Leitungsreinigung, Hygienemessung und Inspektion.'],
        ['Warten Sie auch Anlagen, die Sie nicht selbst gebaut haben?', 'Ja. Wir planen Servicezyklen auch für Anlagen anderer Installateure.'],
        ['Wie erreiche ich den Service?', 'Per Mail an service@rokitzky.ch oder telefonisch unter 044 312 34 41. Bei Störungen über den Pikettdienst 076 434 17 17.']
      ]
    },
    'wartungsvertraege': {
      title: 'Wartungsverträge', zu: 'zu Wartungsverträgen', group: 'service', area: 'service-unterhalt', img: 'service-kleber', m: 'service-kleber-t', pos: '50% 50%', mpos: '20% 50%', cta: ['beratung-tisch-t', '50% 50%', 'beratung-tisch', '50% 50%'], service: true,
      h1: 'Wartungsverträge', sub: 'Servicezyklen über die ganze Lebensdauer',
      teaser: 'Servicezyklen planen und Wartungen regelmässig nach Plan durchführen.',
      lead: 'Mit einem Wartungsvertrag planen wir die Servicezyklen Ihrer Anlage über die ganze Lebensdauer. Die Wartungen führen wir regelmässig nach Plan durch.',
      desc: 'Mit einem Wartungsvertrag planen wir die Servicezyklen Ihrer Anlage über die ganze Lebensdauer. Die Wartungen führen wir regelmässig nach Plan durch.',
      items: ['Regelmässige Wartung nach Plan', 'Persönliche Betreuung', 'Auch für Anlagen anderer Installateure', 'Pikettdienst rund um die Uhr'],
      body: [
        ['Was ein Wartungsvertrag regelt', 'Im Wartungsvertrag halten wir fest, welche Anlagen wir in welchen Abständen warten. So sind die Termine geplant, und Sie müssen nicht selbst daran denken.'],
        ['Für neue und bestehende Anlagen', 'Wartungsverträge gibt es auch für Anlagen, die nicht von uns gebaut wurden. Schreiben Sie an service@rokitzky.ch, wir besprechen Ihre Anlage und machen Ihnen ein Angebot.']
      ],
      faq: [
        ['Gibt es Wartungsverträge auch für bestehende Anlagen?', 'Ja. Wir übernehmen den Service auch für Anlagen, die nicht von uns gebaut wurden.'],
        ['Wie komme ich zu einem Wartungsvertrag?', 'Schreiben Sie an service@rokitzky.ch. Wir besprechen Ihre Anlage und machen Ihnen ein Angebot.']
      ]
    },
    'stoerungsdienst-pikett': {
      title: 'Störungsdienst und Pikett', zu: 'zu Störungsdienst und Pikett', group: 'service', area: 'service-unterhalt', img: 'lueftung-dach-helm', m: 'lueftung-dach-helm-t', pos: '50% 40%', mpos: '50% 50%', cta: ['kranmontage-weste-t', '50% 60%', 'kranmontage-weste', '50% 50%'], service: true,
      h1: 'Pikettdienst 24/7', sub: 'Störungsdienst rund um die Uhr',
      teaser: 'Pikettdienst rund um die Uhr, auch nachts und am Wochenende.',
      lead: 'Seit 2013 erreichen Sie unseren Pikettdienst rund um die Uhr, auch nachts und am Wochenende.',
      desc: 'Unser Pikettdienst ist seit 2013 rund um die Uhr erreichbar, auch nachts und am Wochenende: 076 434 17 17. Für Heizung, Lüftung, Klima, Kälte und Sanitär.',
      items: ['Erreichbar rund um die Uhr unter 076 434 17 17', 'Für Heizung, Lüftung, Klima, Kälte und Sanitär', 'Auch nachts und am Wochenende', 'Den Pikettdienst gibt es seit 2013'],
      body: [
        ['Wenn etwas ausfällt', 'Fällt die Heizung aus, läuft die Lüftung nicht mehr oder tropft eine Leitung, erreichen Sie unseren Pikettdienst rund um die Uhr unter 076 434 17 17. Wir kümmern uns um Störungen an Anlagen für Heizung, Lüftung, Klima, Kälte und Sanitär.']
      ],
      faq: [
        ['Wann ist der Pikettdienst erreichbar?', 'Rund um die Uhr, auch nachts und am Wochenende, unter 076 434 17 17.'],
        ['Seit wann gibt es den Pikettdienst?', 'Seit 2013, rund um die Uhr unter 076 434 17 17.']
      ]
    },
    'waermepumpen-service': {
      title: 'Wärmepumpenservice', zu: 'zum Wärmepumpenservice', group: 'service', area: 'service-unterhalt', img: 'waermepumpe-plan-techniker', m: 'waermepumpe-plan-techniker-t', pos: '50% 20%', mpos: '50% 50%', cta: ['aussengeraet-anschluss-t', '50% 30%', 'aussengeraet-anschluss', '50% 50%'], service: true,
      h1: 'Wärmepumpenservice', sub: 'Einbindung, Wartung und Störungsbehebung',
      teaser: 'Wärmepumpen einbinden, warten und Störungen beheben.',
      lead: 'Wir binden Wärmepumpen in bestehende und neue Anlagen ein, warten sie und sind bei Störungen über den Pikettdienst rund um die Uhr erreichbar.',
      desc: 'Wir binden Wärmepumpen in bestehende und neue Anlagen ein, warten sie und sind bei Störungen über den Pikettdienst rund um die Uhr erreichbar.',
      items: ['Einbindung von Wärmepumpen und Speichern', 'Wartung und Service', 'Störungsbehebung rund um die Uhr', 'Erweiterung bestehender Anlagen'],
      body: [
        ['Wartung für einen sparsamen Betrieb', 'Eine gut gewartete Wärmepumpe läuft effizient und zuverlässig. Wir kontrollieren die Anlage regelmässig, binden Wärmepumpen und Speicher in bestehende und neue Anlagen ein und erweitern bestehende Systeme.']
      ],
      faq: [
        ['Warten Sie auch Wärmepumpen, die Sie nicht eingebaut haben?', 'Ja. Wir übernehmen den Service auch für Anlagen anderer Installateure.'],
        ['Was tun, wenn die Wärmepumpe ausfällt?', 'Rufen Sie unseren Pikettdienst an: 076 434 17 17, rund um die Uhr.']
      ]
    },
    'sanierungen': {
      title: 'Sanierungen', zu: 'zu Sanierungen', group: 'sanierung', area: 'heizung-kaelte', img: 'techniker-verteilung', m: 'techniker-verteilung-t', pos: '50% 40%', mpos: '60% 50%', cta: ['team-plaene-t', '50% 50%', 'team-plaene', '50% 50%'],
      h1: 'Sanierungen', sub: 'Heizung, Lüftung, Klima, Kälte und Sanitär',
      teaser: 'Heizung, Kälte, Lüftung und Sanitär sanieren, von der Prüfung des Bestands bis zum Service.',
      lead: 'Wir sanieren Heizungsanlagen, Kälteanlagen, Lüftungsanlagen und Sanitäranlagen. Zuerst prüfen wir den Bestand, dann besprechen wir mit Ihnen die Möglichkeiten.',
      seo: 'Sanierungen Haustechnik',
      desc: 'Wir sanieren Heizungsanlagen, Kälteanlagen, Lüftungsanlagen und Sanitäranlagen. Zuerst prüfen wir den Bestand, dann besprechen wir die Möglichkeiten.',
      items: ['Heizungssanierung', 'Sanierung von Kälteanlagen', 'Lüftungssanierung', 'Sanitärsanierung', 'Umstieg auf erneuerbare Energien'],
      body: [
        ['Zuerst der Bestand', 'Jede Sanierung beginnt mit einer Prüfung vor Ort. Wir zeigen, was sich erhalten lässt, was erneuert werden muss und wie sich erneuerbare Energien einbinden lassen. Danach planen wir die Sanierung, führen sie aus und übernehmen den Service.']
      ],
      faq: [
        ['Begleiten Sie die Sanierung von der Planung bis zum Service?', 'Ja. Wir planen, führen aus und übernehmen danach den Service.'],
        ['Können erneuerbare Energien eingebunden werden?', 'Ja. Wir binden Wärmepumpen, Speicher und Solarthermie in bestehende Anlagen ein.']
      ]
    },
    'umbauten': {
      title: 'Umbauten', zu: 'zu Umbauten', group: 'sanierung', area: 'sanitaer', img: 'team-tablet-lachen', m: 'team-tablet-lachen-t', pos: '50% 20%', mpos: '50% 50%', cta: ['tablet-besprechung-rohr-t', '50% 45%', 'tablet-besprechung-rohr', '50% 50%'],
      h1: 'Umbauten', sub: 'Haustechnik bei Umbau und Erweiterung',
      teaser: 'Haustechnik bei Umbau und Erweiterung anpassen und sauber ausführen.',
      lead: 'Bei Umbauten passen wir die Haustechnik an: Wir erweitern bestehende Anlagen, planen neue Installationen und führen alles sauber aus.',
      seo: 'Umbauten Haustechnik',
      desc: 'Bei Umbauten passen wir die Haustechnik an: Wir erweitern bestehende Anlagen, planen neue Installationen und führen alles sauber aus.',
      items: ['Erweiterung bestehender Haustechnik', 'Neue Installationen für Heizung, Lüftung und Sanitär', 'Planung und Ausführung', 'Service nach dem Umbau'],
      body: [
        ['Bestehende Haustechnik anpassen', 'Bei einem Umbau müssen Heizung, Lüftung und Sanitär oft mitwachsen. Wir prüfen die bestehenden Installationen, planen die Anpassungen und führen sie sauber aus, abgestimmt auf den Ablauf auf der Baustelle.']
      ],
      faq: [
        ['Übernehmen Sie alle Gewerke der Haustechnik?', 'Wir decken Heizung und Kälte, Lüftung und Klima, Sanitär sowie Service und Unterhalt ab und koordinieren diese Bereiche im eigenen Haus.'],
        ['Arbeiten Sie auch für Planer?', 'Ja. Wir unterstützen Planerinnen und Planer auch als Fachberater.']
      ]
    },
    'energetische-modernisierung': {
      title: 'Energetische Modernisierung', zu: 'zur energetischen Modernisierung', group: 'sanierung', area: 'erneuerbare-energien', img: 'waermepumpe-service', m: 'waermepumpe-service-t', pos: '50% 50%', mpos: '50% 25%', cta: ['plan-laptop', '30% 50%', 'plan-laptop', '45% 50%'],
      h1: 'Energetische Modernisierung', sub: 'Erneuerbare Energien und Wärmerückgewinnung',
      teaser: 'Wärmepumpen, Speicher, Solarthermie und Wärmerückgewinnung für bestehende Gebäude.',
      lead: 'Wir modernisieren Haustechnik energetisch: mit Wärmepumpen, Speichern und Solarthermie, mit Wärmerückgewinnung und der Anbindung an Wärmeverbünde. Energiesimulationen und Gebäudesimulationen zeigen, was sich lohnt.',
      desc: 'Wir modernisieren Haustechnik energetisch: mit Wärmepumpen, Speichern und Solarthermie, Wärmerückgewinnung und der Anbindung an Wärmeverbünde.',
      items: ['Wärmepumpen, Speicher und Solarthermie', 'Wärmerückgewinnung', 'Anbindung an Wärmeverbünde', 'Energiesimulation und Gebäudesimulation'],
      body: [
        ['Was sich lohnt', 'Wir prüfen, wo ein Gebäude Energie verliert und welche Massnahmen wirken: eine Wärmepumpe, ein Speicher, Solarthermie, Wärmerückgewinnung oder der Anschluss an einen Wärmeverbund. Energiesimulationen und Gebäudesimulationen zeigen vorab, was eine Modernisierung bringt.']
      ],
      faq: [
        ['Kennen Sie sich mit Wärmeverbünden aus?', 'Ja. Wir kennen uns mit Nahwärmeverbünden und Spezialanlagen aus und binden Anlagen an Wärmeverbünde an.'],
        ['Können Sie vorab berechnen, was eine Modernisierung bringt?', 'Ja. Wir erstellen Energiesimulationen und Gebäudesimulationen.']
      ]
    }
  },

  timeline: [
    ['1970', 'Gründung in Embrach', 'Werner Rokitzky startet als Einmannbetrieb in Embrach.'],
    ['1972', 'Erster Mitarbeiter', 'Aus dem Einmannbetrieb wird ein Zweimannbetrieb: Ein Sanitärinstallateur wird eingestellt.'],
    ['1985', 'Erster Lehrling', 'Der erste Lehrling als Sanitärinstallateur beginnt seine Lehre im Betrieb von Werner Rokitzky.'],
    ['1987', 'W. Rokitzky AG', 'Aus der Einzelfirma wird die Aktiengesellschaft W. Rokitzky AG.'],
    ['2011', 'Generationenwechsel', 'Werner Rokitzky verkauft seine AG an die nächste Generation.'],
    ['2013', 'Pikettdienst', 'Wir führen den Pikettdienst ein. Seither sind wir rund um die Uhr erreichbar: 076 434 17 17.'],
    ['2019', 'Über 50 Mitarbeitende', 'Wir zählen mehr als fünfzig festangestellte Mitarbeiterinnen und Mitarbeiter.'],
    ['2020', 'K3 Handwerkcity', 'Wir beziehen unsere neuen Büroräume in der K3 Handwerkcity in Wallisellen.'],
    ['2023', 'Winterthur', 'Wir beziehen unsere neuen Büroräume im Gewerbehaus Taggenberg in Winterthur.'],
    ['2025', 'Teil einer Gruppe', 'Die W. Rokitzky AG wird Teil einer Unternehmensgruppe.'],
    ['2026', 'Mehr Platz', 'Wir erweitern unsere Büros in Winterthur und in der K3 Handwerkcity in Wallisellen.'],
    ['Heute', 'Über 100 Mitarbeitende', 'Vier Standorte: Wallisellen, Winterthur, Hinwil und Zürich.']
  ],


  portraits: ['portrait-1', 'portrait-2', 'portrait-3', 'portrait-4', 'portrait-5', 'portrait-6', 'portrait-7'],
  /* Sieben Lehrberufe, bestätigt in der Besprechung vom 14.12.2026 */
  apprenticeships: ['Gebäudetechnikplaner/in Heizung EFZ', 'Gebäudetechnikplaner/in Lüftung EFZ', 'Gebäudetechnikplaner/in Sanitär EFZ', 'Heizungsinstallateur/in EFZ', 'Lüftungsanlagenbauer/in EFZ', 'Sanitärinstallateur/in EFZ', 'Kaufmann/Kauffrau EFZ'],

  /* TODO K03: Offene Stellen von Rokitzky. Jede Stelle bekommt eine eigene Seite /karriere/<slug>/ mit JobPosting für Google for Jobs.
     Nur bestätigte Angaben eintragen. Beispiel:
     { slug: 'servicetechniker-heizung', title: 'Servicetechniker/in Heizung', pensum: '100 %', ort: 'Wallisellen', loc: 'wallisellen',
       start: 'nach Vereinbarung', anstellung: 'FULL_TIME', datePosted: '2026-12-01', validThrough: '2027-03-31',
       lead: 'Ein Satz zur Stelle.', desc: 'Beschreibung für Google, 120 bis 155 Zeichen.', aufgaben: ['…'], profil: ['…'], angebot: ['…'] } */
  jobs: [],

  /* Ansprechperson für Bewerbungen laut Stellenbeschrieb der W. Rokitzky AG (15.12.2026) */
  careerContact: { title: 'Michele Fiorito, CEO', phone: '044 312 34 41', phoneHref: '+41443123441', mail: 'info@rokitzky.ch' },

  /* Aus dem Stellenbeschrieb der W. Rokitzky AG (15.12.2026), sprachlich angepasst. Der Platzhalter «Weitere verbindlich
     zugesicherte Benefits ergänzen, z. B. Ferien, Vorsorge, Spesen, Mobilität» ist nicht übernommen.
     TODO K03: konkrete Leistungen zu Ferien, Vorsorge, Spesen und Mobilität in benefits ergänzen, sobald sie feststehen. */
  career: {
    benefits: [
      ['Vertrauen und Verantwortung', 'Kurze Entscheidungswege, direkter Austausch und Freiraum, um Ihren Bereich wirksam mitzugestalten. Eigenverantwortung und Vertrauen statt unnötiger Bürokratie.'],
      ['Entwicklung und Perspektive', 'Gezielte fachliche Weiterbildung, individuelle Förderung und Entwicklungsmöglichkeiten innerhalb des Unternehmens und der Gruppe.'],
      ['Starkes Team', 'Kollegiale Zusammenarbeit, offene Kommunikation und ein Umfeld, in dem Wissen geteilt und Leistung anerkannt wird.'],
      ['Moderne Arbeitswelt', 'Zeitgemässe Infrastruktur und praxisgerechte Arbeitsmittel. Je nach Funktion flexible Arbeitszeiten, ein Firmenfahrzeug und weitere Leistungen.'],
      ['Attraktive Zusatzleistungen', 'Exklusive Rabatte und attraktive Angebote namhafter Marken über die Plattform «Brands for Employees», in den Bereichen Mode, Sport, Freizeit, Reisen und Elektronik.']
    ],
    extras: ['Regional stark verankert, mit Erfahrung seit 1970', 'Bewusstsein für Qualität, Sicherheit und Umwelt als gelebter Anspruch', 'Ausbildung und Förderung des Berufsnachwuchses, zertifiziert als Toplehrbetrieb', 'Vielseitige Projekte: Neubauten und Umbauten, Industriebauten, Wohnbauten und Spezialbauten'],
    together: {
      title: 'Gute Leistungen entstehen dort, wo Menschen gerne arbeiten.',
      text: ['Deshalb investieren wir nicht nur in Technik und Prozesse, sondern vor allem in unsere Mitarbeitenden. Viele unserer Fachkräfte haben ihre Ausbildung bei uns absolviert und begleiten uns seit vielen Jahren. Darauf sind wir stolz.', 'Als zertifizierter Toplehrbetrieb fördern wir gezielt den Nachwuchs und schaffen Perspektiven für die nächste Generation von Fachleuten der Gebäudetechnik.']
    },
    values: [['PERSÖNLICH', 'Wir hören zu, sind erreichbar und behandeln Menschen mit Respekt.'], ['VERBINDLICH', 'Wir halten Zusagen ein, sprechen Themen offen an und übernehmen Verantwortung für Qualität, Termine und Ergebnisse.']],
    cta: ['Interessiert?', 'Sind Ihnen offene Kommunikation, viel Eigenverantwortung und individuelle Entwicklungsmöglichkeiten wichtig? Dann sind Sie bei uns genau richtig. Lernen wir uns persönlich kennen: Michele Fiorito, CEO, 044 312 34 41.']
  },

  /* TODO K03/K09: Recruitingvideos für die Karriereseite, z. B. { src: '/media/recruiting.mp4', poster: '/img/….webp', title: '…' } */
  recruitingVideo: null,
  documents: ['Bewerbungsschreiben', 'Lebenslauf', 'Alle Zeugnisse'],

  team: {
    /* Geschäftsleitung (Besprechung vom 14.12.2026). Bezeichnungen nach der Mail von Michele Fiorito vom 18.12.2026
       (Anpassung Signatur / Homepage), Mailadressen von der bisherigen Website, v.aquilino@rokitzky.ch aus der Mail vom
       3.9.2026. Austritte, Titel und Sabri Güner (Titel und Foto von der bisherigen Website) nach der Rückmeldung von Siniša Stojković vom 22.12.2026. */
    owners: [["Michele Fiorito", "CEO / Mitinhaber", "michele-fiorito", "m.fiorito@rokitzky.ch"], ["Siniša Stojković", "COO / Mitinhaber", "sinisa-stojkovic", "s.stojkovic@rokitzky.ch"], ["Vincenzo Aquilino", "Mitglied der Geschäftsleitung / Mitinhaber", "vincenzo-aquilino", "v.aquilino@rokitzky.ch"], ["Dietmar Zipper", "Mitglied der Geschäftsleitung / Mitinhaber", "dietmar-zipper", "d.zipper@rokitzky.ch"]],
    groups: [
      {"id": "administration", "title": "Administration", "people": [["Aurora Machado", "Assistentin der Geschäftsleitung", "aurora-machado"], ["Luisa Salza", "Finanzen und Administration", "luisa-salza"], ["Edyta Manuszewska", "Buchhaltung und HR", "edyta-manuszewska"], ["Maria Ciardo", "Finanzen und Mahnwesen", "maria-ciardo"], ["Aleksandra Stevanovic", "Mitarbeiterin Kalkulation", "aleksandra-stevanovic"], ["Jetmir Berisha", "Kaufmännischer Angestellter Kalkulation", "jetmir-berisha"], ["Vincent Aquilino", "Technischer Sachbearbeiter", "vincent-aquilino"]]},
      {"id": "heizung", "title": "Heizung und Kälte", "people": [["Fatlum Iseni", "Abteilungsleiter Heizung und Kälte", "fatlum-iseni"], ["Patrick Roshardt", "Senior Projektleiter Heizung und Kälte", "patrick-roshardt"], ["Aleksandar Jovanovic", "Projektleiter Heizung und Kälte", "aleksandar-jovanovic"], ["Driton Hoti", "Projektleiter Heizung und Kälte", "driton-hoti"], ["Ricardo Fernandes", "Projektleiter Heizung und Kälte", "ricardo-fernandes"], ["Mustafa Aliji", "Junior Projektleiter Heizung und Kälte", "mustafa-aliji"], ["Benjamin Hamiti", "Teamleiter Heizung und Kälte", "benjamin-hamiti"], ["Rasim Shala", "Teamleiter Heizung und Kälte", "rasim-shala"], ["Asim Polisi", "Montageleiter Heizung und Kälte", "asim-polisi"], ["Bojan Maksimovic", "Montageleiter Heizung und Kälte", "bojan-maksimovic"]]},
      {"id": "lueftung", "title": "Lüftung und Klima", "people": [["Timeo Cantore", "Abteilungsleiter Lüftung und Klima", "timeo-cantore"], ["Gert Müller", "Senior Projektleiter Lüftung und Klima", "gert-muller"], ["Anna Bernhard", "Projektleiterin Lüftung und Klima", "anna-bernhard"], ["Christian Klepel", "Projektleiter Lüftung und Klima", "christian-klepel"], ["Dani De Masi", "Projektleiter Lüftung und Klima", "dani-de-masi"], ["Salvatore Toma", "Projektleiter Lüftung und Klima", "salvatore-toma"], ["Michel Kwizera", "Teamleiter Lüftung und Klima", "michel-kwizera"], ["Sabri Güner", "Teamleiter Lüftung und Klima", "sabri-guner"], ["Antonio Marques", "Chefmonteur Lüftung und Klima", "antonio-marques"], ["Francesco Bisanti", "Montageleiter Lüftung und Klima", "francesco-bisanti"]]},
      {"id": "sanitaer", "title": "Sanitär", "people": [["Jovan Mitrovic", "Abteilungsleiter Sanitär", "jovan-mitrovic"], ["Nenad Petkovic", "Projektleiter Sanitär", "nenad-petkovic"], ["David Borsi", "Sicherheitsbeauftragter und Montageleiter Sanitär", "david-borsi"]]},
      {"id": "service", "title": "Service", "people": [["Antonio Li Fraine", "Abteilungsleiter Service HLKS", "antonio-li-fraine"], ["Ekrem Kasami", "Abteilungsleiter Service HLKS", "ekrem-kasami"], ["René Glauser", "Abteilungsleiter Service HLKS", "rene-glauser"], ["Kristian Grgic", "Serviceleiter Lüftung und Klima", "kristian-grgic"], ["Alfredo Lenti", "Servicetechniker Lüftung und Klima", "alfredo-lenti"], ["Maximilian Nebel", "Servicetechniker Sanitär und Heizung", "maximilian-nebel"], ["Oleksii Rubel", "Servicetechniker Sanitär", "oleksii-rubel"], ["Roger Glauser", "Servicetechniker HLKS", "roger-glauser"], ["Srdan Stevanovic", "Servicetechniker Heizung und Kälte", "srdan-stevanovic"]]},
      {"id": "koordination", "title": "Koordination und Elektro", "people": [["Besir Iseni", "Baustellenkoordinator", "besir-iseni"], ["Orhan Salimovic", "Baustellenkoordinator", "orhan-salimovic"], ["Georg Braun", "Teamleiter Elektro und MSRL", "georg-braun"]]},
      {"id": "lernende", "title": "Lernende", "people": [["Ajan Bunjaku", "Lernender Gebäudetechnikplaner Heizung", "ajan-bunjaku"], ["Albin Mustafa", "Lernender Gebäudetechnikplaner Heizung", "albin-mustafa"], ["Anees Aljlji", "Lernender Heizungsinstallateur", "anees-aljlji"], ["Asim Hakaj", "Lernender Heizungsinstallateur", "asim-hakaj"], ["Bleon Haxhaj", "Lernender Sanitärinstallateur", "bleon-haxhaj"], ["Blertan Ramani", "Lernender Heizungsinstallateur", "blertan-ramani"], ["Dani Ramic", "Lernender Gebäudetechnikplaner Heizung", "dani-ramic"], ["David Medaglia", "Lernender Kaufmann", "david-medaglia"], ["Diego Wechsler", "Lernender Gebäudetechnikplaner Lüftung", "diego-wechsler"], ["Elio Föstl", "Lernender Gebäudetechnikplaner Sanitär", "elio-fostl"], ["Elisa Carole Sandra Imhof", "Lernende Gebäudetechnikplanerin Lüftung", "elisa-carole-sandra-imhof"], ["Emir Aliji", "Lernender Gebäudetechnikplaner Heizung", "emir-aliji"], ["Ertian Polisi", "Lernender Gebäudetechnikplaner Heizung", "ertian-polisi"], ["Francesco Esposito", "Lernender Gebäudetechnikplaner Lüftung", "francesco-esposito"], ["Illia Rybalka", "Lernender Heizungsinstallateur", "illia-rybalka"], ["Imran Odzini", "Lernender Gebäudetechnikplaner Lüftung", "imran-odzini"], ["Isa Emschi", "Lernender Gebäudetechnikplaner Heizung", "isa-emschi"], ["Isadora Bosshard", "Lernende Kauffrau", "isadora-bosshard"], ["Leon Ajrizi", "Lernender Gebäudetechnikplaner Lüftung", "leon-ajrizi"], ["Leon Zahiri", "Lernender Gebäudetechnikplaner Lüftung", "leon-zahiri"], ["Marko Stevanovic", "Lernender Heizungsinstallateur", "marko-stevanovic"], ["Milan Stevanovic", "Lernender Heizungsinstallateur", "milan-stevanovic"], ["Nenad Mihajlovic", "Lernender Heizungsinstallateur", "nenad-mihajlovic"], ["Nico Roshardt", "Lernender Heizungsinstallateur", "nico-roshardt"], ["Victor Manuel Leon Contreras", "Lernender Heizungsinstallateur", "victor-manuel-leon-contreras"], ["Yannis Rüd", "Lernender Gebäudetechnikplaner Lüftung", "yannis-rud"]]}
    ]
  },

  /* TODO B15: Die drei PDFs liegen noch auf der heutigen Website und verschwinden beim Livegang.
     Dateien in /docs/ ablegen und hier relativ verlinken, z. B. '/docs/IGCH-Verhaltenskodex-v01.06.26.pdf'. */
  legal: [
    ['Verhaltenskodex', 'https://rokitzky.ch/assets/images/IGCH-Verhaltenskodex-v01.06.26.pdf'],
    ['Verhaltenskodex für Lieferanten', 'https://rokitzky.ch/assets/images/IGCH-Verhaltenskodex-f%C3%BCr-Lieferanten-v01.06.26.pdf'],
    ['Richtlinie für Whistleblower', 'https://rokitzky.ch/assets/images/IGCH-Whistleblower-Richtlinie-v01.06.26.pdf']
  ],

  social: [
    ['Instagram', 'https://www.instagram.com/w.rokitzky/'],
    ['LinkedIn', 'https://ch.linkedin.com/company/w-rokitzky-ag'],
    ['Facebook', 'https://www.facebook.com/RokitzkyAG/']
  ]
};
