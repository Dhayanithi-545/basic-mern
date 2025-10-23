const express = require('express')
const mongoose = require('mongoose')
require('dotenv').config()
const cors = require("cors")
const app = express()
app.use(express.json())

app.use(cors())

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser : true,
    useUnifiedTopology : true,
})
.then(()=> console.log("MongoDB Connected Successfully"))
.catch((err)=>console.log(err))

const taskSchema = new mongoose.Schema({
    taskName : {type:String, required:true},
    description : {type: String, required:true}
}, {timestamps : true})

const todo = mongoose.model("todo", taskSchema)

app.get("/", (req,res)=>{
    res.send("Hellow welcome to To-Do app")
})

app.post("/mytodo", async (req,res)=>{
    try {
        const {taskName, description} = req.body;
        const newtask =  new todo({taskName, description})
        await newtask.save()
        res.status(201).json({message : "Task added succesfully", task : newtask})
    } catch (error) {
        console.log({message : error.message})
    }
})

app.get("/mytodo", async (req,res)=>{
    try {   
        const tasks = await todo.find()
        res.status(200).json({message : "Your Tasks : ", tasks})
    } catch (error) {
        console.log({message : error.message})
    }
})

const port = process.env.PORT || 3000
app.listen(port, (req,res)=>  console.log(`Your app is runnig in http://localhost:${port}`))