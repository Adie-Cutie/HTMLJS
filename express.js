//Express
const FileSystem = require('fs');
const exprss = require('express');
const app = exprss();
const port = 3000;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
app.get('/', (req, res) => {
    FileSystem.readFile('./myapp.html', 'utf8', (err, data) => {
        if (err) {
            res.status(500).send('Error reading file');
            return;
        }
        res.send(data);
    });
});
app.get('/about', (req, res) => {
    res.send('This is the about page.');
});
app.get('/contact', (req, res) => {
    FileSystem.readFile('./contact.html', 'utf8', (err, data) => {
        if (err) {
            res.status(500).send('Error reading file');
            return;
        }
        res.send(data);
    });
});