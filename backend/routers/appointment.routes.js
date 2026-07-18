const express = require("express");
const auth = require('../auth/midelware')
const router = express.Router();

const {updateItem,GetAppointmentByDay, ReservedDates, CreateAppointment, DeleteAppointment ,MyAppointmnet,getAllAppointment} = require('../controllers/appointment.controller')



router.post('/', CreateAppointment);
router.delete('/:id', DeleteAppointment);
router.get('/', getAllAppointment);
router.get('/:id', MyAppointmnet);
router.get('/reserved-dates', ReservedDates);
router.get("/day", GetAppointmentByDay);
router.put("/:id", updateItem);



module.exports = router
