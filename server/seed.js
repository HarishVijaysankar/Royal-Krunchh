const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

const Product = require('./models/Product');
const FAQ = require('./models/FAQ');
const Blog = require('./models/Blog');
const Admin = require('./models/Admin');

const products = [
  {
    name: 'Standard Restaurant Samosa Sheet',
    slug: 'standard-restaurant-samosa-sheet',
    category: 'Samosa Sheets',
    size: '3¼ x 8¼ inches',
    bestFor: 'Standard restaurant samosa',
    description:
      'Our flagship commercial samosa patti designed specifically for restaurants, cafeterias, and caterers. Engineered for uniform golden frying, ultra-low oil absorption, and exceptional crispness that lasts on display counters.',
    isActive: true,
  },
  {
    name: 'Large Samosa Sheet',
    slug: 'large-samosa-sheet',
    category: 'Samosa Sheets',
    size: '3¾ x 8½ inches',
    bestFor: 'Large samosa',
    description:
      'Heavy-duty extra-large patti suited for traditional Punjabi jumbo samosas, highway dining joints, and high-capacity food counters requiring extra filling volume with zero rupture risk during deep frying.',
    isActive: true,
  },
  {
    name: 'Regular Samosa Sheet',
    slug: 'regular-samosa-sheet',
    category: 'Samosa Sheets',
    size: '3 x 8 inches',
    bestFor: 'Regular samosa',
    description:
      'The classic everyday standard preferred by bakeries, tea stalls, and snack manufacturers across Tamil Nadu. Easy to fold, flexible to seal, and delivers consistent crunch in every single bite.',
    isActive: true,
  },
  {
    name: 'Mini Samosa Sheet',
    slug: 'mini-samosa-sheet',
    category: 'Samosa Sheets',
    size: '2½ x 7½ inches',
    bestFor: 'Mini samosa',
    description:
      'Precision-cut pastry sheets tailored for cocktail samosas, banquet appetizer platters, party catering, and evening tea accompaniments. Delivers high yield per pack and elegant presentation.',
    isActive: true,
  },
  {
    name: 'Standard Veg/Chicken Roll Sheet',
    slug: 'standard-veg-chicken-roll-sheet',
    category: 'Roll Sheets',
    size: '6½ x 8 inches',
    bestFor: 'Standard veg/chicken roll',
    description:
      'High-elasticity rectangular wraps manufactured to withstand generous fillings of shredded chicken, minced meat, paneer, and seasoned vegetables. Prevents oil seepage and seals tightly with simple flour slurry.',
    isActive: true,
  },
  {
    name: 'Compact Roll Sheet',
    slug: 'compact-roll-sheet',
    category: 'Roll Sheets',
    size: '6 x 7 inches',
    bestFor: 'Compact roll',
    description:
      'Ideal for quick-service kiosks, school snack boxes, fast-casual food chains, and budget roll menus. Consistent thickness prevents tearing and ensures rapid kitchen preparation times.',
    isActive: true,
  },
];

const faqs = [
  {
    question: "Manual or machine-made — what's the difference?",
    answer:
      "Manual (hand-made) sheets are crafted traditionally with distinct delicacy and authentic artisan texture preferred by specialty snack makers. Machine-made sheets offer laser-consistent thickness, uniform edges, and high-speed rolling efficiency ideal for large commercial kitchens. Both deliver Royal Krunchh's signature golden crunch.",
    category: 'Manufacturing',
    order: 1,
    isActive: true,
  },
  {
    question: 'What sizes are available?',
    answer:
      'We manufacture samosa sheets in 4 standard sizes: Mini (2½ x 7½ inches), Regular (3 x 8 inches), Standard Restaurant (3¼ x 8¼ inches), and Large (3¾ x 8½ inches). For roll sheets, we offer Standard (6½ x 8 inches) and Compact (6 x 7 inches). Custom sizes can also be engineered for high-volume accounts.',
    category: 'Products',
    order: 2,
    isActive: true,
  },
  {
    question: 'Can I get a custom size made?',
    answer:
      'Yes! We specialize in tailored sheet dimensions for high-volume food processors, commercial bakeries, frozen food brands, and export clients. Share your exact dimensions with our wholesale team, and we can configure custom cutters to match your operations.',
    category: 'Wholesale',
    order: 3,
    isActive: true,
  },
  {
    question: 'What is the minimum order quantity (MOQ)?',
    answer:
      'Our standard MOQ for local delivery in Karur and adjacent districts is 50 packs. For refrigerated or express dispatch across Tamil Nadu and South India via third-party logistics, the typical MOQ is 100 to 200 packs. Trial sample packs are available for commercial kitchen testing.',
    category: 'Orders & Delivery',
    order: 4,
    isActive: true,
  },
  {
    question: 'Are your products FSSAI certified?',
    answer:
      'Absolutely. Royal Krunchh is 100% FSSAI certified. We operate under stringent hygiene protocols, food-grade automated equipment, clean-room standards, and rigorous quality audits at our Karur manufacturing plant.',
    category: 'Quality & Safety',
    order: 5,
    isActive: true,
  },
  {
    question: 'What is the shelf life of your sheets?',
    answer:
      'When stored in commercial deep freezers (-18°C or below), our sheets stay fresh for up to 6 months without flavor or texture degradation. In standard refrigeration (0°C to 4°C), they remain fresh for 7 to 10 days. Always thaw naturally to room temperature before peeling.',
    category: 'Storage & Usage',
    order: 6,
    isActive: true,
  },
  {
    question: 'Can I get a sample before placing a bulk order?',
    answer:
      'Yes, we provide commercial sample packs to verified restaurants, hotel caterers, and food distributors so your head chef can test peeling ease, frying behavior, and crunch retention. Contact us on WhatsApp or submit our enquiry form.',
    category: 'Samples',
    order: 7,
    isActive: true,
  },
  {
    question: 'How do I place a bulk order?',
    answer:
      'Placing an order is seamless: simply submit our online Bulk Order enquiry form or message us directly on WhatsApp at +91 9843417540. Our wholesale representative will confirm sheet availability, provide bulk pricing tiers, and coordinate dispatch schedules.',
    category: 'Orders & Delivery',
    order: 8,
    isActive: true,
  },
];

const blogs = [
  {
    title: 'How to Choose the Right Samosa Sheet Size for Your Business',
    slug: 'how-to-choose-the-right-samosa-sheet-size-for-your-business',
    category: 'Business Guides',
    author: 'Royal Krunchh Culinary Team',
    readTime: '5 min read',
    featuredImage: '/images/blog-samosa-sizes.jpg',
    excerpt:
      'A practical guide for commercial kitchens, hoteliers, and caterers on selecting the most profitable and customer-satisfying samosa sheet dimensions.',
    content: `
### Understanding How Sheet Dimensions Impact Kitchen Profitability

In commercial food service, portion control and frying consistency are the two biggest levers for food cost management. Choosing the right samosa sheet dimension ensures you hit the target ticket price while minimizing oil consumption and preparation time.

#### 1. Mini Samosa Sheets (2½ x 7½ inches)
Ideal for:
- Hotel banquets and cocktail parties
- Bakery appetizer counters
- Tea shop mini snack platters

Because of their compact size, mini samosas fry in under 3 minutes, absorbing less oil and yielding high plate margins.

#### 2. Regular Samosa Sheets (3 x 8 inches)
The traditional high-volume standard across South India. If your business operates a neighborhood tea shop, highway canteen, or college cafeteria, this size provides the familiar consumer aesthetic with optimal filling ratios (typically 35–45g of potato masala).

#### 3. Standard Restaurant Samosa Sheets (3¼ x 8¼ inches)
A slightly broader wrap that accommodates rich fillings including paneer cubes, cashews, and textured vegetable proteins without tearing at the apex. This is the top choice for seated family restaurants and sweet meat emporiums.

#### 4. Large Samosa Sheets (3¾ x 8½ inches)
Commonly known as the North Indian or Punjabi style sheet. It allows substantial potato-pea stuffing (60–80g) and thicker folding walls to hold up during extended counter warming.

#### Key Takeaway for Wholesale Buyers
Matching sheet size with your kitchen’s fryer capacity and customer pricing expectations eliminates food waste and speeds up line assembly during peak evening hours.
    `,
    published: true,
  },
  {
    title: 'Manual vs Machine-Made Samosa Sheets',
    slug: 'manual-vs-machine-made-samosa-sheets',
    category: 'Manufacturing',
    author: 'Royal Krunchh Production Desk',
    readTime: '6 min read',
    featuredImage: '/images/blog-manual-machine.jpg',
    excerpt:
      'Understand the key differences in texture, oil absorption, peelability, and kitchen handling between handmade and automated patti sheets.',
    content: `
### Finding the Right Match for Your Production Line

At Royal Krunchh, we pride ourselves on offering both hand-crafted (manual) and precision automated (machine-made) sheets. While both share our rigorous food hygiene standards and premium unbleached flour base, each serves distinct commercial priorities.

#### Manual (Hand-Made) Sheets: The Artisan Touch
Manual samosa patti rolling is an age-old craft requiring seasoned dexterity. 
- **Texture:** Feather-light, micro-layered, and delicate upon bite.
- **Oil Uptake:** Ultra-thin walls that blister into delicate, crisp micro-bubbles when introduced to 180°C oil.
- **Best Suited For:** Specialty sweet shops, boutique caterers, and gourmet samosa specialists where mouthfeel is the primary brand differentiator.

#### Machine-Made Sheets: High-Volume Industrial Consistency
Automated sheeting and laser-guided slitting machines create sheets with identical thickness across every square millimeter.
- **Tensile Strength:** High uniformity means zero weak spots or thin corners during mechanical or rapid manual folding.
- **Separation Ease:** Micro-dusted surfaces peel cleanly even in high-humidity commercial kitchens.
- **Best Suited For:** Central commercial commissaries, frozen snack manufacturers, institutional catering, and multi-branch restaurant chains.

#### The Verdict
If your priority is authentic rustic flakiness, choose our manual range. If your priority is rapid kitchen throughput and exact portion standardization, choose our machine-made sheets.
    `,
    published: true,
  },
  {
    title: 'How to Store Samosa Sheets for Better Freshness',
    slug: 'how-to-store-samosa-sheets-for-better-freshness',
    category: 'Kitchen Best Practices',
    author: 'Royal Krunchh Quality Assurance',
    readTime: '4 min read',
    featuredImage: '/images/blog-storage-freezer.jpg',
    excerpt:
      'Proven cold storage, thawing, and moisture management techniques to ensure zero sheet tearing, effortless peeling, and maximum fryer crispness.',
    content: `
### Maximizing Shelf Life and Preserving Elasticity

Pastry dough sheets are sensitive to ambient temperature and moisture swings. Following proper kitchen inventory rotation and thawing protocols ensures you never lose a single sheet to drying or sticking.

#### 1. Cold Chain Storage Parameters
- **Deep Freezer (-18°C):** Keeps unopened packs factory-fresh for up to 6 months. Stack packs flat on solid freezer shelves rather than leaning them against wire racks.
- **Chiller / Refrigerator (0°C to 4°C):** Ideal for current-week usage. Keeps sheets pliable for 7 to 10 days.

#### 2. The Golden Rule of Thawing
**Never peel frozen sheets straight from the freezer!**
Bending frozen pastry causes microscopic hairline cracks that burst open in the deep fryer.
- Transfer the pack from freezer to chiller 4–6 hours before prep.
- Allow the pack to rest at room temperature (sealed in plastic) for 25–30 minutes before opening.
- Once at room temperature, the sheets will peel away effortlessly without tearing.

#### 3. Handling Unused Opened Sheets
Cover working sheets with a slightly damp (never soaking wet) muslin cloth or clean kitchen towel to prevent ambient fan air from drying the edges. Seal any remaining unused sheets back into airtight zip-lock bags before returning to cold storage.
    `,
    published: true,
  },
  {
    title: 'Choosing the Right Roll Sheet for Your Food Business',
    slug: 'choosing-the-right-roll-sheet-for-your-food-business',
    category: 'Product Guides',
    author: 'Royal Krunchh Culinary Team',
    readTime: '5 min read',
    featuredImage: '/images/blog-roll-sheets.jpg',
    excerpt:
      'Discover how switching to high-tensile veg and chicken roll wrappers reduces stuffing leakage and improves commercial frying efficiency.',
    content: `
### Spring Rolls, Shawarma Wraps, and Kiosk Roll Essentials

Rolls are one of the fastest-growing snack items in urban bakeries, fast-food counters, and mall food courts across Tamil Nadu. However, nothing damages customer loyalty faster than a roll that bursts in the fryer or turns greasy and soggy.

#### Why Sheet Tensile Strength Matters
Unlike samosas with compact dry fillings, roll stuffings often contain shredded chicken with spiced sauces, grated cabbage, julienned carrots, and cheese. These ingredients release steam when fried.
- Our **Standard Veg/Chicken Roll Sheets (6½ x 8 inches)** feature reinforced dough matrix engineering that locks in steam without blistering or rupturing.
- The rectangular cut allows a double-overlap envelope fold that securely encases generous filling weights.

#### Compact Roll Sheets (6 x 7 inches) for Fast Casual Outlets
For snack kiosks offering ₹30–₹50 price-point snack rolls, our Compact Roll Sheet yields a neat, handheld roll that cooks rapidly in continuous batch fryers or air-fryers.
    `,
    published: true,
  },
  {
    title: 'Why Consistent Sheet Quality Matters for Restaurants',
    slug: 'why-consistent-sheet-quality-matters-for-restaurants',
    category: 'Commercial Kitchens',
    author: 'Royal Krunchh Operations',
    readTime: '4 min read',
    featuredImage: '/images/blog-restaurant-kitchen.jpg',
    excerpt:
      'How standardizing sheet thickness and moisture content cuts food wastage, stabilizes oil consumption, and keeps customer reviews glowing.',
    content: `
### Protecting Your Brand Reputation at the Fryer Station

For any commercial eatery, repeat customers return because their favorite snack tastes, looks, and crunches exactly the same every single day.

#### 1. Frying Oil Longevity
Inconsistent sheets that are too thick absorb excess cooking oil, driving up culinary oil expenses by up to 25%. Conversely, irregular sheets shed flour dust into the fryer basin, causing oil to carbonize and darken prematurely. Royal Krunchh sheets are dust-controlled and calibrate oil uptake to precision minimums.

#### 2. Labor Time Optimization
Line cooks spending extra minutes prying apart stuck pastry sheets or patching up torn corners slows down food service. Standardized Royal Krunchh patti peel smoothly in continuous motion, boosting rolling station throughput.

#### 3. Brand Trust and FSSAI Compliance
Partnering with an FSSAI-certified manufacturer guarantees that the base ingredients your customers consume meet national standards for purity, absence of harmful bleaches, and microbiological hygiene.
    `,
    published: true,
  },
];

async function seedDatabase() {
  try {
    if (process.env.NODE_ENV === 'production' && process.env.SEED_CONFIRM !== 'yes') {
      throw new Error('Refusing to seed production without SEED_CONFIRM=yes. Seeding replaces products, FAQs and blogs.');
    }
    // Validate before connecting/deleting anything.
    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@royalkrunchh.com').toLowerCase().trim();
    const adminPassword = process.env.ADMIN_PASSWORD;
    if (!adminPassword || adminPassword.length < 12) {
      throw new Error('Set ADMIN_PASSWORD (at least 12 characters) in the environment before seeding. No default password is used.');
    }
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/royal_krunchh';
    console.log('[Seed] Connecting to MongoDB...');
    await mongoose.connect(mongoUri);
    console.log('[Seed] Connected to database successfully.');

    // 1. Seed Products
    console.log('[Seed] Seeding Products...');
    await Product.deleteMany({});
    const insertedProducts = await Product.insertMany(products);
    console.log(`[Seed] Successfully inserted ${insertedProducts.length} products.`);

    // 2. Seed FAQs
    console.log('[Seed] Seeding FAQs...');
    await FAQ.deleteMany({});
    const insertedFAQs = await FAQ.insertMany(faqs);
    console.log(`[Seed] Successfully inserted ${insertedFAQs.length} FAQs.`);

    // 3. Seed Blogs
    console.log('[Seed] Seeding Blogs...');
    await Blog.deleteMany({});
    const insertedBlogs = await Blog.insertMany(blogs);
    console.log(`[Seed] Successfully inserted ${insertedBlogs.length} Blogs.`);

    // 4. Seed Admin
    console.log('[Seed] Seeding Admin Account...');
    await Admin.deleteMany({ email: adminEmail });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(adminPassword, salt);

    const admin = await Admin.create({
      name: 'Royal Krunchh Admin',
      email: adminEmail,
      password: hashedPassword,
      role: 'admin',
    });
    console.log(`[Seed] Admin user created: ${admin.email}`);

    console.log('[Seed] Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('[Seed] Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
