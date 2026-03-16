import express from 'express';
import giftsRouter from './routes/gifts.js';

const app = express();
const PORT = process.env.PORT || 3001;

// serve static files from public directory
app.use('/public', express.static('..client/public'));
// serve static files from scripts 
app.use('/scripts', express.static('..client/public/scripts'));
// serve files from gifts
app.use('/gifts', giftsRouter);

// debug route
console.log("Mounting gifts router at /gifts");
// route for root URL of server
app.get('/', (req, res) => {
    res.status(200).send('<h1 style="text-align: center; margin-top: 50px;">UnEarthed API</h1>');
});

app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});