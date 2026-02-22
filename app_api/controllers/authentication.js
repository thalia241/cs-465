const mongoose = require('mongoose');
const User = require('../models/users');
const passport = require('passport'); 

const register = async (req, res) => {
  // Validate message to ensure that all parameters are present
  if (!req.body.name || !req.body.email || !req.body.password) {
    return res
      .status(400)
      .json({ message: 'All fields required' });
  }

  const user = new User({
    name: req.body.name,      // Set User name
    email: req.body.email,    // Set e-mail address
    password: ''              // Start with empty password
  });

  user.setPassword(req.body.password); // Set user password

  try {
    const q = await user.save();

    if (!q) {
      // Database returned no data
      return res
        .status(400)
        .json({ message: 'Registration failed' });
    } else {
      // Return new user token
      const token = user.generateJWT();
      return res
        .status(200)
        .json(token);
    }

  } catch (err) {
    return res
      .status(400)
      .json(err);
  }
};

const login = (req, res) => { 
    // Validate message to ensure that email and password are present. 
    if (!req.body.email || !req.body.password) { 
      return res 
        .status(400) 
        .json({"message": "All fields required"}); 
    } 
 
    // Delegate authentication  to passport module 
    passport.authenticate('local', (err, user, info) => { 
      if (err) { 
        // Error in Authentication Process 
        return res 
          .status(404) 
          .json(err); 
      } 
       
      if (user) { // Auth succeeded - generate JWT and return to caller 
        const token = user.generateJWT(); 
        res 
          .status(200) 
          .json({token}); 
      } else { // Auth failed return error 
        res 
          .status(401) 
          .json(info); 
      } 
    })(req, res); 
}; 

const jwt = require('jsonwebtoken');

// Method to authenticate our JWT
function authenticateJWT(req, res, next) {
  // console.log('In Middleware');

  const authHeader = req.headers['authorization'];
  // console.log('Auth Header: ' + authHeader);

  if (authHeader == null) {
    console.log('Auth Header Required but NOT PRESENT!');
    return res.sendStatus(401);
  }

  const headers = authHeader.split(' ');
  if (headers.length < 2) {
    console.log('Not enough tokens in Auth Header: ' + headers.length);
    return res.sendStatus(401);
  }

  const token = headers[1];
  // console.log('Token: ' + token);

  if (token == null) {
    console.log('Null Bearer Token');
    return res.sendStatus(401);
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, verified) => {
    if (err) {
      return res.status(401).json('Token Validation Error!');
    }

    req.auth = verified; // Set the auth param to the decoded object
    next(); // Continue to the protected route
  });
}

module.exports = {
  register,
  login,
  authenticateJWT
}; 