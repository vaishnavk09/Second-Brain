import express = require('express');
import jwt = require('jsonwebtoken');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
	res.json({ message: 'SecondBrain server is running' });
});

const PORT = 3000;

app.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`);
});