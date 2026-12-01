const express = require('express');
const helmet = require('helmet');
const fs = require('fs');
const path = require('path');
const signupRouter = require('./routes/signup');

const app = express();

// Make sure the storage folder exists for the saved sign-ups
const storageFolder = path.join(__dirname, 'storage');
if (!fs.existsSync(storageFolder)) {
    fs.mkdirSync(storageFolder);
}

app.use(helmet());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api', signupRouter);

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
