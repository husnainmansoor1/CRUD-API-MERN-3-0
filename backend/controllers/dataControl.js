const dataProfile = require("../models/dataProfile");

const createData = async ({ author, title, description }) => {
  const created = await dataProfile.create({ author, title, description });
  return created;
};

const updateData = async (id, updateObject) => {
 
  const updated = await dataProfile.findByIdAndUpdate(id, updateObject, { new: true });
  return updated;
  
};

const deleteData = async (id) => {
  const deleted = await dataProfile.findByIdAndDelete(id);
  return deleted;
};

const getAllData = async () => {
  const result = await dataProfile.find();
  return result;
};

module.exports = {
  createData,
  updateData,
  deleteData,
  getAllData,
};
