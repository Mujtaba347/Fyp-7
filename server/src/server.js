require('dotenv').config();
const app = require('./app');
const db = require('./config/db'); // You'll need to implement this

const PORT = process.env.PORT || 5000;

// Connect to DB and start server
// db.connect().then(() => {
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
// });
