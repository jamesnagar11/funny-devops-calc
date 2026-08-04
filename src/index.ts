import express from 'express';
import { getFactorial } from './lib/utils.js';

const PORT = 8080;
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Home Calculator 1');
})

app.get('/add', async(req, res) => {
    let sum = 0;
    for(const key in req.query) {
        sum += Number(req.query[key]);
    }

    res.json({result: sum});
})

app.get('/fact/:num', async(req, res) => {
    const params = req.params;
    let fact: number = Number(params.num);
    
    const result = getFactorial(fact);
    res.json({result: result});
})

app.listen(PORT, () => console.log(`Calculator surver started running at port ${PORT}`));