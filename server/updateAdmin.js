const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');
(async () => {
  const email = (process.env.ADMIN_EMAIL || '').toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password || password.length < 12) throw new Error('ADMIN_EMAIL/ADMIN_PASSWORD missing or short');
  await mongoose.connect(process.env.MONGODB_URI || process.env.MONGO_URI);
  const hash = await bcrypt.hash(password, await bcrypt.genSalt(10));
  await Admin.findOneAndUpdate({ email }, { name: 'Royal Krunchh Admin', email, password: hash, role: 'admin' }, { upsert: true, new: true });
  console.log('Admin updated:', email);
  await mongoose.disconnect();
})().catch(e => { console.error(e.message); process.exit(1); });
