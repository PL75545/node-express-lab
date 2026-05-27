const express = require('express');
const app = express();
const port = 3000;

// Udostępnianie plików statycznych z folderu public (nasz index.html)
app.use(express.static('public'));

// Endpoint API zwracający dane w formacie JSON
app.get('/api/hello', (req, res) => {
    res.json({
        imie: "Mykola",
        nazwisko: "Vynnichyk",
        indeks: "PL75545"
    });
});

app.listen(port, () => {
    console.log(`Aplikacja testowa slucha na porcie ${port}`);
});