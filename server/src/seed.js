import mongoose from 'mongoose'; import bcrypt from 'bcryptjs'; import 'dotenv/config';
const userSchema=new mongoose.Schema({name:String,email:String,mobile:String,password:String,role:String});
const examSchema=new mongoose.Schema({title:String,category:String,subject:String,questions:Number,duration:Number,difficulty:String,price:Number,pass:Number,marks:Number,negative:Number,description:String,start:String,end:String,attempts:Number});
const User=mongoose.model('User',userSchema),Exam=mongoose.model('Exam',examSchema);
await mongoose.connect(process.env.MONGO_URI||'mongodb://127.0.0.1:27017/examportal');
await User.deleteMany({}); await Exam.deleteMany({});
const pass=await bcrypt.hash('Password123!',12);
await User.insertMany([{name:'Alex Student',email:'student@examportal.com',password:pass,role:'student'},{name:'Demo Teacher',email:'teacher@examportal.com',password:pass,role:'teacher'},{name:'Portal Admin',email:'admin@examportal.com',password:pass,role:'admin'}]);
await Exam.insertMany([
{title:'Python Programming Mastery',category:'Programming',subject:'Python',questions:40,duration:60,difficulty:'Intermediate',price:0,pass:40,marks:100,negative:.25,attempts:2,description:'Python fundamentals and practical problem solving.'},
{title:'Modern Web Development',category:'Web Development',subject:'React',questions:50,duration:75,difficulty:'Advanced',price:299,pass:50,marks:100,negative:.25,attempts:1,description:'HTML, CSS, JavaScript and React assessment.'}
]);
console.log('Seed complete');process.exit(0);
