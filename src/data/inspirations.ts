import { media } from './media.js';
import type { Inspiration } from '../services/inspiration.js';

const unsplash = {
  licence: 'Unsplash',
  licenceUrl: 'https://unsplash.com/license',
};
const ccBySa = {
  licence: 'CC BY-SA 4.0',
  licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
};

export const inspirations: readonly [Inspiration, ...Inspiration[]] = [
  {
    id: 'lake',
    title: 'Where the lake begins',
    subject:
      'Paint the moment before a mist-covered lake gives up its shoreline. Let one stand of golden larches catch enough light to be seen twice.',
    palette: [
      { name: 'Pale linen', hex: '#E9E1D6' },
      { name: 'Lake mist', hex: '#B9C5CD' },
      { name: 'Larch gold', hex: '#B88745' },
      { name: 'Blue slate', hex: '#587079' },
      { name: 'Deep water', hex: '#293B41' },
    ],
    mood: 'Still, suspended and quietly expectant.',
    challenge:
      'Lose the horizon in at least half the composition. Give the reflection one crisp edge.',
    referenceImage: {
      ...media.lake,
      ...unsplash,
      credit: 'Katie Moum',
      sourceUrl: 'https://unsplash.com/photos/g_t8OBkFo_8',
      alt: 'Golden larches and a pale sky reflect in a still lake beneath a low ribbon of mist.',
    },
  },
  {
    id: 'walkway',
    title: 'The long way round',
    subject:
      'Follow a lone walker down a concrete passage. Let the paving stones and the balconies measure the distance between you.',
    palette: [
      { name: 'Winter sky', hex: '#DFE1DE' },
      { name: 'Zinc', hex: '#ABACAA' },
      { name: 'Paving', hex: '#7D7C77' },
      { name: 'Wet cement', hex: '#52524E' },
      { name: 'Coal', hex: '#252524' },
    ],
    mood: 'Remote, orderly and slightly oppressive.',
    challenge:
      'Set the vanishing point a little off-centre. Keep the figure smaller than your thumbnail.',
    referenceImage: {
      ...media.walkway,
      ...unsplash,
      credit: 'Barney Goodman',
      sourceUrl: 'https://unsplash.com/photos/0N0WRMH7Uhc',
      alt: 'A lone walker recedes along a paved concrete corridor with brutalist balconies above the right wall.',
    },
  },
  {
    id: 'portrait',
    title: 'A seam of light',
    subject:
      'Make a portrait in a dark room where one narrow stripe of light runs from the brow down to the collarbone.',
    palette: [
      { name: 'Bare light', hex: '#E5BA8F' },
      { name: 'Warm umber', hex: '#A1745C' },
      { name: 'Burnt clay', hex: '#67473B' },
      { name: 'Petrol', hex: '#233437' },
      { name: 'Near black', hex: '#101A1C' },
    ],
    mood: 'Private, alert and a little guarded.',
    challenge:
      'Draw the illuminated edge first. Let the unlit eye emerge from one change in value.',
    referenceImage: {
      ...media.portrait,
      ...unsplash,
      credit: 'El Guseinov',
      sourceUrl: 'https://unsplash.com/photos/8ukPkmUuSd8',
      alt: 'A slender band of warm light crosses the forehead, cheek and shoulder of a woman in a dark room.',
    },
  },
  {
    id: 'rain',
    title: 'For three seconds',
    subject:
      'Look straight down at a pedestrian crossing. For a moment, a group of strangers and their umbrellas fall into step.',
    palette: [
      { name: 'Road paint', hex: '#E8E3DB' },
      { name: 'Rain silver', hex: '#ACABB0' },
      { name: 'Slick asphalt', hex: '#424048' },
      { name: 'Umbrella ink', hex: '#202126' },
      { name: 'Camel coat', hex: '#9E7A57' },
    ],
    mood: 'Brief, choreographed and anonymous.',
    challenge:
      'Describe the whole scene with stripes and circles. Use a single warm mark to break the pattern.',
    referenceImage: {
      ...media.rain,
      ...unsplash,
      credit: 'rishi',
      sourceUrl: 'https://unsplash.com/photos/q43OMBo_9ik',
      alt: 'Seen from above, pedestrians with pale and dark umbrellas cross a rain-slick road in Tokyo.',
    },
  },
  {
    id: 'factory',
    title: 'A roof for the weeds',
    subject:
      'Study an abandoned warehouse where saplings interrupt the steel uprights and daylight enters through the broken roof.',
    palette: [
      { name: 'Skylight', hex: '#E6D9BF' },
      { name: 'Dry earth', hex: '#9D7352' },
      { name: 'Rust scale', hex: '#784735' },
      { name: 'New leaf', hex: '#62733D' },
      { name: 'Iron shadow', hex: '#292923' },
    ],
    mood: 'Weathered, warm and quietly tenacious.',
    challenge:
      'Build the structure from straight strokes. Give the plants all the curves.',
    referenceImage: {
      ...media.factory,
      ...unsplash,
      credit: 'Zoshua Colah',
      sourceUrl: 'https://unsplash.com/photos/abIlo-DccdE',
      alt: 'Saplings and ground plants grow between rusted steel columns beneath a damaged warehouse roof.',
    },
  },
  {
    id: 'oryx',
    title: 'Measured in hoofprints',
    subject:
      'Set a single oryx against the enormous dunes of the Namib. Notice how little detail its silhouette needs to give the landscape a scale.',
    palette: [
      { name: 'Dry sky', hex: '#D7E0E4' },
      { name: 'Salt pan', hex: '#C5BBA9' },
      { name: 'Dune crest', hex: '#CD8B57' },
      { name: 'Shadow sand', hex: '#816B58' },
      { name: 'Horns', hex: '#3D3029' },
    ],
    mood: 'Dry, expansive and alert.',
    challenge:
      'Use three uninterrupted bands of colour. Place the animal where two bands meet.',
    referenceImage: {
      ...media.oryx,
      ...ccBySa,
      credit: 'Buiobuione · resized',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Sossusvlei_with_Oryx.jpg',
      alt: 'A tiny oryx stands on a flat desert pan below layers of orange and shadowed dunes in Namibia.',
    },
  },
  {
    id: 'concrete',
    title: 'Concrete in the fog',
    subject:
      'A solitary brutalist tower emerges from dense morning fog. A single vermilion panel interrupts the grey.',
    palette: [
      { name: 'Chalk', hex: '#E8E5DC' },
      { name: 'Mist', hex: '#BFC6C3' },
      { name: 'Concrete', hex: '#858986' },
      { name: 'Charcoal', hex: '#343B3D' },
      { name: 'Vermilion', hex: '#C45032' },
    ],
    mood: 'Solitude, stillness and quiet tension.',
    challenge:
      'Leave half the composition empty. Use vermilion at just one point to draw the eye.',
    referenceImage: {
      ...media.concrete,
      credit: 'AI-generated study',
      alt: 'A cantilevered concrete tower with a vermilion panel stands above a bank of grey fog.',
    },
  },
  {
    id: 'citrus',
    title: 'An afternoon in halves',
    subject:
      'A blood orange, cut open on cobalt linen, catches the last hard light from a kitchen window.',
    palette: [
      { name: 'Pith', hex: '#F4DFC8' },
      { name: 'Blush', hex: '#E8AF9D' },
      { name: 'Rind', hex: '#E97C2B' },
      { name: 'Blood orange', hex: '#A52F3A' },
      { name: 'Cobalt', hex: '#263C91' },
    ],
    mood: 'Bright, intimate and a little restless.',
    challenge:
      'Repeat one curved shape three times, using a different scale and colour each time.',
    referenceImage: {
      ...media.citrus,
      credit: 'AI-generated study',
      alt: 'Halved blood oranges and an indigo glass cast hard shadows across blue linen.',
    },
  },
  {
    id: 'tide',
    title: 'The tide writes back',
    subject:
      'From above, the channels of a salt marsh resemble a hand-written letter slowly dissolving in water.',
    palette: [
      { name: 'Salt', hex: '#DDE0CD' },
      { name: 'Samphire', hex: '#A5AE82' },
      { name: 'Silt', hex: '#747C58' },
      { name: 'Peat', hex: '#414839' },
      { name: 'Channel', hex: '#446A73' },
    ],
    mood: 'Measured, expansive and quietly alive.',
    challenge:
      'Work from the edges inward. Let one unbroken line lead through the whole image.',
    referenceImage: {
      ...media.tide,
      credit: 'AI-generated study',
      alt: 'Branching tidal channels wind through a green and silver salt marsh seen from above.',
    },
  },
  {
    id: 'launderette',
    title: 'The late wash',
    subject:
      'An empty launderette stays lit after dark. The round washer doors double in the rain-streaked glass.',
    palette: [
      { name: 'Fluorescent', hex: '#EADBC6' },
      { name: 'Tube pink', hex: '#D88A9B' },
      { name: 'Sea glass', hex: '#83AD9D' },
      { name: 'Wet teal', hex: '#365F62' },
      { name: 'Asphalt', hex: '#20292D' },
    ],
    mood: 'Sleepless, tender and slightly unreal.',
    challenge:
      'Give the reflections sharper edges than the objects casting them.',
    referenceImage: {
      ...media.launderette,
      credit: 'AI-generated study',
      alt: 'Circular washing machine doors glow behind rain-streaked glass with pink and green reflections.',
    },
  },
  {
    id: 'orchard',
    title: 'An orchard in orbit',
    subject:
      'Arrange three pears and a pale stone as a tiny planetary system suspended in plum-coloured darkness.',
    palette: [
      { name: 'Moonstone', hex: '#E8DBBC' },
      { name: 'Pear skin', hex: '#B7A451' },
      { name: 'Amber', hex: '#CB834A' },
      { name: 'Olive', hex: '#6F7340' },
      { name: 'Plum', hex: '#382335' },
    ],
    mood: 'Playful, suspended and faintly uncanny.',
    challenge:
      'Make the smallest object feel the heaviest using only shadow and placement.',
    referenceImage: {
      ...media.orchard,
      credit: 'AI-generated study',
      alt: 'Pears and a small pale stone hang at different heights against deep plum velvet.',
    },
  },
  {
    id: 'paper',
    title: 'A mountain made of paper',
    subject:
      'Fold a few sheets of paper into a mountain range. Frame it close enough that the folds become ridgelines.',
    palette: [
      { name: 'Paper', hex: '#F2EBDD' },
      { name: 'Ice', hex: '#CDDCE4' },
      { name: 'Powder', hex: '#9DB8CA' },
      { name: 'Slate', hex: '#738B9D' },
      { name: 'Deep shade', hex: '#45586F' },
    ],
    mood: 'Crisp, fragile and improbably vast.',
    challenge:
      'Make the highest peak using a single fold. Let its shadow suggest the rest of the mountain.',
    referenceImage: {
      ...media.paper,
      credit: 'AI-generated study',
      alt: 'Cream and blue folded paper forms sharp peaks with deep blue-grey shadows between them.',
    },
  },
  {
    id: 'pool',
    title: 'After the last swim',
    subject:
      'At summer’s end, an empty outdoor pool holds a shallow puddle and the first handful of fallen leaves.',
    palette: [
      { name: 'Pool paint', hex: '#A2C8C3' },
      { name: 'Lane blue', hex: '#335D89' },
      { name: 'Dry concrete', hex: '#DDC8A5' },
      { name: 'Ochre', hex: '#B58B52' },
      { name: 'Leaf brown', hex: '#805141' },
    ],
    mood: 'Wistful, sun-faded and unhurried.',
    challenge:
      'Keep the geometry straight and spare. Give every irregular mark to a leaf or its reflection.',
    referenceImage: {
      ...media.pool,
      credit: 'AI-generated study',
      alt: 'Faded blue lane markings, brown leaves and a diagonal shadow cross the floor of a drained pool.',
    },
  },
  {
    id: 'ferns',
    title: 'A fern’s ghost',
    subject:
      'Build a botanical print around the pale impressions of fern fronds and the veins of a skeleton leaf.',
    palette: [
      { name: 'Bleached linen', hex: '#EDF0E8' },
      { name: 'Ghost blue', hex: '#B8D4DB' },
      { name: 'Cornflower', hex: '#789DB7' },
      { name: 'Prussian blue', hex: '#365D86' },
      { name: 'Ink', hex: '#172D51' },
    ],
    mood: 'Delicate, studious and a little haunted.',
    challenge:
      'Let two fronds overlap. Describe the overlap with just one midtone.',
    referenceImage: {
      ...media.ferns,
      credit: 'AI-generated study',
      alt: 'Pale fern fronds and translucent leaf veins appear on a textured indigo cyanotype.',
    },
  },
];
