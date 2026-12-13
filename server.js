const express = require('express');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.json({
        name: 'Ayesha Waqar',
        registrationId: 'INFT231101099',
        technology: 'Node.js, Express and Docker',
        status: 'Running Successfully'
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend running on port ${PORT}`);
});
