import 'dotenv/config';
import app from './app.js';

app.get('/',(req,res)=>{
    res.send ("Sever Started asds")
});

const serverport = process.env.SERVERPORT

app.listen(serverport,()=>{
console.log(`server started at ${serverport}`);
})