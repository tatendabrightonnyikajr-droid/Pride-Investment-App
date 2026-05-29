
import 'dotenv/config';
import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import cors from 'cors';
import mysql2 from 'mysql2';

import{fileURLToPath} from 'url';
import{dirname} from 'path';
const _filename=fileURLToPath(import.meta.url);
const _dirname= dirname(_filename);


const app = express();
app.use(cors());
app.use(express.json());// this line is critical

app.post('/api/register', async (req, res)=>{
    const{name,email,password}=req.body;
    if(!name || !email || !password){
        return res.status(400).json({error: 'All fields required'});

    }
    const hashedPassword= await bcrypt.hash(password,10);
    const [result] = await db.query(
        'INSERT INTO users(name,email,password) VALUES (?,?,?)',
        [name,email,hashedPassword]
    );
    const token = jwt.sign({id: result.insertId, email}, process.env.JWT_SECRET,{expiresIn:'7d'});
    
});
const PORT = process.env.PORT || 5000;
    app.listen(PORT, ()=>{
        console.log(`server running on ${PORT}`);
    });
