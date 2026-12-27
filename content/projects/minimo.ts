import { image } from '../../lib/image'
import type { Project } from '../types'

export const minimo: Project = {
  slug: 'minimo',
  title: 'MINIMO',
  description:
    'Exhibitions and projects by different artists in Hlynur Hallsson’s studio at Villa Minimo, Hannover, 1997–1999.',
  heading: 'VILLA MINIMO',
  thumbnail: image('/images/projects/minimo/0.jpg'),
  blocks: [
    {
      type: 'text',
      text: 'As I got the prize of the Kunstverein Hannover in 1997, a use of a studio called "Villa Minimo" in Hanover was included. I desided to use the studio as a exhibitionspace for different artists projects.',
    },
    {
      type: 'text',
      lang: 'de',
      text: 'Als ich den Preis des Kunstverein Hannover in 1997 bekommen habe war ein Teil davon die kostenlose nützung eines Atelierhauses "Villa Minimo" in Hannover für zwei Jahre. Ich habe mich entschieden dort austellungsprojekte mit verschieden Künstlern zu machen.',
    },
    {
      type: 'text',
      lang: 'is',
      text: 'Þegar ég hlaut verðlaun Kunstverein Hannover 1997 sem fólu meðal annars í sér afnot af vinnustofu í "Villa Minimo" í Hannover í tvö ár ákvað ég að nýta húsnæðið frekar til sýninga á hinum ýmsu myndlistarmönnum.',
    },
    { type: 'text', text: 'Liebigstrasse 32 A, D-30163 Hannover, Germany' },
    {
      type: 'list',
      title: 'ERÖFFNUNG - OPENEING - OPNUN',
      items: [
        'Douglas Gordon, Hlynur Hallsson, Petra Kaltenmorgen, Silke Schatz',
      ],
      footnote: '17. June -6. July 1997',
    },
    {
      type: 'list',
      title: 'CINQ FEMMES',
      items: [
        'Guðlaug Eiríksdóttir, Sabine Öllerer, Steinunn Helga Sigurðardóttir, Annett Weißenburger, Christiane Wetzel',
      ],
      footnote: '20. September - 5. October 1997',
    },
    {
      type: 'list',
      title: 'MANNEQUINS',
      items: [
        'James Carl, Carsten Greife, Piotr Komarnicki, Gunnar Kristinsson, Jürgen Witte',
      ],
      footnote: '18. October - 2. November 1997',
    },
    {
      type: 'list',
      title: 'DEPOT FÜR INTELLIGENZ',
      items: ['Dr. Pesta Sisters'],
      footnote: '23. November - 14. December 1997',
    },
    {
      type: 'list',
      title: 'A4',
      items: ['Group Exhibiton'],
      footnote: '18. January - 1. February 1998',
    },
    {
      type: 'list',
      title: 'PHOTO - BITTE',
      items: ['Marco Breuer, Jürgen Grewe, Helga von Häfen, Kai Wetzel'],
      footnote: '15.February - 1. March 1998',
    },
    {
      type: 'list',
      title: 'PERFORM',
      items: [
        'Ulrike Boldt, Carsten Greife, Hlynur Hallsson, Hildur Jónsdóttir, Piotr Komarnicki, Ómar Smári Kristinsson, Aenne Langhorst, Christiane Oppermann, Daniel Schürer, Eirún Sigurðardóttir, Roger Timmermann, Annamirl Weishäpl, Jürgen Witte',
      ],
      footnote: '27. June 1998',
    },
    {
      type: 'list',
      title: 'COMING AND GOING',
      items: ['Alexander Steig'],
      footnote: '29. June - 12. July 1998',
    },
    {
      type: 'list',
      title: 'ONE ON ONE',
      items: ['André Alder, Margrét Haraldsdóttir Blöndal'],
      footnote: '29. August - 13. September 1998',
    },
    {
      type: 'list',
      title: 'NUR ROT GEHT',
      items: [
        'Rolf Bläsing, Tobias Hoffmann, Elke Lückner, Stefanie Monecke, Sabine Öllerer, Lorenz Preuss',
      ],
      footnote: '6. -22. November 1998',
    },
    {
      type: 'list',
      title: 'THE IGLOO HAS LANDED',
      items: [
        'Ásmundur Ásmundsson, Erling Th. V. Klingenberg, Roman Signer, Magnús Sigurðarson, Morten Tilltz',
      ],
      footnote: '27. November - 13. December 1998',
    },
    {
      type: 'list',
      title: 'EVERYWHERE YOU WANT TO BE',
      items: ['Diana Todt, Michael Zwingmann'],
      footnote: '16. - 25. April 1999',
    },
  ],
}
