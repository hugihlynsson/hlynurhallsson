import { image } from '../../lib/image'
import type { Project } from '../types'

export const pile: Project = {
  slug: 'pile',
  title: 'PILE',
  description:
    'Bingur – Haufen – Pile, eight artists building on each other’s work in Hlynur Hallsson’s studio at Barkenhoff, Worpswede, 2002.',
  heading: 'BINGUR - HAUFEN - PILE',
  thumbnail: image('/images/projects/pile/0.gif'),
  hero: image('/images/projects/pile/0.gif'),
  blocks: [
    {
      type: 'text',
      lang: 'de',
      text: 'ist ein Ausstellungsprojekt des isländischen Künstlers Hlynur Hallsson, der zurzeit als Stipendiat der Künstlerhäuser Worpswede auf dem Barkenhoff arbeitet. Während seines Aufenthaltes hier lädt er insgesamt 8 internationale Künstler - jeweils 2 zur gleichen Zeit - ein, in seinem Atelier eine Arbeit zu realisieren. Die Arbeiten verbleiben dann im Atelier, sodass die folgenden Künstler darauf aufbauen bzw. reagieren können. Untereinander kennen sich diese Künstler noch nicht, alle arbeiten jedoch konzeptuell in je unterschiedlicher Art und Weise. Die Idee des Projektes ist, dass die Künstler sowohl mit ihren Arbeiten als auch persönlich einen Dialog führen können. bingur – haufen – pile beginnt mit der Ausstellungseröffnung am Samstag, den 9.3. um 16.00 Uhr und läuft bis Ende Juni.',
    },
    {
      type: 'text',
      lang: 'de',
      text: 'Projekt von Hlynur Hallsson in Zusammenarbeit mit den Künstlerhäusern Worpswede',
    },
    {
      type: 'text',
      text: '**Eröffnung** am Samstag, 9. März um 16 Uhr\nOpening on saturday, march 9th. 2002 at 16.00\nRolf Bier (Berlin/Hannover) + Eva Maria Kollischan (Münster)',
    },
    {
      type: 'text',
      text: '**Eröffnung** am Samstag, 27. April um 16 Uhr\nOpening on saturday, april 27th. 2002 at 16.00\nKaj Nyborg (København) + Silke Wagner (Frankfurt a. M.)',
    },
    {
      type: 'text',
      text: '**Eröffnung** am Samstag, 11. Mai um 16 Uhr\nOpening on saturday, may 11th. 2002 at 16.00\nLaura Horelli (Helsinki/Berlin) + Matten Vogel (Berlin)',
    },
    {
      type: 'text',
      text: '**Eröffnung** am Samstag, 15. Juni um 16 Uhr\nOpening on saturday, june 15th. 2002 at 16.00\nJames Carl (Toronto) + Gunnhildur Hauksdóttir (Reykjavík)',
    },
    {
      type: 'text',
      lang: 'de',
      text: 'Geöffnet ist die Ausstellung nach Vereinbarung',
    },
    { type: 'text', text: 'Hlynur Hallsson Tel. 04792 2816 hallsson@gmx.net' },
    {
      type: 'text',
      text: 'Barkenhoff - Atelier 4\nOstendorfer Str. 10\nD-27726 Worpswede\nTel: +49 (0)4792 2816\nE-mail: hallsson@gmx.net',
    },
  ],
  sections: [
    {
      slug: 'opening1',
      label: 'OPENING 1',
      blocks: [
        { type: 'image', image: image('/images/projects/pile/opening1/1.gif') },
        {
          type: 'image',
          image: image('/images/projects/pile/opening1/2.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/pile/opening1/3.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/pile/opening1/4.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/pile/opening1/5.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/pile/opening1/6.jpeg'),
        },
      ],
    },
    {
      slug: 'opening2',
      label: 'OPENING 2',
      blocks: [
        {
          type: 'image',
          image: image('/images/projects/pile/opening2/1.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/pile/opening2/2.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/pile/opening2/3.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/pile/opening2/4.jpeg'),
        },
      ],
    },
    {
      slug: 'opening3',
      label: 'OPENING 3',
      blocks: [
        {
          type: 'image',
          image: image('/images/projects/pile/opening3/1.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/pile/opening3/2.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/pile/opening3/3.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/pile/opening3/4.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/pile/opening3/5.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/pile/opening3/6.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/pile/opening3/7.jpeg'),
        },
      ],
    },
    {
      slug: 'opening4',
      label: 'OPENING 4',
      blocks: [
        {
          type: 'image',
          image: image('/images/projects/pile/opening4/1.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/pile/opening4/2.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/pile/opening4/3.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/pile/opening4/4.jpeg'),
        },
      ],
    },
    {
      slug: 'rolfbier-cv',
      label: 'ROLF BIER CV',
      blocks: [
        { type: 'title', text: 'ROLF BIER' },
        {
          type: 'text',
          text: '*1960 in Würzburg, lives and works in Hannover and Berlin',
        },
        {
          type: 'text',
          text: 'Education / study visits\n1980-87 Hochschule für Bildende Künste in Braunschweig\n1987 Chelsea School of Art London\n1994 Cité Internationale des Arts Paris\n1995 Villa Massimo Rom\n1996 Otto-Dix-Preis Gera\n2001 Stipendium des Kunstfonds e.V. Bonn',
        },
        {
          type: 'text',
          text: 'Einzelausstellungen (Auswahl) - Selected Solo Exhibitions\n2002 „Die andere Seite", Kunstmuseum Heidenheim\n2001 „miracle deposit", Kunstverein Friedrichshafen\n2000 „Aufmaß am Netz" Zehntschaune Freden\n1999 „nonstop carriers/Budapest replica", Galerie Knoll, Budapest\n„Kristallzimmer", Galerie Klaus Fischer und Runge, Berlin\n„Relational Panorama", Kunstverein Hannover\n1998 „Skulpturen", Junge Kunst e.V., Wolfsburg\n„Vier Stücke für eine Wohnung", Kunstraum Wohnraum, Hannover\n„nonstop carriers", Skulpturen, Galerie Hans Knoll, Wien\n1996 „Spielraum und Siedlung", Galerie Duppel, Stuttgart\nKunstverein Braunschweig',
        },
        {
          type: 'text',
          text: 'Gruppenausstellungen (Auswahl) - Selected Group Exhibitions\n2002 „Ding", Galerie Eugen Lendl, Graz\n2001 „Fotografierte Bilder", Museum Bochum\n„Milano - Europa 2001", Palazzo della Triennale, Milano\n2000 „Happy birthday Johannes", Gutenbergpavillion Mainz\n1999 „Zusammenhängen", Galerie Klaus Fischer, Berlin\n„S/W und Farbe - Fotografien", Museum Bochum\n1998 „Skulpturen", Prima Kunst, Kiel\n1997 „Was ist" Zeughaus Wismar, Kunsthalle Rostock\n1996 „Wiedersehen", Kunstverein Hannover\n„Fishing for shapes?", Projektraum, Hannover und Künstlerhaus Bethanien, Berlin',
        },
      ],
    },
    {
      slug: 'kollischan-cv',
      label: 'KOLLISCHAN CV',
      blocks: [
        { type: 'title', text: 'EVA-MARIA KOLLISCHAN' },
        { type: 'text', text: '*1966 in Nürnberg, lives and works in Münster' },
        {
          type: 'text',
          text: 'Education / study visits\n1988-89 Kommunikationsdesign, FH-Nürnberg, Diplom\n1993-98 Freie Kunst, Kunstakademie München und Kunstakademie Münster bei Ulrich Erben\n1998 Meisterschüler\n1999 Reisestipendium, Stockholm\n2000 Arbeitsstipendium der Stiftung Kunst und Kultur NRW\nseit 1999 Mitarbeit im Förderverein Aktuelle Kunst, Münster\nseit 2001 Lehrauftrag am Institut für Kunstpädagogik, Goethe-Universität Frankfurt',
        },
        {
          type: 'text',
          text: 'Einzelausstellungen (Auswahl) - Selected Solo Exhibitions\n2001 "Symbolfoto", Theaterfoyer, Münster\n2000 "eine Tür, die sich von alleine öffnet, ab und zu", Münster. Licht-Installation, VIP-Lounge, der DSGV-Finanzgruppe, EXPO 2000, Hannover\n1999 "New York City", Cuba-Foyer, Münster\n1996 "ICH WEIß WOHL", Pavillon der Galerie Annelie Brusten, Wuppertal',
        },
        {
          type: 'text',
          text: 'Gruppenausstellungen (Auswahl) - Selected Group Exhibitions\n2001 "sol over Dejbjerg", Skjern-Egvad Museum, Dänemark\n"believe", Westfälischer Kunstverein, Münster\n"Stille", Künstlerhaus Dortmund\n1995 Galerie Münsterland, Emsdetten (K)\n2000 "Schnitt 2000", Kunstverein Düsseldorf (K)\nKulturserver/home/Einkaufspassage, Hannover\n"Puddels", Tokyo, Aomori, NRW " Austauschprojekt mit Japan\n1999 "Lichteinfall", Simultanhalle, Köln\n1998 "Meisterschüler in westfälischen Schlössern", Schloss Brake, Lemgo\n1997 "Ida-Gerhardi-Preis" "Ausstellung, Städt. Galerie Lüdenscheid\n"Wasser im Garten und auf dem Balkon", Prima Kunst, Kiel\n"OUTPOST", Stadtraum Münster (K)\n1996 "unterwegs", Kunstverein Krefeld\n"Transparenzen", Produzentengalerie, Kassel',
        },
      ],
    },
    {
      slug: 'wagner-cv',
      label: 'WAGNER CV',
      blocks: [
        { type: 'title', text: 'SILKE WAGNER' },
        { type: 'text', text: '*1968, works and lives in Frankfurt a. M.' },
        {
          type: 'text',
          text: 'Selected Solo Exhibitions - Einzelausstellungen (Auswahl)',
        },
        {
          type: 'text',
          text: '2001 Meyer Riegger Galerie, Karlsruhe\n"Volxhochschule", mit Meike Schmidt-Gleim und Marius Babias, Salzburger Kunstverein, Salzburg',
        },
        {
          type: 'text',
          text: '1999 "Drehbücher", Galerie Meyer Riegger, Karlsruhe',
        },
        {
          type: 'text',
          text: '1998 "7 Vorträge, ein Bild, ein Auditorium", Ausstellungsraum der Universitätsbibliothek Frankfurt',
        },
        {
          type: 'text',
          text: 'Selected Group Exhibitions - Gruppenausstellungen (Auswahl)',
        },
        {
          type: 'text',
          text: '2001 "Plug-In. Einheit und Mobilität", Westfälisches Landesmuseum Münster\n"Angst", Kokerei Zollverein Zeitgenössische Kunst und Kritik, Essen\n"Frankfurter Positionen", Frankfurt',
        },
        {
          type: 'text',
          text: '2000 "Flexibilitätsversuche", Museum Fridericianum, Kassel',
        },
        {
          type: 'text',
          text: '1999 "HOME & AWAY", Kunstverein Hannover\n"German Open", Kunstmuseum Wolfsburg',
        },
      ],
    },
    {
      slug: 'kajnyborg-cv',
      label: 'KEJ NYBORG CV',
      blocks: [
        { type: 'title', text: 'KAJ NYBORG' },
        {
          type: 'text',
          text: '*1963 in Aalborg, lives and works in Copenhagen',
        },
        {
          type: 'text',
          text: 'Education / study visits\n1988-90 Kunstakadamie Düsseldorf / Studies by Proff. Gotthard Graubner / DAAD- stipendium\n1982-87 School of Arts and Crafts, Kolding, Denmark\n1995-96 Schloss Ringenberg ATELIERZENTRUM, Hamminkeln, Germany',
        },
        {
          type: 'text',
          text: 'Einzelausstellungen (Auswahl) - Selected Solo Exhibitions\n2001 sight / site - skulptural hybrid Nygaardsvej 22, Copenhagen\nMuseum of Contemporary Art, / installation "CUT", Roskilde (DK)\n2000 Galleri Søren Houmann / installation "SAD OWLS GO INTO FREEFALL", Copenhagen\nGUK-Exhibition Place / Selfoss (IS), Lejre (DK), Hannover\nWINDOW SPACE, Installation "Sleep out - Sleep in", Copenhagen\n1999 Galleri Søren Houmann / Installation "Isolat", Copenhagen\n1998 North-Udstillingssted / Installation "subterranean panorama", Copenhagen\n1997 Stalke Galleri / Installation "U.T.", Copenhagen\nHorsens Kunstmuseum / "WHITE NOISE", Horsen (DK)',
        },
        {
          type: 'text',
          text: 'Gruppenausstellungen (Auswahl) - Selected Group Exhibitions\n2002 STALKE GALLERY, Copenhagen\n2001 CAMP, Lejre (DK)\n2000 North-Udstillingssted / "Picture this", fotografi, Copenhagen\nGalleri Søren Houmann / SCRATCH, Copenhagen\n1999 North-Udstillingssted / "Originaler", Copenhagen\n24h deluxe / room veronique hubert - Hotel Scribe, Paris (F)\n1998 Stalke Galleri / 1987-1997 - Jacobi, Eliasson, Heinzmann, Koch, Strøm, Pernice\n1997 OVERGADEN / "PINPOINT" - Franke, Zoderer, Saffer, Bernardini, Copenhagen\nNikolaj Kirke / "Tryk til tiden", arr. Den Danske Radeerforening, Copenhagen\n1996 Charlottenborgs Efterårsudstilling, Copenhagen\n1995 Stalke Galleri / "Status 1", Copenhagen',
        },
      ],
    },
    {
      slug: 'vogel-cv',
      label: 'VOGEL CV',
      blocks: [
        { type: 'title', text: 'MATTEN VOGEL' },
        { type: 'text', text: '*1965 in Hannover, lives and works in Berlin' },
        { type: 'text', text: '1994 Meisterschüler HdK Berlin' },
        {
          type: 'text',
          text: 'Einzelausstellungen (Auswahl) - Selected Solo Exhibitions',
        },
        {
          type: 'text',
          text: '2002 „zensiert von...", Kuckei + Kuckei, Berlin',
        },
        {
          type: 'text',
          text: '2000 „Matten Vogel", Junge Kunst e.V., Wolfsburg\n"Sicherheitskonzept", Kuckei + Kuckei, Berlin',
        },
        {
          type: 'text',
          text: 'Gruppenausstellungen (Auswahl) - Selected Group Exhibitions',
        },
        {
          type: 'text',
          text: '2002 „Berlin - neue Kunststadt", Opera Paese, Rom',
        },
        {
          type: 'text',
          text: '2001 „dem- nächst. de", paul. Galerie, Bremerhaven\n"8 Trienale Kleinplastik", Fellbach\n"Ein Treppenhaus für die Kunst", Kulturministerium Hannover\n"Landschaftsmalerei", Landesmuseum Oldenburg',
        },
      ],
    },
    {
      slug: 'horelli-cv',
      label: 'HORELLI CV',
      blocks: [
        { type: 'title', text: 'LAURA HORELLI' },
        {
          type: 'text',
          text: '*1976 Helsinki, Finland, lives and works in Berlin, Frankfurt and Helsinki',
        },
        {
          type: 'text',
          text: '1995-2000 Academy of Fine Arts Helsinki, Department of Time and Space\n1997-2002 Städelschule, Frankfurt a.M., Klasse Thomas Bayrle',
        },
        {
          type: 'text',
          text: 'Grants\n2001 Finnish Culture Fund, FRAME - Finnish Fund for Art Exchange, Finnish Arts Council\n2000 Helsinki City Culture and Library Board,\nFRAME - Finnish Fund for Art Exchange, AIAV Japan',
        },
        {
          type: 'text',
          text: "Ausstellungen (Auswahl) - Selectad Exhibitions\n2002 Germinations 13, Bialystok, Poland / Site Gallery, Sheffield, UK\n2001 Galerie Barbara Weiss, Berlin / Neue Welt, Frankfurter Kunstverein, Frankfurt a.M.\nPlateau of Mankind, La Biennale di Venezia, 49. Esposizione Internazionale d'Arte, Venice\nArbeit Essen Angst, Kokerei Zollverein, Essen\nFrankfurter Positionen, a project in public spaces, BHF-Stiftung, Frankfurt a.M.\nArs01, Kiasma, Helsinki\n2000 Artists-in-Residence, AIAV gallery, Yamaguchi, Japan\n1999 Cities on the Move, Kiasma, Helsinki\n1998 Stuttgart 17.7.1956 - Salem (Wis)\nUSA 3.3.1977, Portikus, Frankfurt a.M.",
        },
      ],
    },
    {
      slug: 'gunnhildur-cv',
      label: 'GUNNHILDUR CV',
      blocks: [
        { type: 'title', text: 'GUNNHILDUR HAUKSDÓTTIR' },
        {
          type: 'text',
          text: '*1972 in Reykjavík, lives and works in Reykjavík, Iceland',
        },
        {
          type: 'text',
          text: '1998-2001 The Icelandic Academy of the Arts, multimedia department. Reykjavik\n1994-1998 Fjölbrautarskólinn í Breiðholti. Junior College, art line. Reykjavik',
        },
        {
          type: 'text',
          text: 'Einzelausstellungen (Auswahl) - Selected Solo Exhibitions\n2002 Westside Reykjavik. Artist on the Corner. "Daughters of Earth", Reykjavik\n2001 Gallery Nema Hvað. „Naturechildren", installation. Reykjavik\n1999 Gallery Nema Hvað. "Conversation of love", with Ragnar Kjartansson, Reykjavik',
        },
        {
          type: 'text',
          text: 'Gruppenausstellungen (Auswahl) - Selected Group Exhibitions\n2001 Skaftfell, Seyðisfjörður, (IS).\n2001 Slunkaríki. The Battle of Good and Evil / "The Tiger and The Polar bear". Ísafjörður (IS)',
        },
        {
          type: 'text',
          text: 'Performances and Happenings\n2002 Reykjavik Art Museum "Group Performance", Reykjavik\n2001 The Living Art museum. Performance and video: "A dog carrying rocks", Reykjavik\n2000 Yellow House, happening; „Indian dance and a bonfire", Reykjavik\nYellow House, IETM Conference. Performance, "The Haunted House" Reykjavik',
        },
      ],
    },
    {
      slug: 'jamescarl-cv',
      label: 'JAMES CARL CV',
      blocks: [
        { type: 'title', text: 'JAMES CARL' },
        { type: 'text', text: '*1960 in Montreal, lives in Toronto' },
        {
          type: 'text',
          text: '1996 MFA, Rutgers University, New Jersey\n1995 &1990 Diplomas, Central Academy of Fine Art, Beijing\n1992 BA Honors, McGill University, Montreal\n1983 BFA, University of Victoria, British Columbia',
        },
        {
          type: 'text',
          text: 'Neuliche Einzelausstellungen - Recent Solo Exhibitions\n2002 Pathogen, Contemporary Art Gallery, Vancouver\n1999 Work, Galerie Haus Schneider, Karlsruhe, Germany\n1998 Galerie Clark, Montréal\nStock, Art Metropole, Toronto\n1997 Fountain, Toronto Sculpture Garden, Toronto\n1996 Still Life, Paul Petro, Toronto\nOut of Service, Civic Square, New Brunswick, NJ',
        },
        {
          type: 'text',
          text: "Gruppenausstellungen (Auswahl) - Selected Group Exhibitions\n2002 Provisional Worlds, Art Gallery of Ontario, Toronto\n2001 Promises, Contemporary Art Gallery, Vancouver\nForever, Embassy of Canada, Beijing\nFirst Light, Bellevue Art Museum, WA\n2000 Minmal Pop, Traywick Gallery, Berkeley, CA\nMinutia, SECCA, North Carolina\nClimbing the Walls, Robert Birch Gallery, Toronto\n1999 New Urban Sculpture, New York Public Art Fund Commission\nSpatial Interest, Workspace, New York\nSummit, Galerie 5020, Salzburg\nEitthvað - Etwas - Something, Kunstverein Hannover\nI'm the Boss of Myself, Sara Meltzer, New York\n1997 Wrong Place, Right Time, Double Pleasure, New York\nFace Value, PS 122, New York\nVague Pop Part One, View Room, New York\n1996 Limousine, Free Parking, Toronto\nMGSA Group Show, 420 West Broadway, New York",
        },
      ],
    },
  ],
}
