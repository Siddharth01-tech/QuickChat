const express = require('express')
const connectdb =require('./config/db')

const app = express();

app.connectdb();

module.exports=app;