const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const routes = require("./Routes/index");
const app = express();
app.use(express.json());
app.use(cors());
const path = require('path');
app.use('/uploads', express.static('uploads'));


app.use("/api", routes);

// MongoDB connection
const bootstrap = async () => {
	try {
		await mongoose.connect("mongodb://127.0.0.1:27017/eshop");
		console.log("MongoDB connected ");

		app.listen(5000, () => console.log("Server running on port 5000 "));
	} catch (error) {
		console.error("Failed:", error.message);
		process.exit(1);
	}
};

bootstrap();