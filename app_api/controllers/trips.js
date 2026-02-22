const mongoose = require('mongoose');
const Trip = require('../models/travlr'); // Register model
const Model = mongoose.model('trips');

// GET: /trips - lists all the trips
// Regardless of outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsList = async (req, res) => {
    const q = await Model
        .find({}) // Return all record 
        .exec();

            // Uncomment the following line to show results of query
        // on the console
        // console.log(q);

    if(!q)
    { // Database returned no data
        return res
                .status(404)
                .json(err);
    }   else { // Return resulting trip list
            return res
                .status(200)
                .json(q);
    }
    
}; 

// GET: /trips/:tripCode - lists a single trip 
// Regardless of outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsFindByCode = async (req, res) => {
    const q = await Model
        .find({ code : req.params.tripCode }) // Return single record 
        .exec(); 

        // Uncomment the following line to show results of query
        // on the console
        // console.log(q);

    if(!q)
    { // Database returned no data
        return res
                .status(404)
                .json(err);
    }   else { // Return resulting trip list
            return res
                .status(200)
                .json(q);
    }
    
};

// POST: /trips - Adds a new Trip
// Regardless of outcome, response must include HTML status code
const tripsAddTrip = async (req, res) => {
  const newTrip = new Trip({
    code: req.body.code,
    name: req.body.name,
    length: req.body.length,
    start: req.body.start,
    resort: req.body.resort,
    perPerson: req.body.perPerson,
    image: req.body.image,
    description: req.body.description
  });

  try {
    const q = await newTrip.save();

    if (!q) {
      // Database returned no data
      return res
        .status(400)
        .json(err);
    } else {
      // Return new trip
      return res
        .status(201)
        .json(q);
    }

  } catch (err) {
    return res
      .status(400)
      .json(err);
  }

  // Uncomment the following line to show results of operation on the console
  // console.log(q);
};

// PUT: /trips/:tripCode – Updates a Trip
// Regardless of outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsUpdateTrip = async (req, res) => {

  // Uncomment for debugging
  console.log(req.params);
  console.log(req.body);

  try {
    const q = await Model
      .findOneAndUpdate(
        { 'code': req.params.tripCode },
        {
          code: req.body.code,
          name: req.body.name,
          length: req.body.length,
          start: req.body.start,
          resort: req.body.resort,
          perPerson: req.body.perPerson,
          image: req.body.image,
          description: req.body.description
        },
        { new: true }   // returns the updated document
      )
      .exec();

    if (!q) {
      // Database returned no data
      return res
        .status(400)
        .json({ message: 'Trip not found' });
    } else {
      // Return resulting updated trip
      return res
        .status(201)
        .json(q);
    }

  } catch (err) {
    return res
      .status(400)
      .json(err);
  }

  // Uncomment the following line to show results of operation
  // console.log(q);
};

const tripsDelete = async (req, res) => {
  const tripCode = req.params.tripCode;

  if (!tripCode) {
    return res.status(400).json({ message: 'tripCode is required' });
  }

  try {
    const deleted = await Model.findOneAndDelete({ code: tripCode }).exec();

    if (!deleted) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    return res.status(204).send();
  } catch (err) {
    return res.status(500).json(err);  
  }

  // Uncomment the following line to show results of operation
  // console.log(q) 
}; 


module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
    tripsDelete 
};  