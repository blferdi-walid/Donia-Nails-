const express = require('express');
const auth = require('../auth/midelware')


const {
  createSpeciality,
  getAllSpecialities,
  deleteSpeciality,
} = require('../controllers/speciality.controller');

const router = express.Router();

router.get('/', getAllSpecialities);
router.post('/', createSpeciality);
router.delete('/:id', deleteSpeciality);

module.exports = router;