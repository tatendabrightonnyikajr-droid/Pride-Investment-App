

import dotenv from 'dotenv'
dotenv.config();
import db from './database.js';
import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import cors from 'cors';
import mysql2 from 'mysql2';
import nodemailer from 'nodemailer'



import{fileURLToPath} from 'url';
import{dirname} from 'path';

const _filename=fileURLToPath(import.meta.url);
const _dirname= dirname(_filename);

const app = express();
const PORT=process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET;
//register endpoint
const authenticateToken = (req,res,next)=>{
    const authHeader =req.headers ['authorization'];
    const token = authHeader && authHeader.split('')[1];
    if(!token) return res.status(401).json({message:'No token'});
    jwt.verify(token, process.env. JWT_SECRET || 'secretkey',(err,user)=>{
        if(err) return res.status(403).json ({message:'Invalid token'});
        req.user = user;
        next();
    });
    
};
// email transporter (consfigure with your email)
const transporter = nodemailer.createTransport({
    service:'gmail',
    auth:{
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

//ROUTES

app.post('/api/register', async (req,res)=>{  
    console.log('Body received:',req.body);//added this 
    try{

        const{name,email,password,role}=req.body;
        const hashedPassword= await bcrypt.hash(password,10);
        const[result]=await db.query(
            'INSERT INTO users(name,email,role,password) VALUES (?,?,?,?)',
            [name,email,role,hashedPassword]
        );
        const token = jwt.sign( 
            {id: result.insertId, role},
            process.env.JWT_SECRET,
            {expiresIn: '7d'}
        );
        //send token + message in one response
        return res.status(201).json({
            token,
            user: {
                id: result.isertId,
                 name, 
                 email,
                 role
                 
                },
            message: 'Sign Up successful! redirecting....'
        });
    }catch(error){
        console.error('signup error:',error);
        return res.status(500).json({error: 'Internal Server Error!'});
    }
});

    app.post('/api/login', async(req,res)=>{
        try{
            const{email, password}= req.body;
            if(!email || !password){
                return res.status(400).json({error:'Email and password required'});
            }
            const [rows] = await db.query('SELECT * FROM users WHERE email= ?', [email]);
            if (rows.length === 0){
                return res.status(401).json({error: 'invalid credentials'});
            }
            const user = rows[0];
            const match = await bcrypt.compare(password, user.password);
            if(!match){
                return res.status(401).json({error: 'Inavlid Credentials'});
            }
            const token = jwt.sign(
                {id: user.id, role:user.role},
                 process.env.JWT_SECRET,
                 {expiresIn:'7d'});
                return res.status(200).json({
                    token,
                    user:{
                        id: user.id,
                        email: user.email,
                        role: user.role

                    },
                    message:'Login successful!.... redirecting'
        });
        }catch(error){
            console.error('Login error:', error);
            return res.status(500).json({error:'Internal server error'});
        }
    });
    app.get('/api/products',(req,res)=>{
        const {search, category}=req.query;
        let sql = 'SELECT id, name, price,emoji as image, category FROM products WHERE 1=1';
        const params = [];
        if (search && search.trim() !== ''){
            sql += ' AND name LIKE ?';
            params.push(`%${search}%`);

        }
        if (category && category.trim() !== 'All'){
            sql += ' AND category LIKE =?';
            params.push(category);
        }
        console.log('SQL:',sql,'Params',params);
        db.query(sql, params, (err, results)=>{
            if(err){
                console.error('SQL ERROR:', err)
                return res.status(500).json({error: err.message});

            }
            console.log('Results: ', results.length);
            res.json(results);
        });
    });

    app.get('/api/categories', async (req,res)=>{
        try{
            const [rows]= await pool.query('SELECT DISTINCT categorym FROM products ORDER BY category');
            const categories =rows.map(r=> r.category);
            res.json(['All',...categories]);

        }catch(err){
            res.status(500).json({error: err.message});
        }
    });
    app.get('/api/branches', async (req,res)=>{
        try{
            const[rows]= await pool.query ('SELECT id, name, address FROM branches');
            res.json(rows);

        }catch(err){
            res.status(500).json({error: err.message});
        }
    });
    app.post('api/oders', authenticateToken, async(req,res)=>{
        const{items, totalAmount, branchId,collectionDate}=req.body;
        const userId= req.user.id;
        const connection = pool.getConnection();
        await connection.beginTransaction();

        try{
            //Insert order
            const[orderRes] = await connection.query(
                'INSERT INTO orders (user_id, branch_id, total_amount, collection_date) VALUES (?,?,?,?)',
                [userId, branchId,totalAmount,collectionDate]
            );
            const orderId = orderRes.insertId;
            // Insert order items and update stock
            for (const item of items){
                await connection.query(
                    'INSERT INTO order_items(order_id, product_id, quantity,price)VALUES(?,?,?,?)',
                    [orderID,item.productId, item.quantity, item.price]
                );
                await connection.query ('UPDATE products SET stock= stock -? WHERE id -?',[item.quantity,item.productId]);

            }
            await connection.commit();

            //fetch user email and branch name for receipt

            const[userRows]=await pool.query('SELECT email, name FROM users WHERE id =?',[userId]);
            const[branchRows]=await pool.query('SELECT name FROM branches WHERE id=?,[branchId]');
            const userEmail = userRows[0].email;
            const branchName = branchRows[0].name;

            //send email receipt (async, dont wait)

            const emailHtml= `
            <h2> Oder confirmation #${orderId}</h2>
            <p> Thank you for shopping at Pride Hardware! </p>
            p><strong>total:</strong>$${totalAmount}</p>
            <p><strong>Collection Branch: </strong>${branchName}</p>
            <p><strong>Collection Date: </strong>${collectionDate}</p>
            <h3>Items:</h3>
            <ul>${items.map( i=> `<li>${i.name} x${i.quantity}-$${i.price}</li>`).join('')}</ul>

            `;
            transporter.sendMail({
                from: `"Pride Hardware" <${process.env.EMAIL_USER}>`,
                to: userEmail,
                subject:`Your Order Receipt #${orderId}`,
                html:emailHtml
            }).catch(console.error);
            res.status(201).json({message: 'Order placed', orderId});
        }catch(err){
            await connection.rollback();
            res.status(500).json({error:err.message});
        }finally{
            connection.release();
        }
    });
app.listen(process.env.PORT,()=>console.log(`Server running on port ${process.env.PORT}`));