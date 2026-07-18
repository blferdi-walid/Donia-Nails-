const express = require('express');
const auth = require('../auth/midelware')

const { createEmployer ,getAllEmployers, singleEmployer,DeleteEmployer,upload} = require('../controllers/employer.controller');
const router = express.Router();

// Get all users

// Register new user
router.post('/',upload.single('image'), createEmployer);
router.delete('/:id', DeleteEmployer);
router.get('/', getAllEmployers);
router.get('/:id', singleEmployer);

module.exports = router;