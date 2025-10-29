const mongoose = require('mongoose');
require('dotenv').config();

const uri = process.env.MONGODB_URI

async function connectToDatabase() {

    try {

        await mongoose.connect(uri);
        
    } catch (error) {

        console.error('Error connecting to MongoDB:', error);
        process.exit(1);

    }
 
}

module.exports = {connectToDatabase}