require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const bcrypt = require('bcrypt');
const db = require('../src/models');

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || process.env.SEED_ADMIN_EMAIL || 'admin@travel.com';
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD || 'Admin@123';
const ADMIN_NAME = process.env.SEED_ADMIN_NAME || 'Admin';

async function seed() {
  try {
    await db.sequelize.sync({ alter: true });
    const existing = await db.User.findOne({ where: { email: ADMIN_EMAIL } });
    if (existing) {
      if (existing.role === 'admin') {
        console.log('Admin already exists:', ADMIN_EMAIL);
        process.exit(0);
        return;
      }
      existing.role = 'admin';
      existing.password_hash = await bcrypt.hash(ADMIN_PASSWORD, 10);
      existing.name = ADMIN_NAME;
      await existing.save();
      console.log('Updated user to admin:', ADMIN_EMAIL);
    } else {
      const password_hash = await bcrypt.hash(ADMIN_PASSWORD, 10);
      await db.User.create({
        name: ADMIN_NAME,
        email: ADMIN_EMAIL,
        phone: null,
        password_hash,
        role: 'admin',
        is_active: true,
      });
      console.log('Admin created:', ADMIN_EMAIL);
    }
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
