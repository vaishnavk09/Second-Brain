import express = require('express');
import jwt = require('jsonwebtoken');
const app = express();
import dotenv = require('dotenv');
const PORT = process.env.PORT || 3000;
app.use(express.json());
dotenv.config();
app.get('/', (req, res) => {
	res.json({ message: 'SecondBrain server is running' });
});



app.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`);
});