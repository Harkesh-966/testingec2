const express = require('express');
const app = express();
const PORT = 5000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({message: "API is working"})
})

app.listen(PORT, () => {
    console.log(`Server Running on PORT ${PORT}`);
})