import express from 'express';
import { getFactorial, getFib, getFibMatrixExp, getFibO } from './lib/utils.js';

const PORT = 8080;
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Home Calculator');
})

app.get('/add', async(req, res) => {
    let sum = 0;
    for(const key in req.query) {
        sum += Number(req.query[key]);
    }

    res.json({result: sum});
})

app.get('/add/:a/:b', async(req, res) => {
    const { a, b } = req.params;
    if(!a || !b) {
        res.send("You are not from this world");
    }
    else {
        res.json({result: Number(a) + Number(b)});
    }
})

app.get('/fact/:num', async(req, res) => {
    const params = req.params;
    let fact: number = Number(params.num);
    
    const result = getFactorial(fact);
    res.json({result: result});
})

app.get('/fib/:num', async(req, res) => {
    const num = Number(req.params.num);
    if(!num) {
        res.send("You sure you aren't alien?");
    }
    else {
        res.json({result: getFib(num)});
    }
})

app.get('/fib/o2/:num', async(req, res) => {
    const num = Number(req.params.num);
    if(!num) {
        res.send("You sure you aren't alien?");
    }
    else {
        res.json({result: getFibMatrixExp(num)});
    }
})

app.get('/fib/o/:num', async(req, res) => {
    const num = Number(req.params.num);
    if(!num) {
        res.send("You sure you aren't alien?");
    }
    else {
        res.json({result: getFibO(num)});
    }
})

app.listen(PORT, () => console.log(`Calculator surver started running at port ${PORT}`));