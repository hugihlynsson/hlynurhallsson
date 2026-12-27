import { image } from '../../lib/image'
import type { Project } from '../types'

export const bigInJapan: Project = {
  slug: 'biginjapan',
  title: 'BIG IN JAPAN',
  description:
    'Big in Japan, an exhibition with six artists curated by Hlynur Hallsson at Sojo Gallery, Kumamoto, 2005.',
  heading: 'BIG IN JAPAN',
  thumbnail: image('/images/projects/biginjapan/1.jpeg'),
  blocks: [
    {
      type: 'text',
      text: 'I asked six artist who had already been in Japan to do a small work that I could exhibit in the Sojo Gallery in Kumamoto. These were all exhibiting or studying in Japan but this was my first time here. The exhibition BIG IN JAPAN is a part of my contribution for the exhibition PASSAGAES TO OLYMP. The artists taking part in this work are from Germany, Korea and Iceland: Daniel Behrendt, Thóroddur Bjarnason, Eva Maria Kollischan, Ulrike Schoeller, Kwanho Yuh and Michael Zwingmann.',
    },
    {
      type: 'list',
      title: 'Curated by Hlynur Hallsson',
      items: [
        'Daniel Behrendt "Liebe" (Love), 2005',
        'Thoroddur Bjarnason "Enron On Kawara" 2004',
        'Eva-Maria Kollischan o.T., 2005',
        'Ulrike Schoeller "Kuppel Nr. 16" (Dome Nr. 16), 2005',
        'Kwanho Yuh o.T., 2005',
        'Michael Zwingmann "Yama", 2005',
      ],
    },
    { type: 'image', image: image('/images/projects/biginjapan/1.jpeg') },
    {
      type: 'image',
      image: image('/images/projects/biginjapan/2.jpeg'),
      caption: 'Kwanho Yuh o.T., 2005',
    },
    {
      type: 'image',
      image: image('/images/projects/biginjapan/3.jpeg'),
      caption: 'Ulrike Schoeller "Kuppel Nr. 16" (Dome Nr. 16), 2005',
    },
    {
      type: 'image',
      image: image('/images/projects/biginjapan/4.jpeg'),
      caption: 'Michael Zwingmann "Yama", 2005',
    },
    {
      type: 'image',
      image: image('/images/projects/biginjapan/5.jpeg'),
      caption: 'Thoroddur Bjarnason "Enron On Kawara" 2004',
    },
    {
      type: 'image',
      image: image('/images/projects/biginjapan/6.jpeg'),
      caption: 'Daniel Behrendt "Liebe" (Love), 2005',
    },
    {
      type: 'image',
      image: image('/images/projects/biginjapan/7.jpeg'),
      caption: 'Eva-Maria Kollischan o.T., 2005',
    },
    { type: 'image', image: image('/images/projects/biginjapan/8.jpeg') },
  ],
}
