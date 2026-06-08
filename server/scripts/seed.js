/**
 * Seed script — run ONCE on a fresh production or development database.
 * Usage: node scripts/seed.js
 *
 * WARNING: This creates an admin user. Change the password immediately after running!
 */
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

// Load server/.env regardless of the directory this script is run from
// (dotenv/config only loads .env relative to process.cwd(), which breaks
// when running `node seed.js` from inside the scripts/ folder).
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

if (!process.env.MONGO_URI) {
  console.error('❌ MONGO_URI is not set. Make sure server/.env exists and contains MONGO_URI=...');
  console.error(`   Looked for .env at: ${path.resolve(__dirname, '../.env')}`);
  process.exit(1);
}

import { User } from '../src/models/User.model.js';
import { Settings } from '../src/models/Settings.model.js';

const DEFAULT_SETTINGS = [
  { key: 'site_title',       value: 'DCC Infotech',                          group: 'seo' },
  { key: 'site_description', value: 'Bihar\'s premier computer training institute in Jehanabad. ISO 9001:2008 certified. 25+ courses, 10,580+ trained students.', group: 'seo' },
  { key: 'site_keywords',    value: 'computer institute jehanabad, dcc infotech, dca course bihar', group: 'seo' },
  { key: 'contact_phone',    value: '+91 9934903689',                        group: 'contact' },
  { key: 'contact_email',    value: 'info@dccinfotech.com',                  group: 'contact' },
  { key: 'contact_address',  value: 'Jehanabad, Bihar, India — 804408',      group: 'contact' },
  { key: 'whatsapp_number',  value: '919934903689',                          group: 'contact' },
  { key: 'social_facebook',  value: '',                                      group: 'social' },
  { key: 'social_instagram', value: '',                                      group: 'social' },
  { key: 'social_youtube',   value: '',                                      group: 'social' },
  { key: 'announcement_bar', value: { text: '', show: false, type: 'info' }, group: 'ui' },
  { key: 'stats_students',   value: '10580',                                 group: 'ui' },
  { key: 'stats_placed',     value: '3259',                                  group: 'ui' },
  { key: 'stats_courses',    value: '25+',                                   group: 'ui' },
  { key: 'stats_centres',    value: '20+',                                   group: 'ui' },
];

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  // Create superadmin
  const existing = await User.findOne({ email: 'admin@dccinfotech.com' });
  if (existing) {
    console.log('⚠  Admin user already exists — skipping user creation');
  } else {
    await User.create({
      name:     'Admin',
      email:    'admin@dccinfotech.com',
      password: 'TempPass@123',
      role:     'superadmin',
    });
    console.log('✅ Superadmin created: admin@dccinfotech.com / TempPass@123');
    console.log('🔴 CHANGE THIS PASSWORD IMMEDIATELY!');
  }

  // Upsert default settings
  for (const s of DEFAULT_SETTINGS) {
    await Settings.findOneAndUpdate({ key: s.key }, s, { upsert: true });
  }
  console.log(`✅ ${DEFAULT_SETTINGS.length} default settings seeded`);

  await mongoose.disconnect();
  console.log('Seed complete.');
};

run().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
