import express from 'express';
const app = express()
import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors';
import morgan from 'morgan';
import connectDB from './config/db.js';
import authRouter from './routers/authRouter.js';
import courseRouter from './routers/courseRoutes.js';
import categoryRouter from './routers/categoryRoutes.js';




//connecte to db
connectDB();

app.use(express.json())

app.use(cors());

app.use('/api/auth', authRouter);
app.use('/api/courses', courseRouter);
app.use('/api/categories', categoryRouter);

if(process.env.NODE_ENV === 'dev'){
    app.use(morgan('dev'));
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
