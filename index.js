
require ('dotenv').config()
require('module-alias/register')
const path = require('path')
const express = require('express')
const app = express()
const methodOverride = require('method-override')
const route = require('./routes')
const cors = require('cors')
const connectDB = require('@config/db');
const port = 3000

app.use(methodOverride('_method'));
app.use(express.json()) 
app.use(express.urlencoded({ extended: true })) 

app.use(cors({
  origin: 'http://localhost:5173',//fix
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'], 
  credentials: true
}));

app.use(express.static(path.join(__dirname, 'public')))

route(app)

connectDB();

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`)
});