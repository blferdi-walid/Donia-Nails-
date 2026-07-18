const express = require('express');
const auth = require('../auth/midelware')


const {
  createPermission,
  getAllPermissions,
  deletePermission,
} = require('../controllers/permision.controller');

const router = express.Router();

router.get('/',auth, getAllPermissions);
router.post('/',auth, createPermission);
router.delete('/:id',auth, deletePermission);

module.exports = router;