const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const Sweet = require('./src/models/Sweet');

const sampleSweets = [
  {
    name: 'Chocolate Truffle',
    category: 'Chocolate',
    price: 2.99,
    quantity: 50,
    description: 'Rich dark chocolate truffle with a creamy ganache center, dusted with cocoa powder.',
    imageUrl: 'https://images.unsplash.com/photo-1627990290896-4325c3e5d5a1?w=400&h=300&fit=crop'
  },
  {
    name: 'Strawberry Candy',
    category: 'Candy',
    price: 1.50,
    quantity: 100,
    description: 'Sweet and tangy strawberry-flavored hard candy with a fruity burst.',
    imageUrl: 'https://images.unsplash.com/photo-1575224300306-1b8da36134ec?w=400&h=300&fit=crop'
  },
  {
    name: 'Butter Cookies',
    category: 'Biscuit',
    price: 3.25,
    quantity: 75,
    description: 'Classic buttery cookies with a delicate, melt-in-your-mouth texture.',
    imageUrl: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop'
  },
  {
    name: 'Red Velvet Cake',
    category: 'Cake',
    price: 24.99,
    quantity: 10,
    description: 'Moist red velvet cake layered with cream cheese frosting, perfect for celebrations.',
    imageUrl: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=400&h=300&fit=crop'
  },
  {
    name: 'Vanilla Ice Cream',
    category: 'Ice Cream',
    price: 4.50,
    quantity: 30,
    description: 'Creamy vanilla bean ice cream made with real Madagascar vanilla.',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop'
  },
  {
    name: 'Milk Chocolate Bar',
    category: 'Chocolate',
    price: 1.99,
    quantity: 120,
    description: 'Smooth milk chocolate bar with 32% cocoa content, perfect for snacking.',
    imageUrl: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=300&fit=crop'
  },
  {
    name: 'Gummy Bears',
    category: 'Candy',
    price: 2.25,
    quantity: 200,
    description: 'Chewy fruit-flavored gummy bears in five different fruity flavors.',
    imageUrl: 'https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=400&h=300&fit=crop'
  },
  {
    name: 'Chocolate Chip Cookies',
    category: 'Biscuit',
    price: 3.75,
    quantity: 60,
    description: 'Classic cookies loaded with semi-sweet chocolate chips, crispy edges with chewy centers.',
    imageUrl: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop'
  },
  {
    name: 'Chocolate Eclair',
    category: 'Cake',
    price: 4.99,
    quantity: 25,
    description: 'Light choux pastry filled with vanilla cream and topped with chocolate glaze.',
    imageUrl: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=300&fit=crop'
  },
  {
    name: 'Chocolate Ice Cream',
    category: 'Ice Cream',
    price: 4.75,
    quantity: 35,
    description: 'Rich and creamy chocolate ice cream made with premium cocoa.',
    imageUrl: 'https://images.unsplash.com/photo-1488900128323-21503983a07e?w=400&h=300&fit=crop'
  },
  {
    name: 'Peanut Butter Cups',
    category: 'Chocolate',
    price: 3.50,
    quantity: 80,
    description: 'Milk chocolate cups filled with creamy peanut butter, a perfect sweet and salty combination.',
    imageUrl: 'https://images.unsplash.com/photo-1570913199992-91d07c140e7a?w=400&h=300&fit=crop'
  },
  {
    name: 'Lollipop',
    category: 'Candy',
    price: 0.99,
    quantity: 150,
    description: 'Colorful swirl lollipop with multiple fruity flavors, perfect for kids.',
    imageUrl: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop'
  },
  {
    name: 'Shortbread Cookies',
    category: 'Biscuit',
    price: 3.99,
    quantity: 45,
    description: 'Traditional Scottish shortbread cookies with a rich, buttery flavor and crumbly texture.',
    imageUrl: 'https://images.unsplash.com/photo-1559620192-032c64bc86af?w=400&h=300&fit=crop'
  },
  {
    name: 'Carrot Cake',
    category: 'Cake',
    price: 19.99,
    quantity: 8,
    description: 'Moist carrot cake with walnuts and cream cheese frosting, topped with carrot decorations.',
    imageUrl: 'https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=400&h=300&fit=crop'
  },
  {
    name: 'Strawberry Ice Cream',
    category: 'Ice Cream',
    price: 4.65,
    quantity: 28,
    description: 'Creamy ice cream with real strawberry chunks throughout.',
    imageUrl: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=300&fit=crop'
  },
  {
    name: 'Dark Chocolate Bar',
    category: 'Chocolate',
    price: 2.49,
    quantity: 90,
    description: '70% dark chocolate bar with intense cocoa flavor and smooth texture.',
    imageUrl: 'https://images.unsplash.com/photo-1541497900296-56a6eac6c0f5?w=400&h=300&fit=crop'
  },
  {
    name: 'Jelly Beans',
    category: 'Candy',
    price: 1.75,
    quantity: 180,
    description: 'Assorted fruit-flavored jelly beans with a soft chewy center.',
    imageUrl: 'https://images.unsplash.com/photo-1570913199992-91d07c140e7a?w=400&h=300&fit=crop'
  },
  {
    name: 'Oatmeal Raisin Cookies',
    category: 'Biscuit',
    price: 3.25,
    quantity: 55,
    description: 'Hearty oatmeal cookies packed with plump raisins and cinnamon.',
    imageUrl: 'https://images.unsplash.com/photo-1611597617014-9970403724e9?w=400&h=300&fit=crop'
  },
  {
    name: 'Cheesecake',
    category: 'Cake',
    price: 22.99,
    quantity: 12,
    description: 'New York style cheesecake with a graham cracker crust and strawberry topping.',
    imageUrl: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=300&fit=crop'
  },
  {
    name: 'Mint Chocolate Chip Ice Cream',
    category: 'Ice Cream',
    price: 4.85,
    quantity: 32,
    description: 'Refreshing mint ice cream with dark chocolate chips throughout.',
    imageUrl: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop'
  },
  {
    name: 'White Chocolate Bar',
    category: 'Chocolate',
    price: 2.25,
    quantity: 70,
    description: 'Creamy white chocolate made with premium cocoa butter and vanilla.',
    imageUrl: 'https://images.unsplash.com/photo-1541497900296-56a6eac6c0f5?w=400&h=300&fit=crop'
  },
  {
    name: 'Sour Patch Kids',
    category: 'Candy',
    price: 2.99,
    quantity: 130,
    description: 'Soft chewy candies that are sour then sweet, in assorted fruit flavors.',
    imageUrl: 'https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=400&h=300&fit=crop'
  },
  {
    name: 'Macarons',
    category: 'Biscuit',
    price: 12.99,
    quantity: 40,
    description: 'French almond meringue cookies with various flavored fillings.',
    imageUrl: 'https://images.unsplash.com/photo-1569929238190-869826b1bb05?w=400&h=300&fit=crop'
  },
  {
    name: 'Tiramisu',
    category: 'Cake',
    price: 26.99,
    quantity: 6,
    description: 'Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream.',
    imageUrl: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=300&fit=crop'
  },
  {
    name: 'Cookies & Cream Ice Cream',
    category: 'Ice Cream',
    price: 4.95,
    quantity: 38,
    description: 'Vanilla ice cream with chunks of chocolate sandwich cookies.',
    imageUrl: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop'
  }
];

const seedSweets = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Clear existing sweets
    await Sweet.deleteMany({});
    console.log('Cleared existing sweets');
    
    // Insert sample sweets
    await Sweet.insertMany(sampleSweets);
    console.log(`✅ Successfully added ${sampleSweets.length} sweets to the database!`);
    
    // Display summary
    const categories = {};
    sampleSweets.forEach(sweet => {
      categories[sweet.category] = (categories[sweet.category] || 0) + 1;
    });
    
    console.log('\n📊 Sweet Categories:');
    for (const [category, count] of Object.entries(categories)) {
      console.log(`  ${category}: ${count} items`);
    }
    
    const totalValue = sampleSweets.reduce((sum, sweet) => sum + (sweet.price * sweet.quantity), 0);
    console.log(`\n💰 Total Inventory Value: $${totalValue.toFixed(2)}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding sweets:', error.message);
    process.exit(1);
  }
};

seedSweets();