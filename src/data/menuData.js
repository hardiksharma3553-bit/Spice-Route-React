
const originalMenu = [
  {
    id: 1,
    name: 'Paneer Tikka',
    price: 220,
    category: 'Starter',
    description: 'Chargrilled cottage cheese marinated in spices.',
    veg: true,
    course: 'Starter',
    image: '/images/pannertikka.jpg'
  },
  {
    id: 3,
    name: 'Veg Spring Rolls',
    price: 60,
    category: 'Starter',
    description: 'Crispy rolls stuffed with fresh vegetables.',
    veg: true,
    course: 'Starter',
    image: '/images/springroll.jpg'
  },
  {
    id: 4,
    name: 'Hara Bhara Kabab',
    price: 90,
    category: 'Starter',
    description: 'Spinach and green pea patties, shallow fried.',
    veg: true,
    course: 'Starter',
    image: '/images/hara%20bhara.jpg'
  },
  {
    id: 7,
    name: 'Veg Manchurian',
    price: 150,
    category: 'Starter',
    description: 'Fried vegetable balls tossed in tangy sauce.',
    veg: true,
    course: 'Starter',
    image: '/images/manchurian.jpg'
  },
  {
    id: 8,
    name: 'Mushroom Chilli',
    price: 210,
    category: 'Starter',
    description: 'Mushrooms tossed in spicy chilli garlic sauce.',
    veg: true,
    course: 'Starter',
    image: '/images/mushroom.jpg'
  },
  {
    id: 10,
    name: 'Paneer Butter Masala',
    price: 280,
    category: 'Main Course',
    description: 'Cottage cheese cooked in rich buttery gravy.',
    veg: true,
    course: 'Main Course',
    image: '/images/butter.jpg'
  },
  {
    id: 11,
    name: 'Dal Makhani',
    price: 190,
    category: 'Main Course',
    description: 'Slow cooked black lentils finished with butter.',
    veg: true,
    course: 'Main Course',
    image: '/images/dal.jpg'
  },
  {
    id: 12,
    name: 'Veg Biryani',
    price: 200,
    category: 'Main Course',
    description: 'Fragrant basmati rice cooked with vegetables.',
    veg: true,
    course: 'Main Course',
    image: '/images/briyani.jpg'
  },
  {
    id: 14,
    name: 'Mutton Rogan Josh',
    price: 420,
    category: 'Main Course',
    description: 'Slow cooked mutton in aromatic Kashmiri gravy.',
    veg: false,
    course: 'Main Course',
    image: '/images/mutton.jpg'
  },
  {
    id: 15,
    name: 'Palak Paneer',
    price: 300,
    category: 'Main Course',
    description: 'Cottage cheese cubes in spinach gravy.',
    veg: true,
    course: 'Main Course',
    image: '/images/palak.jpg'
  },
  {
    id: 16,
    name: 'Kadai Chicken',
    price: 360,
    category: 'Main Course',
    description: 'Chicken cooked with peppers in kadai masala.',
    veg: false,
    course: 'Main Course',
    image: '/images/chicken.jpg'
  },
  {
    id: 17,
    name: 'Veg Kofta',
    price: 290,
    category: 'Main Course',
    description: 'Vegetable dumplings simmered in creamy gravy.',
    veg: true,
    course: 'Main Course',
    image: '/images/kofta.jpg'
  },
  {
    id: 18,
    name: 'Chole Bhature',
    price: 100,
    category: 'Main Course',
    description: 'Spiced chickpeas served with fried bread.',
    veg: true,
    course: 'Main Course',
    image: '/images/chole.jpg'
  },
  {
    id: 19,
    name: 'Egg Curry',
    price: 240,
    category: 'Main Course',
    description: 'Boiled eggs simmered in spicy onion gravy.',
    veg: false,
    course: 'Main Course',
    image: '/images/egg.jpg'
  },
  {
    id: 20,
    name: 'Fish Curry',
    price: 360,
    category: 'Main Course',
    description: 'Fish cooked in tangy coconut based gravy.',
    veg: false,
    course: 'Main Course',
    image: '/images/fish.jpg'
  },
  {
    id: 21,
    name: 'Gulab Jamun',
    price: 100,
    category: 'Dessert',
    description: 'Soft milk dumplings soaked in sugar syrup.',
    veg: true,
    course: 'Dessert',
    image: '/images/gulab.jpg'
  },
  {
    id: 22,
    name: 'Rasmalai',
    price: 150,
    category: 'Dessert',
    description: 'Cottage cheese discs in sweetened milk.',
    veg: true,
    course: 'Dessert',
    image: '/images/rasmalai.jpg'
  },
  {
    id: 23,
    name: 'Chocolate Brownie',
    price: 180,
    category: 'Dessert',
    description: 'Warm brownie served with vanilla ice cream.',
    veg: true,
    course: 'Dessert',
    image: '/images/choco.jpg'
  },
  {
    id: 24,
    name: 'Ice Cream Sundae',
    price: 160,
    category: 'Dessert',
    description: 'Assorted ice cream scoops with toppings.',
    veg: true,
    course: 'Dessert',
    image: '/images/icecream.jpg'
  },
  {
    id: 25,
    name: 'Kheer',
    price: 100,
    category: 'Dessert',
    description: 'Traditional slow cooked rice pudding.',
    veg: true,
    course: 'Dessert',
    image: '/images/kheer.jpg'
  },
  {
    id: 26,
    name: 'Masala Chai',
    price: 60,
    category: 'Drinks',
    description: 'Spiced Indian tea brewed with milk.',
    veg: true,
    course: 'Drinks',
    image: '/images/chai.jpg'
  },
  {
    id: 27,
    name: 'Cold Coffee',
    price: 140,
    category: 'Drinks',
    description: 'Chilled coffee blended with ice cream.',
    veg: true,
    course: 'Drinks',
    image: '/images/coldcoffee.jpg'
  },
  {
    id: 28,
    name: 'Fresh Lime Soda',
    price: 50,
    category: 'Drinks',
    description: 'Refreshing lime soda, sweet or salted.',
    veg: true,
    course: 'Drinks',
    image: '/images/limesoda.jpg'
  },
  {
    id: 29,
    name: 'Mango Lassi',
    price: 60,
    category: 'Drinks',
    description: 'Sweet yogurt based mango drink.',
    veg: true,
    course: 'Drinks',
    image: '/images/lassi.jpg'
  },
  {
    id: 30,
    name: 'Mineral Water',
    price: 40,
    category: 'Drinks',
    description: 'Packaged drinking water bottle.',
    veg: true,
    course: 'Drinks',
    image: '/images/water.jpg'
  }
];

const extraDishes = [
  ['Crispy Corn', 170, 'Starter', 'Golden corn tossed with chilli, lime and herbs.', true], ['Dahi Ke Kebab', 210, 'Starter', 'Creamy hung curd kebabs with warming spices.', true], ['Aloo Tikki Chaat', 130, 'Starter', 'Crisp potato patties with chutneys and yoghurt.', true], ['Masala Papad', 75, 'Starter', 'Roasted papad topped with onion, tomato and masala.', true], ['Tandoori Gobi', 190, 'Starter', 'Cauliflower florets charred in a smoky tandoori marinade.', true], ['Achari Paneer Tikka', 250, 'Starter', 'Paneer tikka with tangy pickle spices.', true], ['Corn Cheese Balls', 180, 'Starter', 'Crisp bites filled with sweet corn and cheese.', true], ['Chilli Paneer', 240, 'Starter', 'Paneer tossed with peppers in Indo-Chinese sauce.', true], ['Samosa Chaat', 140, 'Starter', 'Samosa with chickpeas, yoghurt and chutneys.', true], ['Tandoori Mushroom', 220, 'Starter', 'Spiced mushrooms roasted in the tandoor.', true], ['Chicken 65', 270, 'Starter', 'Crispy chicken with curry leaves and chilli.', false], ['Chicken Tikka', 290, 'Starter', 'Boneless chicken marinated and tandoor grilled.', false], ['Malai Chicken Tikka', 320, 'Starter', 'Tender chicken in a gentle cream and cheese marinade.', false], ['Tandoori Chicken', 350, 'Starter', 'Classic bone-in chicken roasted with smoky spices.', false], ['Fish Amritsari', 310, 'Starter', 'Crisp fried fish with a bright lemon finish.', false], ['Mutton Seekh Kebab', 360, 'Starter', 'Minced mutton kebabs grilled over open heat.', false],
  ['Shahi Paneer', 290, 'Main Course', 'Paneer in a mellow cashew and saffron gravy.', true], ['Kadai Paneer', 280, 'Main Course', 'Paneer and peppers in freshly ground kadai masala.', true], ['Malai Kofta', 300, 'Main Course', 'Soft vegetable dumplings in a silky cream sauce.', true], ['Matar Paneer', 250, 'Main Course', 'Paneer and green peas in tomato masala.', true], ['Aloo Gobi', 210, 'Main Course', 'Potato and cauliflower with homestyle spices.', true], ['Bhindi Masala', 220, 'Main Course', 'Tender okra cooked with onion and aromatic spices.', true], ['Rajma Masala', 190, 'Main Course', 'Red kidney beans slow simmered in Punjabi gravy.', true], ['Kadhi Pakora', 190, 'Main Course', 'Yoghurt curry with tender gram flour fritters.', true], ['Mushroom Masala', 260, 'Main Course', 'Mushrooms in a rich onion tomato masala.', true], ['Jeera Aloo', 180, 'Main Course', 'Potatoes tempered with cumin and fresh coriander.', true], ['Navratan Korma', 310, 'Main Course', 'Seasonal vegetables in a mild royal nut gravy.', true], ['Veg Pulao', 180, 'Main Course', 'Fragrant basmati rice with garden vegetables.', true], ['Paneer Lababdar', 300, 'Main Course', 'Paneer in a creamy tomato and pepper gravy.', true], ['Methi Malai Mutter', 270, 'Main Course', 'Green peas and fenugreek in a creamy sauce.', true], ['Chicken Tikka Masala', 360, 'Main Course', 'Tandoori chicken finished in a spiced tomato gravy.', false], ['Butter Chicken', 390, 'Main Course', 'Tandoor chicken in a smooth buttery tomato sauce.', false], ['Chicken Korma', 370, 'Main Course', 'Chicken in a fragrant yoghurt and cashew gravy.', false], ['Chicken Saagwala', 350, 'Main Course', 'Chicken simmered with spinach and warming spices.', false], ['Chicken Chettinad', 380, 'Main Course', 'Peppery South Indian chicken with roasted coconut.', false], ['Chicken Dum Biryani', 340, 'Main Course', 'Layered basmati and spiced chicken, slow dum cooked.', false], ['Mutton Biryani', 410, 'Main Course', 'Aromatic dum biryani with tender mutton.', false], ['Mutton Keema', 390, 'Main Course', 'Minced mutton cooked with peas and fragrant masala.', false], ['Rogan Josh', 420, 'Main Course', 'Kashmiri style mutton in aromatic red gravy.', false], ['Egg Bhurji', 190, 'Main Course', 'Scrambled eggs with onion, tomato and green chilli.', false], ['Butter Garlic Prawns', 440, 'Main Course', 'Juicy prawns sautéed with butter, garlic and herbs.', false], ['Goan Fish Curry', 390, 'Main Course', 'Coastal fish curry with coconut and kokum.', false], ['Fish Tikka Masala', 400, 'Main Course', 'Grilled fish in a gently spiced tomato sauce.', false], ['Chicken Fried Rice', 260, 'Main Course', 'Wok tossed rice with chicken, egg and spring onion.', false],
  ['Tandoori Roti', 35, 'Breads', 'Whole wheat roti baked in the clay oven.', true], ['Butter Roti', 45, 'Breads', 'Tandoori wheat roti brushed with butter.', true], ['Plain Naan', 55, 'Breads', 'Soft leavened naan baked fresh to order.', true], ['Butter Naan', 65, 'Breads', 'Classic naan brushed with melted butter.', true], ['Garlic Naan', 80, 'Breads', 'Naan topped with garlic and fresh coriander.', true], ['Cheese Naan', 110, 'Breads', 'Oven baked naan filled with melting cheese.', true], ['Lachha Paratha', 65, 'Breads', 'Flaky layered whole wheat paratha.', true], ['Aloo Paratha', 90, 'Breads', 'Tawa paratha stuffed with spiced potato.', true], ['Paneer Paratha', 110, 'Breads', 'Golden paratha filled with seasoned paneer.', true], ['Missi Roti', 55, 'Breads', 'Rustic gram flour and wheat flatbread.', true], ['Kulcha', 60, 'Breads', 'Soft leavened bread baked until lightly charred.', true], ['Amritsari Kulcha', 120, 'Breads', 'Stuffed kulcha served with chutney and chole.', true],
  ['Jalebi', 90, 'Dessert', 'Crisp saffron spirals soaked in warm syrup.', true], ['Gajar Ka Halwa', 140, 'Dessert', 'Slow cooked carrot pudding with nuts.', true], ['Moong Dal Halwa', 160, 'Dessert', 'Rich lentil halwa finished with ghee and almonds.', true], ['Phirni', 120, 'Dessert', 'Chilled ground rice pudding scented with cardamom.', true], ['Kulfi', 100, 'Dessert', 'Traditional dense malai ice cream.', true], ['Mango Kulfi', 120, 'Dessert', 'Creamy mango kulfi with pistachio.', true], ['Rasmalai Cake', 190, 'Dessert', 'Soft sponge layered with rasmalai cream.', true], ['Sizzling Brownie', 220, 'Dessert', 'Warm chocolate brownie with vanilla ice cream.', true], ['Caramel Custard', 130, 'Dessert', 'Silky baked custard with amber caramel.', true], ['Kesar Pista Kulfi', 130, 'Dessert', 'Saffron kulfi with crunchy pistachio.', true], ['Malpua', 140, 'Dessert', 'Golden pancakes with syrup and rabri.', true], ['Rabri', 150, 'Dessert', 'Slow reduced sweet milk with cardamom.', true],
  ['Filter Coffee', 75, 'Drinks', 'South Indian filter coffee with frothy milk.', true], ['Iced Americano', 110, 'Drinks', 'Chilled espresso poured over ice.', true], ['Mango Shake', 150, 'Drinks', 'Seasonal mango blended with chilled milk.', true], ['Strawberry Shake', 160, 'Drinks', 'Strawberries blended smooth with ice cream.', true], ['Oreo Shake', 170, 'Drinks', 'Chocolate cookie shake topped with cream.', true], ['Sweet Lassi', 90, 'Drinks', 'Chilled yoghurt drink with a touch of cardamom.', true], ['Salted Lassi', 85, 'Drinks', 'Refreshing salted yoghurt with roasted cumin.', true], ['Rose Lassi', 110, 'Drinks', 'Yoghurt lassi scented with rose and saffron.', true], ['Jaljeera', 65, 'Drinks', 'Tangy cumin cooler with mint and lime.', true], ['Masala Chaas', 60, 'Drinks', 'Light spiced buttermilk with fresh herbs.', true], ['Watermelon Cooler', 120, 'Drinks', 'Fresh watermelon with lime over ice.', true], ['Virgin Mojito', 150, 'Drinks', 'Mint, lime and soda for a crisp cooler.', true], ['Fresh Orange Juice', 130, 'Drinks', 'Freshly squeezed sweet orange juice.', true], ['Hot Chocolate', 140, 'Drinks', 'Rich cocoa finished with steamed milk.', true], ['Peach Iced Tea', 120, 'Drinks', 'Black tea chilled with peach and citrus.', true], ['Sparkling Lime Soda', 80, 'Drinks', 'Bubbly lime soda, sweet or salted.', true]
];

const menuPhotos = {
  Starter: ['/images/pannertikka.jpg', '/images/springroll.jpg', '/images/hara%20bhara.jpg', '/images/manchurian.jpg', '/images/mushroom.jpg', '/images/chicken.jpg'],
  'Main Course': ['/images/butter.jpg', '/images/dal.jpg', '/images/briyani.jpg', '/images/mutton.jpg', '/images/palak.jpg', '/images/chicken.jpg', '/images/kofta.jpg', '/images/chole.jpg', '/images/egg.jpg', '/images/fish.jpg'],
  Breads: ['/images/chole.jpg', '/images/pannertikka.jpg'],
  Dessert: ['/images/gulab.jpg', '/images/rasmalai.jpg', '/images/choco.jpg', '/images/icecream.jpg', '/images/kheer.jpg'],
  Drinks: ['/images/chai.jpg', '/images/coldcoffee.jpg', '/images/limesoda.jpg', '/images/lassi.jpg', '/images/water.jpg']
};

const photoAssignments = {
  Starter: [97, 98, 99, 100, 101, ...Array.from({ length: 16 }, (_, index) => index + 129)],
  'Main Course': [102, 103, 104, 105, 106, 107, 108, 109, 110, 111, ...Array.from({ length: 28 }, (_, index) => index + 17)],
  Breads: Array.from({ length: 12 }, (_, index) => index + 45),
  Dessert: [77, 78, 79, 80, '/images/kheer.jpg', ...Array.from({ length: 12 }, (_, index) => index + 65)],
  Drinks: ['/images/chai.jpg', '/images/coldcoffee.jpg', '/images/limesoda.jpg', '/images/lassi.jpg', '/images/water.jpg', ...Array.from({ length: 16 }, (_, index) => index + 81)]
};

const photoPositions = Object.fromEntries(Object.keys(photoAssignments).map(category => [category, 0]));

export const menuData = [
  ...originalMenu,
  ...extraDishes.map(([name, price, category, description, veg], index) => ({
    id: 100 + index,
    name,
    price,
    category,
    description,
    veg,
    course: category === 'Breads' ? 'Main Course' : category,
    image: menuPhotos[category][index % menuPhotos[category].length]
  }))
].map(item => {
  const categoryPhotos = photoAssignments[item.category];
  const assignedPhoto = categoryPhotos[photoPositions[item.category]++];
  return {
    ...item,
    image: typeof assignedPhoto === 'number'
      ? `/images/dishes/dish-${String(assignedPhoto).padStart(3, '0')}.jpg`
      : assignedPhoto
  };
});

export const categories = [
  'All',
  'Starter',
  'Main Course',
  'Breads',
  'Dessert',
  'Drinks'
];

export const statusCycle = [
  'open',
  'reserved',
  'booked',
  'ordering',
  'served',
  'billed'
];

export const initialTables = [
  { id: 1, status: 'open', seats: 2 }, { id: 2, status: 'reserved', seats: 2 },
  { id: 3, status: 'booked', seats: 4 }, { id: 4, status: 'ordering', seats: 4 },
  { id: 5, status: 'served', seats: 6 }, { id: 6, status: 'billed', seats: 2 },
  { id: 7, status: 'open', seats: 4 }, { id: 8, status: 'booked', seats: 6 },
  { id: 9, status: 'open', seats: 2 }, { id: 10, status: 'ordering', seats: 4 },
  { id: 11, status: 'reserved', seats: 6 }, { id: 12, status: 'open', seats: 4 },
  { id: 13, status: 'served', seats: 2 }, { id: 14, status: 'open', seats: 8 },
  { id: 15, status: 'booked', seats: 4 }, { id: 16, status: 'billed', seats: 6 },
  { id: 17, status: 'open', seats: 2 }, { id: 18, status: 'reserved', seats: 4 },
  { id: 19, status: 'ordering', seats: 8 }, { id: 20, status: 'open', seats: 6 }
];

export const money = (amount) =>
  Number(amount).toFixed(2);

export const titleCase = (value) =>
  value.charAt(0).toUpperCase() + value.slice(1);
export const tableStatuses = statusCycle;
