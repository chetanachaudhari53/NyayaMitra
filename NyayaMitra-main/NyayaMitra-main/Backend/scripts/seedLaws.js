const mongoose = require('mongoose');
const Law = require('../models/Law');
require('dotenv').config();

async function run() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('Missing MONGODB_URI in .env');
    process.exit(1);
  }
  await mongoose.connect(uri);

  const laws = [
    {
      act: 'Bharatiya Nyaya Sanhita, 2023',
      section: '103',
      title: 'Theft',
      text: 'Whoever, intending to take dishonestly any movable property out of the possession of any person without that person\'s consent, moves that property in order to such taking, is said to commit theft.',
      year: 2023,
      tags: ['BNS', 'Theft', 'Property'],
      sourceUrl: 'https://www.egazette.nic.in/'
    },
    {
      act: 'Bharatiya Nagrik Suraksha Sanhita, 2023',
      section: '35',
      title: 'Arrest without warrant',
      text: 'Any police officer may, without an order from a Magistrate and without a warrant, arrest any person who commits, in his presence, a cognizable offence.',
      year: 2023,
      tags: ['BNSS', 'Arrest'],
      sourceUrl: 'https://www.egazette.nic.in/'
    },
    {
      act: 'Indian Evidence Act, 1872',
      section: '65B',
      title: 'Admissibility of electronic records',
      text: 'Notwithstanding anything contained in this Act, any information contained in an electronic record which is printed on a paper, stored, recorded or copied in optical or magnetic media produced by a computer shall be deemed to be also a document, subject to certain conditions.',
      year: 1872,
      tags: ['Evidence', 'Electronic records'],
      sourceUrl: 'https://indiacode.nic.in/'
    }
  ];

  await Law.deleteMany({});
  await Law.insertMany(laws);
  console.log('Seeded laws:', laws.length);
  await mongoose.disconnect();
}

run().catch(err => { console.error(err); process.exit(1); });
