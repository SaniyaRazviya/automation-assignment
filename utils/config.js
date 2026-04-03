const config = {
  baseUrl: process.env.BASE_URL || 'http://localhost:3000',
  username: process.env.AA_USERNAME || 'testuser@example.com',
  password: process.env.AA_PASSWORD || 'testpassword',
  defaultTimeout: 30000,
  navigationTimeout: 60000,
  viewportWidth: 1920,
  viewportHeight: 1080,
};

module.exports = { config };
