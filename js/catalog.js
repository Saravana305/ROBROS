/* =========================================
   Robros Industries — Product Catalogue
   Shared demo catalogue for the storefront.
   Prices are indicative (INR) for demo use.
   ========================================= */

(function () {
  'use strict';

  window.ROBROS_CATALOG = {
    /* ---------------- Household Division ---------------- */
    'bleaching-powder': {
      name: 'Bleaching Powder',
      category: 'Household',
      image: 'assets/images/Bleaching Powder.png',
      desc: 'Chlorine-based bleaching and disinfecting powder for whitening fabrics and sanitising household surfaces.',
      moq: 6,
      variants: [
        { label: '500 g', mrp: 60, wholesale: 48 },
        { label: '1 Kg', mrp: 110, wholesale: 88 },
        { label: '5 Kg', mrp: 480, wholesale: 385 }
      ]
    },
    'blueron-bluing-powder': {
      name: 'Blueron Bluing Powder',
      category: 'Household',
      image: 'assets/images/Blueron Bluing Powder (Sparking Whiteness).png',
      desc: 'Optical whitening powder that gives washed whites a fresh, bright finish after every wash.',
      moq: 6,
      variants: [
        { label: '100 g', mrp: 45, wholesale: 36 },
        { label: '250 g', mrp: 95, wholesale: 78 },
        { label: '500 g', mrp: 170, wholesale: 140 }
      ]
    },
    'blueron': {
      name: 'Blueron',
      category: 'Household',
      image: 'assets/images/Blueron.png',
      desc: 'Liquid fabric bluing that neutralises yellowing and keeps white clothes looking new for longer.',
      moq: 6,
      variants: [
        { label: '500 ml', mrp: 95, wholesale: 78 },
        { label: '1 L', mrp: 170, wholesale: 140 },
        { label: '5 L', mrp: 780, wholesale: 640 }
      ]
    },
    'launstar': {
      name: 'Launstar',
      category: 'Household',
      image: 'assets/images/Launstar.png',
      desc: 'Ready-to-use laundry starch that gives shirts, saris and cottons a crisp, smooth finish.',
      moq: 6,
      variants: [
        { label: '500 ml', mrp: 110, wholesale: 90 },
        { label: '1 L', mrp: 200, wholesale: 164 },
        { label: '5 L', mrp: 920, wholesale: 755 }
      ]
    },
    'washing-soda': {
      name: 'Washing Soda',
      category: 'Household',
      image: 'assets/images/Washing Soda.png',
      desc: 'Heavy-duty sodium carbonate for laundry, degreasing and general household cleaning.',
      moq: 6,
      variants: [
        { label: '500 g', mrp: 45, wholesale: 36 },
        { label: '1 Kg', mrp: 80, wholesale: 64 },
        { label: '5 Kg', mrp: 360, wholesale: 288 }
      ]
    },
    'caustic-soda': {
      name: 'Caustic Soda',
      category: 'Chemical',
      image: 'assets/images/Caustic Soda.png',
      desc: 'Strong alkaline cleaner for drains, tough grease and industrial cleaning applications. Handle with care.',
      moq: 6,
      variants: [
        { label: '500 g', mrp: 70, wholesale: 58 },
        { label: '1 Kg', mrp: 130, wholesale: 108 },
        { label: '5 Kg', mrp: 600, wholesale: 495 }
      ]
    },
    'premier-toilet-cleaner': {
      name: 'Premier Toilet Cleaner',
      category: 'Household',
      image: 'assets/images/Premier Toilet Cleaner.png',
      desc: 'Thick disinfectant toilet cleaner that removes stains, scale and odour for a hygienic bowl.',
      moq: 6,
      variants: [
        { label: '500 ml', mrp: 120, wholesale: 98 },
        { label: '1 L', mrp: 220, wholesale: 180 },
        { label: '5 L', mrp: 980, wholesale: 800 }
      ]
    },
    'floric-floor-cleaner': {
      name: 'Floric Floor Cleaner',
      category: 'Household',
      image: 'assets/images/FLORIC Products.png',
      desc: 'Fragrant liquid floor cleaner that lifts dirt and leaves tiles, marble and cement floors fresh.',
      moq: 6,
      variants: [
        { label: 'Rose', sub: '1 L', mrp: 150, wholesale: 122 },
        { label: 'Lime', sub: '1 L', mrp: 150, wholesale: 122 },
        { label: 'Lavender', sub: '1 L', mrp: 150, wholesale: 122 },
        { label: 'Jasmine', sub: '1 L', mrp: 150, wholesale: 122 }
      ]
    },
    'phenolic': {
      name: 'Phenolic',
      category: 'Household',
      image: 'assets/images/Phenolic.png',
      desc: 'Disinfectant phenolic liquid for floors, drains and sanitation in homes and commercial spaces.',
      moq: 6,
      variants: [
        { label: 'Lavender', sub: '1 L', mrp: 140, wholesale: 114 },
        { label: 'Rose Sandal', sub: '1 L', mrp: 140, wholesale: 114 },
        { label: 'Jasmine', sub: '1 L', mrp: 140, wholesale: 114 },
        { label: 'Lime', sub: '1 L', mrp: 140, wholesale: 114 },
        { label: 'Pasumai', sub: '1 L', mrp: 140, wholesale: 114 }
      ]
    },
    'sopal-liquid-soap': {
      name: 'Sopal Liquid Soap',
      category: 'Household',
      image: 'assets/images/Sopal.png',
      desc: 'Mild liquid hand and body soap with a rich lather for everyday hand hygiene.',
      moq: 6,
      variants: [
        { label: '500 ml', mrp: 105, wholesale: 86 },
        { label: '1 L', mrp: 190, wholesale: 156 },
        { label: '5 L', mrp: 850, wholesale: 700 }
      ]
    },
    'doctor-phanyal': {
      name: 'Doctor Phanyal',
      category: 'Household',
      image: 'assets/images/Doctor Phanyal.png',
      desc: 'Deodorising phenyl-style disinfectant for floors, gutters and general sanitation.',
      moq: 6,
      variants: [
        { label: '1 L', mrp: 120, wholesale: 98 },
        { label: '5 L', mrp: 540, wholesale: 440 }
      ]
    },
    'master-sanitary-fluid': {
      name: 'Master Sanitary Fluid',
      category: 'Household',
      image: 'assets/images/Master Sanitary Fluid.png',
      desc: 'Concentrated sanitary fluid for toilets, urinals and high-odour areas.',
      moq: 6,
      variants: [
        { label: '500 ml', mrp: 130, wholesale: 106 },
        { label: '1 L', mrp: 240, wholesale: 196 },
        { label: '5 L', mrp: 1100, wholesale: 895 }
      ]
    },
    'clorex-disinfectant': {
      name: 'Clorex Disinfectant Liquid',
      category: 'Household',
      image: 'assets/images/_0028__0003_7-CLOREX.png',
      desc: 'Chlorine-based disinfectant for whitening, sanitising and removing tough stains.',
      moq: 6,
      variants: [
        { label: '500 ml', mrp: 110, wholesale: 90 },
        { label: '1 L', mrp: 200, wholesale: 164 },
        { label: '5 L', mrp: 920, wholesale: 750 }
      ]
    },
    'bathroom-cleaner': {
      name: 'Bathroom Cleaner',
      category: 'Household',
      image: 'assets/images/_0029__0002_8-BATHROOM-CLEANER.png',
      desc: 'Powerful bathroom surface cleaner that cuts soap scum, hard water stains and grime.',
      moq: 6,
      variants: [
        { label: '500 ml', mrp: 115, wholesale: 94 },
        { label: '1 L', mrp: 210, wholesale: 172 },
        { label: '5 L', mrp: 950, wholesale: 780 }
      ]
    },
    'glasser-glass-cleaner': {
      name: 'Glasser Glass Cleaner',
      category: 'Household',
      image: 'assets/images/_0030__0001_9-GLASSER.png',
      desc: 'Streak-free glass and surface cleaner for windows, mirrors and shiny fittings.',
      moq: 6,
      variants: [
        { label: '500 ml', mrp: 100, wholesale: 82 },
        { label: '1 L', mrp: 180, wholesale: 148 },
        { label: '5 L', mrp: 820, wholesale: 670 }
      ]
    },

    /* ---------------- Pest Control ---------------- */
    'rapid-killer': {
      name: 'RAPID KILLER',
      category: 'Pest Control',
      image: 'assets/images/Pestinok Rapid Killer.png',
      desc: 'Ant and creeping pest killer powder for effective household pest control. For use in cracks, corners and ant trails.',
      moq: 12,
      variants: [
        { label: '100 g', mrp: 85, wholesale: 70 },
        { label: '250 g', mrp: 180, wholesale: 148 },
        { label: '500 g', mrp: 320, wholesale: 262 }
      ]
    },
    'pestinok': {
      name: 'PESTINOK',
      category: 'Pest Control',
      image: 'assets/images/Boyas-27 all products.png',
      desc: 'Ready-to-use ant and creeping insect killer powder for homes, kitchens and offices.',
      moq: 12,
      variants: [
        { label: '100 g', mrp: 85, wholesale: 70 },
        { label: '250 g', mrp: 180, wholesale: 148 },
        { label: '500 g', mrp: 320, wholesale: 262 }
      ]
    },

    /* ---------------- Traditional Oils ---------------- */
    'pooja-oil': {
      name: 'Pooja Oil (Deepam Oil)',
      category: 'Traditional Oils',
      image: 'assets/images/Deepam Oil.png',
      desc: 'A traditional oil for lighting diyas during daily pooja, festivals and auspicious occasions. Brings warmth and devotion to every prayer.',
      moq: 12,
      variants: [
        { label: '500 ml', mrp: 180, wholesale: 150 },
        { label: '1 L', mrp: 330, wholesale: 275 },
        { label: '5 L', mrp: 1550, wholesale: 1290 }
      ]
    },
    'castor-oil': {
      name: 'Castor Oil',
      category: 'Traditional Oils',
      image: 'assets/images/Castor Oil.png',
      desc: 'A traditional natural oil valued for its versatile household applications and long-standing place in everyday practices.',
      moq: 12,
      variants: [
        { label: '200 ml', mrp: 160, wholesale: 132 },
        { label: '500 ml', mrp: 340, wholesale: 280 },
        { label: '1 L', mrp: 620, wholesale: 510 }
      ]
    },
    'neem-oil': {
      name: 'Neem Oil',
      category: 'Traditional Oils',
      image: 'assets/images/Neem Oil.png',
      desc: 'A botanical oil derived from neem seeds, commonly used for gardening, plant care and traditional household applications.',
      moq: 12,
      variants: [
        { label: '200 ml', mrp: 150, wholesale: 124 },
        { label: '500 ml', mrp: 320, wholesale: 264 },
        { label: '1 L', mrp: 580, wholesale: 478 }
      ]
    },
    'punga-oil': {
      name: 'Punga Oil (Pongamia Oil)',
      category: 'Traditional Oils',
      image: 'assets/images/Punga Oil.png',
      desc: 'A traditional plant-based oil obtained from Pongamia seeds, valued for its various traditional and household applications.',
      moq: 12,
      variants: [
        { label: '500 ml', mrp: 170, wholesale: 140 },
        { label: '1 L', mrp: 310, wholesale: 256 }
      ]
    },
    'illupai-oil': {
      name: 'Illupai Oil (Mahua Oil)',
      category: 'Traditional Oils',
      image: 'assets/images/Illupai Oil.png',
      desc: 'A traditional oil extracted from Illupai seeds, associated with cultural practices, traditional lamp lighting and household uses.',
      moq: 12,
      variants: [
        { label: '500 ml', mrp: 190, wholesale: 156 },
        { label: '1 L', mrp: 350, wholesale: 288 }
      ]
    }
  };
})();
