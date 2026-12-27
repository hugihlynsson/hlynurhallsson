import { image } from '../../lib/image'
import type { Project } from '../types'

export const never: Project = {
  slug: 'never',
  title: 'NEVER',
  description:
    'Aldrei – Nie – Never, an exhibition of 18 artists in Reykjavík, Berlin and Akureyri curated by Hlynur Hallsson, 2004.',
  thumbnail: image('/images/projects/never/0.jpg'),
  blocks: [
    {
      type: 'columns',
      columns: [
        {
          lang: 'is',
          blocks: [
            { type: 'subtitle', text: 'ALDREI - NIE - NEVER' },
            {
              type: 'text',
              text: 'er ein sýning á þremur stöðum með 18 listamönnum. Hlynur Hallsson valdi listamennina sem að hans mati eru framúrskarandi og vinna á ólíkan hátt með hugmyndir og efni. Útkoman er ein samsýning sem fer fram á þremur stöðum: í Reykjavík, í Berlín og á Akureyri. Listamönnunum er blandað saman og sýna sex á hverjum stað.',
            },
          ],
        },
        {
          lang: 'de',
          blocks: [
            { type: 'subtitle', text: 'ALDREI - NIE - NEVER' },
            {
              type: 'text',
              text: 'ist eine Ausstellung an drei Orten von 18 Künstlern. Hlynur Hallsson wählte nach seiner Schätzung bedeutende Künstler, die jeweils nach ihrer persönlichen Arbeitsmethode Ideen und Material verarbeiteten. Das Resultat ist eine Kollektiv-Ausstellung, die an drei Orten stattfindet, und zwar in Reykjavík, Berlin und Akureyri.',
            },
          ],
        },
        {
          blocks: [
            { type: 'subtitle', text: 'ALDREI - NIE - NEVER' },
            {
              type: 'text',
              text: 'is an exhibition at three different locations featuring the works of 18 artists. Hlynur Hallsson selected the artists who, according to his appraisal, are outstanding and work independently and in different ways with their ideas and subjects. The outcome is a group exhibition to be held at three locations: Reykjavík, Berlin and Akureyri.',
            },
          ],
        },
      ],
    },
    {
      type: 'text',
      text: '**Nýlistasafnið, The Living Art Museum:** 14. ágúst - 12. september 2004',
    },
    {
      type: 'text',
      text: 'Laugavegur 26, IS-101 Reykjavík, tel. +354 5514350 [www.nylo.is](https://www.nylo.is/)',
    },
    {
      type: 'text',
      text: 'Opening saturday 14.08. at 16:00. Open wed.-sun. 14-18',
    },
    {
      type: 'text',
      text: 'Anne Berning, www.anneberning.de *1958 Weil, #Berlin\nKnut Eckstein *1958 Treysa, #Berlin\nJóna Hlíf Halldórsdóttir *1976 Reykjavík, #Akureyri\nJón Laxdal Halldórsson *1950 Akureyri, #Akureyri\nUlrike Schoeller *1967 Hannover, #Hannover\nMatten Vogel *1968 Hannover, #Berlin',
    },
    { type: 'text', text: '**Kuckei+Kuckei:** 25.09. - 6.11. 2004' },
    {
      type: 'text',
      text: 'Linienstrasse 158, D-10115 Berlin, tel. +49 (0)30 8834354 [www.kuckei-kuckei.de](https://www.kuckei-kuckei.de/)',
    },
    {
      type: 'text',
      text: 'Opening friday 24.09. at 19:00. Open tue.-fr. 11-18 & sat. 11-17',
    },
    {
      type: 'text',
      text: 'Ásmundur Ásmundsson www.this.is/ausgot *1971 Akureyri, #Amsterdam\nRolf Bier www.kultureflash.net/archive/76/priview.html *1960 Würzburg, #New York & Hannover\nMargrét H. Blöndal www.this.is/fyll/artists/maggab *1970, #Reykjavík\nRáðhildur Ingadóttir www.this.is/fyll/artists/radhildur *1959 Reykjavík, #Reykjavík\nHaraldur Jónsson www.this.is/comet *1961 Helsinki, #Reykjavík\nAlexander Steig [www.alexandersteig.de](http://www.alexandersteig.de/) *1968, #München & Hannover',
    },
    { type: 'text', text: '**Gallerí +:** 13.11.- 5.12. 2004' },
    { type: 'text', text: 'Brekkugata 35, IS-600 Akureyri, tel. +354 4627818' },
    {
      type: 'text',
      text: 'Opening saturday 13.11. at 16:00. Open sat.-sun. 14-17 and on appointment',
    },
    {
      type: 'text',
      text: 'Oliver van den Berg *1967 Essen, #Berlin\nÞóroddur Bjarnason www.thoroddur.com *1970 Reykjavík, #Reykjavík\nRagnar Kjartansson www.this.is/rassi *1976 Reykjavík, #Reykjavík\nGunnar Kristinsson *1966 Akureyri, #Berlin\nTumi Magnússon [www.tumimagnusson.com](https://www.tumimagnusson.com/) *1957 Reykjavík, #Reykjavík\nMagnús Sigurðarson www.this.is/fyll/artists/maggi *1966 Reykjavík, #Reykjavík & Miami',
    },
  ],
  sections: [
    {
      slug: 'never',
      label: 'NEVER',
      blocks: [
        { type: 'image', image: image('/images/projects/never/1.jpeg') },
        { type: 'image', image: image('/images/projects/never/2.jpeg') },
        {
          type: 'image',
          image: image('/images/projects/never/3.jpeg'),
          caption: 'Opening, Gallerí +, Akureyri 13.10.2004',
        },
        { type: 'image', image: image('/images/projects/never/4.jpeg') },
        {
          type: 'image',
          image: image('/images/projects/never/5.jpeg'),
          caption: 'Opening, Kuckei + Kuckei, Berlin 24.09.2004',
        },
        { type: 'image', image: image('/images/projects/never/6.jpeg') },
        {
          type: 'image',
          image: image('/images/projects/never/7.jpeg'),
          caption: 'Opening, The Living Art Museum, Reykjavík 14.08.2004',
        },
        { type: 'image', image: image('/images/projects/never/8.jpeg') },
      ],
    },
    {
      slug: 'berning',
      label: 'BERNING',
      blocks: [
        {
          type: 'image',
          image: image('/images/projects/never/berning/1.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/berning/2.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/berning/3.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/berning/4.jpeg'),
        },
      ],
    },
    {
      slug: 'eckstein',
      label: 'ECKSTEIN',
      blocks: [
        {
          type: 'image',
          image: image('/images/projects/never/eckstein/1.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/eckstein/2.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/eckstein/3.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/eckstein/4.jpeg'),
        },
      ],
    },
    {
      slug: 'jonahlif',
      label: 'JÓNA HLÍF',
      blocks: [
        {
          type: 'image',
          image: image('/images/projects/never/jonahlif/1.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/jonahlif/2.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/jonahlif/3.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/jonahlif/4.jpeg'),
        },
      ],
    },
    {
      slug: 'jonlaxdal',
      label: 'JÓN LAXDAL',
      blocks: [
        {
          type: 'image',
          image: image('/images/projects/never/jonlaxdal/1.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/jonlaxdal/2.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/jonlaxdal/3.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/jonlaxdal/4.jpeg'),
        },
      ],
    },
    {
      slug: 'schoeller',
      label: 'SCHOELLER',
      blocks: [
        {
          type: 'image',
          image: image('/images/projects/never/schoeller/1.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/schoeller/2.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/schoeller/3.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/schoeller/4.jpeg'),
        },
      ],
    },
    {
      slug: 'vogel',
      label: 'VOGEL',
      blocks: [
        { type: 'image', image: image('/images/projects/never/vogel/1.jpeg') },
        { type: 'image', image: image('/images/projects/never/vogel/2.jpeg') },
        { type: 'image', image: image('/images/projects/never/vogel/3.jpeg') },
        { type: 'image', image: image('/images/projects/never/vogel/4.jpeg') },
      ],
    },
    {
      slug: 'asmundur',
      label: 'ÁSMUNDUR',
      blocks: [
        {
          type: 'image',
          image: image('/images/projects/never/asmundur/1.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/asmundur/2.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/asmundur/3.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/asmundur/4.jpeg'),
        },
      ],
    },
    {
      slug: 'bier',
      label: 'BIER',
      blocks: [
        { type: 'image', image: image('/images/projects/never/bier/1.jpeg') },
        { type: 'image', image: image('/images/projects/never/bier/2.jpeg') },
        { type: 'image', image: image('/images/projects/never/bier/3.jpeg') },
        { type: 'image', image: image('/images/projects/never/bier/4.jpeg') },
      ],
    },
    {
      slug: 'margret',
      label: 'MARGRÉT',
      blocks: [
        {
          type: 'image',
          image: image('/images/projects/never/margret/1.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/margret/2.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/margret/3.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/margret/4.jpeg'),
        },
      ],
    },
    {
      slug: 'radhildur',
      label: 'RÁÐHILDUR',
      blocks: [
        {
          type: 'image',
          image: image('/images/projects/never/radhildur/1.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/radhildur/2.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/radhildur/3.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/radhildur/4.jpeg'),
        },
      ],
    },
    {
      slug: 'haraldur',
      label: 'HARALDUR',
      blocks: [
        {
          type: 'image',
          image: image('/images/projects/never/haraldur/1.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/haraldur/2.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/haraldur/3.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/haraldur/4.jpeg'),
        },
      ],
    },
    {
      slug: 'steig',
      label: 'STEIG',
      blocks: [
        { type: 'image', image: image('/images/projects/never/steig/1.jpeg') },
        { type: 'image', image: image('/images/projects/never/steig/2.jpeg') },
        { type: 'image', image: image('/images/projects/never/steig/3.jpeg') },
        { type: 'image', image: image('/images/projects/never/steig/4.jpeg') },
      ],
    },
    {
      slug: 'vdberg',
      label: 'V. D. BERG',
      blocks: [
        { type: 'image', image: image('/images/projects/never/vdberg/1.jpeg') },
        { type: 'image', image: image('/images/projects/never/vdberg/2.jpeg') },
        { type: 'image', image: image('/images/projects/never/vdberg/3.jpeg') },
        { type: 'image', image: image('/images/projects/never/vdberg/4.jpeg') },
      ],
    },
    {
      slug: 'toroddur',
      label: 'ÞÓRODDUR',
      blocks: [
        {
          type: 'image',
          image: image('/images/projects/never/toroddur/1.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/toroddur/2.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/toroddur/3.jpeg'),
        },
        {
          type: 'image',
          image: image('/images/projects/never/toroddur/4.jpeg'),
        },
      ],
    },
    {
      slug: 'ragnar',
      label: 'RAGNAR',
      blocks: [
        { type: 'image', image: image('/images/projects/never/ragnar/1.jpeg') },
        { type: 'image', image: image('/images/projects/never/ragnar/2.jpeg') },
        { type: 'image', image: image('/images/projects/never/ragnar/3.jpeg') },
        { type: 'image', image: image('/images/projects/never/ragnar/4.jpeg') },
      ],
    },
    {
      slug: 'gunnar',
      label: 'GUNNAR',
      blocks: [
        { type: 'image', image: image('/images/projects/never/gunnar/1.jpeg') },
        { type: 'image', image: image('/images/projects/never/gunnar/2.jpeg') },
        { type: 'image', image: image('/images/projects/never/gunnar/3.jpeg') },
        { type: 'image', image: image('/images/projects/never/gunnar/4.jpeg') },
      ],
    },
    {
      slug: 'tumi',
      label: 'TUMI',
      blocks: [
        { type: 'image', image: image('/images/projects/never/tumi/1.jpeg') },
        { type: 'image', image: image('/images/projects/never/tumi/2.jpeg') },
        { type: 'image', image: image('/images/projects/never/tumi/3.jpeg') },
        { type: 'image', image: image('/images/projects/never/tumi/4.jpeg') },
      ],
    },
    {
      slug: 'magnus',
      label: 'MAGNÚS',
      blocks: [
        { type: 'image', image: image('/images/projects/never/magnus/1.jpeg') },
        { type: 'image', image: image('/images/projects/never/magnus/2.jpeg') },
        { type: 'image', image: image('/images/projects/never/magnus/3.jpeg') },
        { type: 'image', image: image('/images/projects/never/magnus/4.jpeg') },
      ],
    },
  ],
}
