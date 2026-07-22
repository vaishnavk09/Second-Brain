import mongoose from 'mongoose';

import dotenv from 'dotenv';
dotenv.config();
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/secondbrain';

mongoose.connect(MONGODB_URI);


const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', () => {
	console.log('connected to database');
});

const UserSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,

});

const User = mongoose.model('User', UserSchema);

const NoteSchema = new mongoose.Schema({
    title: String,
    content: String,
    user: String,
    createdAt: Date,
    updatedAt: Date,
});
