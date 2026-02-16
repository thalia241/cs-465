// Bring in the DB connection and the Trip schema
const Mongoose = require('./db');
const Trip = require('./travlr');

// Read seed datat from json file
var fs = require('fs');
var trips = JSON.parse(fs.readFileSync('./data/trips.json','utf8'));

// delete any existing recors, then insert seed data
const seedDB = async () => {
    await Trip.deleteMany({});
    await Trip.insertMany(trips);
};

// Close the mongoDB connection and exit
seedDB().then(async () => {
    console.log('Seeding DB:', Mongoose.connection.name);
    console.log('Trips sample:', trips[0].perPerson);
    await Mongoose.connection.close();
    process.exit(0);
}); 