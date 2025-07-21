const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();

app.use(cors({
    origin: ["https://ppp-eta-six.vercel.app"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.json({ message: "Working" });
});

app.post('/predict', async (req, res) => {
    const data = req.body;
    console.log(data);
    try {
        const pythonResponse = await axios.post('https://ppp-3.onrender.com/predict', data);
        const prediction = pythonResponse.data;
        console.log(prediction);
        res.json(prediction);
    } catch (e) {
        console.log("Python API call failed: ", e);
        res.status(500).json({ error: "Python API call failed" });
    }
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
