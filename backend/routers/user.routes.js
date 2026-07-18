const express = require('express');
const {
  getUser,
  Getfidelity,
  deleteUsers,
  getAllUsers,
  registerUser,
  updateUser,
  SignIn
  ,incremetCount
} = require('../controllers/user.controller');
const auth = require('../auth/midelware');

const router = express.Router();

// Always place more specific routes before dynamic ones
router.get("/fidelity/:userId", Getfidelity);

// Generic routes
router.get('/', getAllUsers);
router.get('/:id', getUser);
router.delete('/:id', deleteUsers);
router.patch('/:id', updateUser);
router.put('/:id/increment', incremetCount);

// Register & login
router.post('/register', registerUser);
router.post('/signin', SignIn);

module.exports = router;
