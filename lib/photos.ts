export type Photo = { src: string; alt: string; caption: string; w: number; h: number };
const p = (file: string, alt: string, caption: string, w = 2000, h = 1325): Photo => ({ src: `/images/photos/${file}.webp`, alt, caption, w, h });

export const PHOTOS = {
  star: p("star-pizza-2000", "A Star Pizza lifted from the pan, with melted cheese stretching from the slice, on a black background", "Star Pizza"),
  lab: p("lab-pizzas-2000", "Two Lab Pizzas side by side, one with a tomato base and one with the homemade spice base", "Lab Pizza, tomato base and spice base"),
  curry: p("curry-pumpkin-pasta-2000", "Creamy Curry Pumpkin pasta in a bowl", "Creamy Curry Pumpkin Pasta"),
  thai: p("thai-pasta-2000", "Thai Pasta, spaghetti topped with crispy beancurd skin", "Thai Pasta"),
  pesto: p("pesto-mania-2000", "Pesto Mania pasta", "Pesto Mania"),
  breakfast: p("american-breakfast-2000", "American Breakfast plate with fried eggs, sausages, baked beans and toast", "American Breakfast"),
  burger: p("blt-burger-1800", "BLT Chicken Burger with a black bun, black pepper sauce and a Vegelab pick through the top", "BLT Chicken Burger", 1800, 1192),
  padang: p("nasi-padang-1800", "Nasi Padang on brown paper in a woven basket, blue rice under orange curry sauce, with sliced egg, peanuts, vegetables and a papadum", "Nasi Padang", 1800, 1192),
  chezzy: p("chezzy-rice-1800", "Chezzy Tomato Rice with a cheese-topped plant-based chicken chop, tomato sauce, fried egg, salad and crackers", "Plant-Based Chicken Chop Chezzy Tomato Rice", 1800, 1192),
  satay: p("satay-1800", "Crumb-coated satay skewers with peanut sauce and a small salad on a square white plate", "Satay", 1800, 1192),
  fries: p("fries-1800", "A plate of US potato fries with a dip", "US Potato Fries", 1800, 1200),
  rolls: p("rice-paper-rolls-1800", "Vietnamese rice wrap rolls on a black plate with chilli dipping sauce", "Vietnamese Rice Wrap Roll", 1800, 1192),
  tofish: p("tofish-chips-1800", "Tofish & Chip: breaded fish-style fillet with chips, tartare-style dip and a lemon wedge", "Tofish & Chip", 1800, 1192),
  steak: p("zero-chicken-steak-1800", "Zero Chicken Steak with brown sauce, mashed potato, mushrooms and vegetables", "Zero Chicken Steak", 1800, 1192),
};
export const GALLERY = [PHOTOS.star, PHOTOS.burger, PHOTOS.padang, PHOTOS.lab, PHOTOS.chezzy, PHOTOS.curry, PHOTOS.steak, PHOTOS.rolls, PHOTOS.satay, PHOTOS.tofish, PHOTOS.thai];
