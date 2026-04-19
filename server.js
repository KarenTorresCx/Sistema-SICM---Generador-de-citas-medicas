const express = require("express");

// Rutas
const patientsRoutes = require("./routes/patients.routes");
const doctorsRoutes = require("./routes/doctors.routes");
const appointmentsRoutes = require("./routes/appointments.routes");

const PORT = 5000;
const api = express();

api.use(express.json());
api.use(express.static("public"));

// Rutas montadas
api.use("/patients", patientsRoutes);
api.use("/doctors", doctorsRoutes);
api.use("/appointments", appointmentsRoutes);

api.listen(PORT, () => {
    console.log("Servidor corriendo en http://localhost:5000");

});
