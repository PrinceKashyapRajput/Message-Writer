const express = require('express');
const app = express();
// const userModel = require('./models/user')
// const dbConnection = require('./config/db')

app.set('view engine', 'ejs');

app.use(express.static('public'));

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.get('/', (req, res) => {
    res.render('index');
    console.log("The login page is rendered")
})
 

app.listen(3000)