const registerModel = require("../models/registerModel");

const bcrypt = require("bcrypt");


//Create
const createRegister = async ({ name, email, password }) => {
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const created = await registerModel.create({
      name,
      email,
      password: hashedPassword,
    });
    console.log("Registration Complete", created);
  } catch (error) {
    console.error("Error: ", error.message);
  }
};

module.exports = {
  createRegister,
};
