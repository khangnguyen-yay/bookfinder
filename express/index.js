const express = require("express");
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const axios = require("axios");
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
//app.use(express.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cors());
const route = express.Router();
const port = process.env.PORT || 5001;app.use('/v1', route);
app.listen(port, () => {    
  console.log(`Server listening on port ${port}`);
});

route.get('/simple-get', (req, res) => {
  res.send("here");
});

route.get('/dynamic-get/:text', (req, res) => {
  res.send(req.params.text);
});

route.get('/pokemon/:name', async (req, res) => {
  const pokemonName = req.params.name.toLowerCase();

  try {
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
    
    const pokemonData = {
      name: response.data.name,
      id: response.data.id,
      height: response.data.height,
      weight: response.data.weight,
    };

    res.json(pokemonData);
  } catch (error) {
    res.status(404).send({ error: "Pokémon not found!" });
  }
});

//http://localhost:5001/v1/book/mystery
route.get('/book/:subject', async (req, res) => {
  const bookSubject = req.params.subject.toLowerCase();
 try {
  const response = await axios.get(`https://openlibrary.org/subjects/${bookSubject}`);

  const works = response.data.works;
  const randInd = Math.floor(Math.random() * works.length);
  const randBook = works[randInd];

  const bookData = {
    title: randBook.title,
    //authors is array
    author: randBook.authors[0].name
  };

  res.json(bookData);

} catch (error) {
  res.status(404).send({ error: "Book not found!" });
  }
});

const db = mysql.createConnection({
  host: '127.0.0.1',
  user: 'root',
  password: 'ihigmcbs1',
  database: 'devxhw',
  port: 3306
});

db.connect((err) => {
  if (err) {
    console.error('Error connecting to the database:', err.message);
  } else {
    console.log('Connected to the MySQL database.');
  }
});


route.post('/add-book', (req, res) => {
  const { titleResponse, authorResponse } = req.body;
  console.log('Received body:', req.body);
  const query = 'INSERT INTO books (bookTitle, bookAuthor) VALUES (?, ?)';
  
  db.query(query, [titleResponse, authorResponse], (err, result) => {
    if (err) {
      return res.status(500).send('Error adding book to the database.');
    }
    res.status(200).send('Book added successfully.');
  });
});

route.post('/clear-books', (req, res) => {
  const query = 'TRUNCATE books';
  
  db.query(query, (err, result) => {
    if (err) {
      return res.status(500).send('Error clearing table.');
    }
    res.status(200).send('Table cleared successfully')
  })
});

route.get('/get-books', (req, res) => {
  const query = 'SELECT bookTitle FROM books';
  db.query(query, (err, result) => {
    if (err) {
      return res.status(500).send('Error getting table');
    }
    res.json(result);
  })
})


route.post('/add-user', (req, res) => {
  const { email, password } = req.body;

  const query = 'INSERT INTO users (user_email, user_password) VALUES (?, ?)';
  
  db.query(query, [email, password], (err, result) => {
    if (err) {
      //return res.status(500).send('Error adding user to the database.');
      console.error('Error executing query:', err);
      return res.status(500).send(`Error adding book to the database: ${err.message}`);
    }
    res.status(200).send('User added successfully.');
  });
});

route.post('/verify-user', (req, res) => {
  const { email, password } = req.body;

  const query = 'SELECT * FROM users WHERE user_email = ? AND user_password = ?';
  console.log(email, password);
  db.query(query, [email, password], (err, results) => {
    if (err) {
      console.error('Error executing query:', err); // Log the full error details
      return res.status(500).send(`Error adding book to the database: ${err.message}`);
    }

    if (results.length > 0) {
      res.status(200).send('User verified successfully.');
    } else {
      res.status(401).send('Invalid email or password.');
    }
  });
});

