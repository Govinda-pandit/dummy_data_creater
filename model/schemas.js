import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
  name: String,
  salary: Number,
  language: String,
  City: String,
  ismanager: Boolean
});

export const Company = mongoose.model('Company', companySchema);