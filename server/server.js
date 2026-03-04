import express from 'express';

const app = express();
const PORT = process.env.PORT || 3001;

// serve static files from public directory
app.use('/public', express.static('./public'));
// serve static files from scripts 
app.use('/scripts', express.static('./public/scripts'));

// route for root URL of server
app.get('/', (req, res) => {
    res.status(200).send('<h1 style="text-align: center; margin-top: 50px;">UnEarthed API</h1>');
});

app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});