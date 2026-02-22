const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');
const authenticationController = require('../controllers/authentication');
const jwt = require('jsonwebtoken'); 

// Authentication route
router.route('/register').post(authenticationController.register);
router.route('/login').post(authenticationController.login);


router.route('/trips')
  .get(tripsController.tripsList)
  .post(authenticationController.authenticateJWT, tripsController.tripsAddTrip); 

router.route('/trips/:tripCode')
  .get(tripsController.tripsFindByCode)    
  .put(authenticationController.authenticateJWT, tripsController.tripsUpdateTrip)
  .delete(authenticationController.authenticateJWT, tripsController.tripsDelete);    

module.exports = router;
