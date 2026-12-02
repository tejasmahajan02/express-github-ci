const express = require("express");

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    return res.send({
        message : 'Express Github CI'
    })
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Application is running on server : http://localhost:${PORT}`);
});