const dotenv = require("dotenv");
dotenv.config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/User");

const createAdmin = async () => {
  try {
    await connectDB();

    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error("Please configure admin details in your .env file.");
    }

    if (ADMIN_PASSWORD.length < 12) {
      throw new Error("Admin password must contain at least 12 characters.");
    }

    let adminUser = await User.findOne({
      email: ADMIN_EMAIL
    });

    if (adminUser) {
      adminUser.role = "admin";
      await adminUser.save();

      console.log("Existing account promoted to Admin!");
    } else {
      adminUser = await User.create({
        fullName: ADMIN_NAME,
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        role: "admin"
      });

      console.log("Admin account created successfully!");
    }

    console.log("Admin Email:", adminUser.email);
    console.log("Admin Role:", adminUser.role);

  } catch (error) {
    console.error("Admin Creation Error:", error.message);
  } finally {
    await mongoose.connection.close();
  }
};

createAdmin();