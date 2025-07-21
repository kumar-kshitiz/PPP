import express, {Application} from 'express';
import cors from 'cors';
import axios from 'axios';

const app: Application = express();

app.use(cors({
    origin: ["http://localhost:8080"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.json({ message: "Working" });
});

app.post('/predict',async (req,res)=> {
    const data = req.body;
    console.log(data);
    try{
        const pythonResponse = await axios.post('http://127.0.0.1:5000/predict',data);
        // console.log(pythonResponse);
        const prediction = pythonResponse.data;
        console.log(prediction);
        res.json(prediction);

    }catch(e){
        console.log("Python API call failed: ",e);
    }
});
  
app.listen(3000, () => {
    console.log("Server is running on port 3000");
}); 