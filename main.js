import express from 'express'
import mongoose from 'mongoose'
import { Company } from './model/schemas.js';
import path from 'path';

// import web from './web/index.html';

// app.use()

const app = express()
const port = 3000

const conn = mongoose.connect("mongodb://localhost:27017/company")

app.get('/', (req, res) => {
  res.sendFile(path.resolve('web/index.html'))
})

app.get('/generate', async (req, res) => {
  try {

    await Company.deleteMany({})
    let dummydata = [];
    const languages = ["Python", "JavaScript", "Java", "C++", "Ruby"];
    const cities = ["New York", "Jabalpur", "Mumbai", "London", "Tokyo"];
    const names = ["Harry", "Rohan", "Shubham", "Anjali", "Vikram", "Sneha", "Rahul", "Priya", "Amit", "Karan"];

    for (let i = 0; i < 10; i++) {
      dummydata.push({
        name: names[i],
        salary: Math.floor(Math.random() * 90000),
        language: languages[Math.floor(Math.random() * languages.length)],
        city: cities[Math.floor(Math.random() * cities.length)],
        ismanager: Math.random() > 0.5

      })

    }
    await Company.insertMany(dummydata)
    res.send("data inserted")
  }
  catch (e) {
    console.log(e)
  }
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
