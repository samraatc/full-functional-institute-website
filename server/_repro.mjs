import 'dotenv/config';
import mongoose from 'mongoose';
const uri = process.env.MONGO_URI;
console.log('MONGO_URI present:', !!uri, uri ? uri.replace(/:[^:@/]+@/, ':***@').slice(0,60)+'...' : '');
try {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
  console.log('CONNECTED. readyState =', mongoose.connection.readyState);
  const { Certificate } = await import('./src/models/Certificate.model.js');
  const { Admission } = await import('./src/models/Admission.model.js');
  try {
    const c = await Certificate.find({}).sort({ createdAt: -1 }).limit(1).lean();
    console.log('Certificate.find OK, count:', c.length);
  } catch (e) { console.log('Certificate.find ERROR:', e.name, '-', e.message); }
  try {
    const a = await Admission.find({}).limit(1).lean();
    console.log('Admission.find OK, count:', a.length);
  } catch (e) { console.log('Admission.find ERROR:', e.name, '-', e.message); }
  await mongoose.disconnect();
} catch (e) {
  console.log('CONNECT ERROR:', e.name, '-', e.message);
}
process.exit(0);
