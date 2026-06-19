const products = [
  // Fresh Produce
  { name: 'Fresh Apples', category: 'Fresh Produce', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6fac6?w=500', servings: '1 kg', price: 4.99, rating: 4.8 },
  { name: 'Bananas', category: 'Fresh Produce', image: 'https://images.unsplash.com/photo-1571501474588-5c4d00840c83?w=500', servings: '1 dozen', price: 2.99, rating: 4.5 },
  { name: 'Strawberries', category: 'Fresh Produce', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=500', servings: '500 g', price: 5.99, rating: 4.9 },
  { name: 'Oranges', category: 'Fresh Produce', image: 'https://images.unsplash.com/photo-1547514701-427221017958?w=500', servings: '1 kg', price: 3.99, rating: 4.6 },
  { name: 'Russet Potatoes', category: 'Fresh Produce', image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500', servings: '2 kg', price: 3.49, rating: 4.3 },
  { name: 'Yellow Onions', category: 'Fresh Produce', image: 'https://images.unsplash.com/photo-1620574387735-3624d75b2dfc?w=500', servings: '1 kg', price: 2.49, rating: 4.4 },
  { name: 'Vine Tomatoes', category: 'Fresh Produce', image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500', servings: '500 g', price: 3.99, rating: 4.7 },
  { name: 'Baby Spinach', category: 'Fresh Produce', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500', servings: '200 g', price: 2.99, rating: 4.6 },
  { name: 'Fresh Coriander', category: 'Fresh Produce', image: 'https://images.unsplash.com/photo-1596484552834-6a58f8450d03?w=500', servings: '1 bunch', price: 1.49, rating: 4.8 },
  { name: 'Fresh Mint', category: 'Fresh Produce', image: 'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=500', servings: '1 bunch', price: 1.49, rating: 4.8 },
  { name: 'Garlic Bulbs', category: 'Fresh Produce', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500', servings: '250 g', price: 2.99, rating: 4.5 },
  { name: 'Fresh Ginger', category: 'Fresh Produce', image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=500', servings: '250 g', price: 3.49, rating: 4.7 },

  // Dairy & Eggs
  { name: 'Whole Milk', category: 'Dairy & Eggs', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500', servings: '1 Gallon', price: 4.49, rating: 4.8 },
  { name: 'Almond Milk', category: 'Dairy & Eggs', image: 'https://images.unsplash.com/photo-1593025217822-b06297ce2016?w=500', servings: '1 Liter', price: 3.99, rating: 4.6 },
  { name: 'Aged Cheddar', category: 'Dairy & Eggs', image: 'https://images.unsplash.com/photo-1618164435735-414d33f15fe2?w=500', servings: '250 g', price: 5.99, rating: 4.9 },
  { name: 'Fresh Mozzarella', category: 'Dairy & Eggs', image: 'https://images.unsplash.com/photo-1596373809224-b6c8ba929bdf?w=500', servings: '200 g', price: 4.99, rating: 4.7 },
  { name: 'Greek Yogurt', category: 'Dairy & Eggs', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500', servings: '500 g', price: 4.49, rating: 4.5 },
  { name: 'Free-Range Eggs', category: 'Dairy & Eggs', image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=500', servings: '12 pack', price: 5.49, rating: 4.8 },

  // Meat
  { name: 'Chicken Breasts', category: 'Meat', image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500', servings: '1 kg', price: 8.99, rating: 4.6 },
  { name: 'Chicken Thighs', category: 'Meat', image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=500', servings: '1 kg', price: 7.99, rating: 4.5 },
  { name: 'Beef Mince', category: 'Meat', image: 'https://images.unsplash.com/photo-1628268909376-e8c4dfbffb25?w=500', servings: '500 g', price: 6.99, rating: 4.7 },
  { name: 'Salmon Fillet', category: 'Meat', image: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=500', servings: '400 g', price: 12.99, rating: 4.9 },
  { name: 'Tiger Prawns', category: 'Meat', image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500', servings: '500 g', price: 14.99, rating: 4.8 },
  { name: 'Streaky Bacon', category: 'Meat', image: 'https://images.unsplash.com/photo-1606851094655-b25cb06dd0d4?w=500', servings: '250 g', price: 5.99, rating: 4.6 },

  // Bakery
  { name: 'Sourdough Loaf', category: 'Bakery', image: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=500', servings: '1 loaf', price: 4.99, rating: 4.8 },
  { name: 'Whole Wheat Bread', category: 'Bakery', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500', servings: '1 loaf', price: 3.49, rating: 4.5 },
  { name: 'Butter Croissants', category: 'Bakery', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500', servings: '4 pack', price: 5.99, rating: 4.9 },
  { name: 'Blueberry Muffins', category: 'Bakery', image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500', servings: '4 pack', price: 4.99, rating: 4.7 },
  { name: 'Burger Buns', category: 'Bakery', image: 'https://images.unsplash.com/photo-1574676571597-2936733f380c?w=500', servings: '6 pack', price: 2.99, rating: 4.4 },

  // Grains
  { name: 'Basmati Rice', category: 'Grains', image: 'https://images.unsplash.com/photo-1586201375761-83865001e8ac?w=500', servings: '2 kg', price: 6.99, rating: 4.8 },
  { name: 'Organic Quinoa', category: 'Grains', image: 'https://images.unsplash.com/photo-1586201375761-83865001e8ac?w=500', servings: '500 g', price: 5.49, rating: 4.7 },
  { name: 'Rolled Oats', category: 'Grains', image: 'https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?w=500', servings: '1 kg', price: 4.49, rating: 4.6 },

  // Snacks
  { name: 'Salted Potato Chips', category: 'Snacks', image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500', servings: '150 g', price: 2.99, rating: 4.5 },
  { name: 'Premium Mixed Nuts', category: 'Snacks', image: 'https://images.unsplash.com/photo-1599598425947-330026294711?w=500', servings: '200 g', price: 7.99, rating: 4.8 },
  { name: 'Dark Chocolate', category: 'Snacks', image: 'https://images.unsplash.com/photo-1548810237-6407335272a2?w=500', servings: '100 g', price: 3.49, rating: 4.9 },
  { name: 'Choco Chip Cookies', category: 'Snacks', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500', servings: '250 g', price: 4.49, rating: 4.7 },

  // Beverages
  { name: 'Sparkling Water', category: 'Beverages', image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?w=500', servings: '1 Liter', price: 1.99, rating: 4.4 },
  { name: 'Fresh Orange Juice', category: 'Beverages', image: 'https://images.unsplash.com/photo-1600271886742-f049cd451b02?w=500', servings: '1 Liter', price: 4.99, rating: 4.8 },
  { name: 'Arabica Ground Coffee', category: 'Beverages', image: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=500', servings: '250 g', price: 8.99, rating: 4.9 },
  { name: 'Japanese Green Tea', category: 'Beverages', image: 'https://images.unsplash.com/photo-1627492221033-9118c7c98083?w=500', servings: '50 tea bags', price: 5.99, rating: 4.7 },
  { name: 'Classic Cola', category: 'Beverages', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500', servings: '1.5 Liter', price: 2.49, rating: 4.5 },

  // Frozen Foods
  { name: 'Thin Crust Pizza', category: 'Frozen Foods', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500', servings: '1 Pizza', price: 6.99, rating: 4.6 },
  { name: 'Frozen Garden Peas', category: 'Frozen Foods', image: 'https://images.unsplash.com/photo-1587049352847-4d4b1742a0f8?w=500', servings: '500 g', price: 2.49, rating: 4.4 },
  { name: 'Vanilla Bean Ice Cream', category: 'Frozen Foods', image: 'https://images.unsplash.com/photo-1557142046-c704a3adf364?w=500', servings: '1 Liter', price: 5.49, rating: 4.8 },

  // Household
  { name: 'Laundry Detergent', category: 'Household', image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=500', servings: '2 Liters', price: 9.99, rating: 4.6 },
  { name: 'Lemon Dish Soap', category: 'Household', image: 'https://images.unsplash.com/photo-1585832770485-e68a5dbfa5dc?w=500', servings: '500 ml', price: 3.49, rating: 4.5 },
  { name: 'Ultra Soft Toilet Paper', category: 'Household', image: 'https://images.unsplash.com/photo-1584556812952-905ffd0c611a?w=500', servings: '12 Rolls', price: 8.99, rating: 4.7 },
  { name: 'Drawstring Bin Liners', category: 'Household', image: 'https://images.unsplash.com/photo-1620060931215-62cebb633fa3?w=500', servings: '50 bags', price: 4.99, rating: 4.4 },

  // Grooming
  { name: 'Moisturising Shampoo', category: 'Grooming', image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=500', servings: '400 ml', price: 5.99, rating: 4.6 },
  { name: 'Citrus Body Wash', category: 'Grooming', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500', servings: '500 ml', price: 4.99, rating: 4.7 },
  { name: 'Whitening Toothpaste', category: 'Grooming', image: 'https://images.unsplash.com/photo-1559816040-424a54cde26d?w=500', servings: '100 ml', price: 3.49, rating: 4.8 },
  { name: 'Deodorant', category: 'Grooming', image: 'https://images.unsplash.com/photo-1618142858712-42171d53dcbb?w=500', servings: '150 ml', price: 4.49, rating: 4.5 },

  // Baby Care
  { name: 'Baby Diapers', category: 'Baby Care', image: 'https://images.unsplash.com/photo-1518002016480-1a7ccb0a9bd5?w=500', servings: '64 Pack', price: 18.99, rating: 4.8 },
  { name: 'Baby Wet Wipes', category: 'Baby Care', image: 'https://images.unsplash.com/photo-1628045610815-56272545f410?w=500', servings: '3x 80 Pack', price: 6.99, rating: 4.7 },
  { name: 'Tear-Free Baby Shampoo', category: 'Baby Care', image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500', servings: '300 ml', price: 5.49, rating: 4.9 },

  // Pet Supplies
  { name: 'Adult Dog Kibble', category: 'Pet Supplies', image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=500', servings: '5 kg', price: 24.99, rating: 4.7 },
  { name: 'Gourmet Cat Food', category: 'Pet Supplies', image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=500', servings: '12 Cans', price: 14.99, rating: 4.8 },
  { name: 'Clumping Cat Litter', category: 'Pet Supplies', image: 'https://images.unsplash.com/photo-1626244766860-2ec2b5586616?w=500', servings: '10 kg', price: 12.99, rating: 4.6 }
];

module.exports = products;
