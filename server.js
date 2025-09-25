import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import adminRoutes from './routes/adminRoutes.js';
import memberRoutes from './routes/memberRoutes.js';
import eventRoutes from './routes/eventRoutes.js';


dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());


const PORT = process.env.PORT || 5000;


mongoose.connect(process.env.MONGO_URI, {
useNewUrlParser: true,
useUnifiedTopology: true
}).then(()=> console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));


app.use('/api/admin', adminRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/events', eventRoutes);


app.get('/', (req,res)=> res.send('OSC Club API running'));


app.listen(PORT, ()=> console.log(`Server running on ${PORT}`));