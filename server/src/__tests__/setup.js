import 'dotenv/config';

// Use test DB
process.env.NODE_ENV = 'test';
process.env.MONGO_URI = process.env.MONGO_URI_TEST || 'mongodb://localhost:27017/dcc_test';
process.env.JWT_ACCESS_SECRET  = 'test_access_secret_min_32_chars_xxxxxxxx';
process.env.JWT_REFRESH_SECRET = 'test_refresh_secret_min_32_chars_yyyyyyyy';
