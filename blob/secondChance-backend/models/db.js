
const { MongoClient } = require('mongodb');
const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://localhost:27017');

async function connectToDatabase() {
  await client.connect();
  return client.db('secondchance');
}

module.exports = { connectToDatabase, client };
