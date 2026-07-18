const express = require("express");
const dotenv = require("dotenv");
const app = express();
app.use(express.json());

dotenv.config()
const cors = require('cors');
app.use(cors({
  origin: ['http://localhost:5174', 'http://localhost:4000'], 
  credentials: true, // Allow cookies
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));




const mongoose = require("mongoose");
mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log(" MongoDB Connected successfully");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
  });



  app.use("/files",express.static('upload') )
  
// Add a test route
const userRouter = require('./routers/user.routes')
app.use('/api/users', userRouter)

// add employer
const employerRouter = require('./routers/employer.route');
app.use('/api/employers', employerRouter);


// Appointment router

const AppointmentRouter = require('./routers/appointment.routes')
app.use('/api/appointments', AppointmentRouter)

const LoginRouter = require('./routers/user.routes')
app.use('/login', LoginRouter)

const SignupRouter = require('./routers/user.routes')
app.use('/login', SignupRouter)


// Role router
const RoleRouter = require('./routers/role.route')
app.use('/api/roles', RoleRouter)

// speciality router
const specialityRouter = require('./routers/speciality.route')
app.use('/api/specialities', specialityRouter)


const permissionRouter = require('./routers/permision.route');
app.use('/api/permissions', permissionRouter);


//History Router
const historyRouter = require('./routers/history.route');
app.use('/api/history', historyRouter);




const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Express server running at http://localhost:${PORT}/`);
});
