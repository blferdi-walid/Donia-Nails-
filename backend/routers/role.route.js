const express = require("express");
const { createRole, getAllRoles ,deleteRole} = require("../controllers/role.controller");
const auth = require("../auth/midelware");

const router = express.Router();


router.post('/',createRole)
router.get('/',getAllRoles)
router.delete('/:id',deleteRole)



module.exports = router
