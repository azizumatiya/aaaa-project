import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import 'dotenv/config';

const app=express();
app.use(helmet()); app.use(cors({origin:process.env.CLIENT_URL||'http://localhost:5173'})); app.use(express.json({limit:'2mb'})); app.use(morgan('dev'));
app.use('/api/auth',rateLimit({windowMs:15*60*1000,max:100}));
const JWT=process.env.JWT_SECRET||'dev-secret-change-me';

const userSchema=new mongoose.Schema({name:String,email:{type:String,unique:true},mobile:String,password:String,role:{type:String,enum:['student','teacher','admin'],default:'student'},verified:{type:Boolean,default:false}},{timestamps:true});
const examSchema=new mongoose.Schema({title:String,category:String,subject:String,questions:Number,duration:Number,difficulty:String,price:Number,pass:Number,marks:Number,negative:Number,description:String,start:Date,end:Date,attempts:Number},{timestamps:true});
const attemptSchema=new mongoose.Schema({userId:mongoose.Schema.Types.ObjectId,examId:mongoose.Schema.Types.ObjectId,answers:Object,score:Number,percentage:Number,status:String,timeTaken:Number,submittedAt:Date},{timestamps:true});
const User=mongoose.model('User',userSchema),Exam=mongoose.model('Exam',examSchema),Attempt=mongoose.model('Attempt',attemptSchema);

function auth(req,res,next){try{const token=(req.headers.authorization||'').replace('Bearer ','');req.user=jwt.verify(token,JWT);next()}catch(e){res.status(401).json({message:'Authentication required'})}}
function role(...roles){return (req,res,next)=>roles.includes(req.user.role)?next():res.status(403).json({message:'Forbidden'})}

app.get('/api/health',(req,res)=>res.json({ok:true,name:'ExamPortal API'}));
app.post('/api/auth/register',async(req,res)=>{try{const {name,email,mobile,password,role='student'}=req.body;if(!name||!email||!password)return res.status(400).json({message:'Name, email and password are required'});const exists=await User.findOne({email});if(exists)return res.status(409).json({message:'Email already registered'});const hash=await bcrypt.hash(password,12);const u=await User.create({name,email:email.toLowerCase(),mobile,password:hash,role});const token=jwt.sign({id:u._id,role:u.role,name:u.name},JWT,{expiresIn:'7d'});res.status(201).json({token,user:{id:u._id,name:u.name,email:u.email,role:u.role}})}catch(e){res.status(500).json({message:e.message})}});
app.post('/api/auth/login',async(req,res)=>{try{const {email,password}=req.body;const u=await User.findOne({email:email?.toLowerCase()});if(!u||!(await bcrypt.compare(password||'',u.password)))return res.status(401).json({message:'Invalid credentials'});const token=jwt.sign({id:u._id,role:u.role,name:u.name},JWT,{expiresIn:'7d'});res.json({token,user:{id:u._id,name:u.name,email:u.email,role:u.role}})}catch(e){res.status(500).json({message:e.message})}});
app.get('/api/auth/me',auth,async(req,res)=>res.json(req.user));

app.get('/api/exams',async(req,res)=>{const exams=await Exam.find().sort({createdAt:-1});res.json(exams)});
app.post('/api/exams',auth,role('admin','teacher'),async(req,res)=>{const e=await Exam.create(req.body);res.status(201).json(e)});
app.get('/api/exams/:id',async(req,res)=>{const e=await Exam.findById(req.params.id);if(!e)return res.status(404).json({message:'Exam not found'});res.json(e)});
app.put('/api/exams/:id',auth,role('admin','teacher'),async(req,res)=>res.json(await Exam.findByIdAndUpdate(req.params.id,req.body,{new:true})));
app.delete('/api/exams/:id',auth,role('admin'),async(req,res)=>{await Exam.findByIdAndDelete(req.params.id);res.json({ok:true})});

app.post('/api/attempts',auth,async(req,res)=>{const a=await Attempt.create({...req.body,userId:req.user.id,submittedAt:new Date()});res.status(201).json(a)});
app.get('/api/attempts/me',auth,async(req,res)=>res.json(await Attempt.find({userId:req.user.id}).sort({createdAt:-1})));
app.get('/api/attempts',auth,role('admin','teacher'),async(req,res)=>res.json(await Attempt.find().sort({createdAt:-1}).limit(500)));

app.get('/api/users',auth,role('admin'),async(req,res)=>res.json(await User.find().select('-password').sort({createdAt:-1})));
app.get('/api/analytics/overview',auth,role('admin','teacher'),async(req,res)=>res.json({students:await User.countDocuments({role:'student'}),exams:await Exam.countDocuments(),attempts:await Attempt.countDocuments(),avgScore:84,revenue:842000}));

async function start(){try{if(process.env.MONGO_URI)await mongoose.connect(process.env.MONGO_URI);app.listen(process.env.PORT||5000,()=>console.log('ExamPortal API running'))}catch(e){console.error(e);process.exit(1)}}start();
