import mongoose from 'mongoose';


const memberSchema = new mongoose.Schema({
name: String,
role: String,
department: String,
email: String,
year: String,
profileImage: String,
description: String
});


export default mongoose.model('Member', memberSchema);