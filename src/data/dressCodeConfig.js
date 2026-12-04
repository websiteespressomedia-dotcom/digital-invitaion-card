/*
  DRESS CODE CONFIGURATION

  Add or remove functions by adding/removing objects.
  No changes to DressCode.jsx or DressCode.css are required.

  look:    mehndi | haldi | wedding (decides the couple's outfit colours).
  title:   Colour theme shown above the function name.
  note:    One italic line under the name.
  men / women: [label, value] rows shown under "For Him" / "For Her".
*/

export const dressCodes = [
  {
    id: 'mehndi',
    label: 'Mehndi',
    look: 'mehndi',
    imageSrc: '/images/gallery/mehndi.png',
    title: 'Green & Gold',
    note: 'Playful, earthy and full of colour.',

    men: [
      ['Outfit', 'Emerald green embroidered kurta'],
      ['Bottom', 'Matching green trousers'],
      ['Footwear', 'Cream and gold mojaris'],
      ['Extras', 'Antique gold stole'],
    ],

    women: [
      ['Outfit', 'Sage green and gold embroidered lehenga'],
      ['Dupatta', 'Burnt orange'],
      ['Footwear', 'Gold juttis'],
      ['Jewellery', 'Emerald gold jewellery set'],
    ],
  },

  {
    id: 'haldi',
    label: 'Haldi',
    look: 'haldi',
    imageSrc: '/images/gallery/haldi.png',
    title: 'Sunshine Yellow & Pink',
    note: 'Wear yellow and white, and expect a little turmeric.',

    men: [
      ['Outfit', 'Yellow embroidered kurta'],
      ['Bottom', 'Cream churidar'],
      ['Footwear', 'Cream and gold mojaris'],
      ['Extras', 'Pink embroidered stole'],
    ],

    women: [
      ['Outfit', 'Bright yellow embroidered lehenga'],
      ['Dupatta', 'Yellow with pink border'],
      ['Footwear', 'Gold juttis'],
      ['Jewellery', 'Gold floral jewellery set'],
    ],
  },

  {
    id: 'wedding',
    label: 'Wedding',
    look: 'wedding',
    imageSrc: '/images/gallery/wedding.png',
    title: 'Peach & Gold',
    note: 'Formal and festive: dress for the main celebration.',

    men: [
      ['Outfit', 'Peach embroidered kurta with matching Nehru jacket'],
      ['Bottom', 'Cream churidar'],
      ['Footwear', 'Cream and gold mojaris'],
      ['Extras', 'Peach stole'],
    ],

    women: [
      ['Outfit', 'Peach embroidered lehenga'],
      ['Dupatta', 'Matching peach with gold detailing'],
      ['Footwear', 'Gold juttis'],
      ['Jewellery', 'Gold floral jewellery set'],
    ],
  },

  // FUTURE FUNCTION EXAMPLE:
  // Copy this object, edit its details and add it to the array.

  // {
  //   id: 'reception',
  //   label: 'Reception',
  //   title: 'Silver & Champagne',
  //   note: 'An elegant evening celebration.',
  //   men: [
  //     ['Outfit', 'Classic formal suit'],
  //     ['Bottom', 'Matching trousers'],
  //     ['Footwear', 'Formal shoes'],
  //   ],
  //   women: [
  //     ['Outfit', 'Elegant silver gown'],
  //     ['Dupatta', 'Optional'],
  //     ['Footwear', 'Silver heels'],
  //   ],
  // },
]