const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const UserModel = require('./models/Users')


const app = express()
app.use(cors({origin: "http://localhost:5176", credentials:true}))
app.use(express.json())


mongoose.connect("mongodb+srv://Dhayanithi:project123@dhayanithi.ym3qu.mongodb.net/crud?retryWrites=true&w=majority&appName=Dhayanithi", {
    useNewUrlParser : true,
    useUnifiedTopology:true
})
.then( ()=> console.log("MongoDB Connected Successfully"))
.catch(err=>console.log)


app.get('/',(req,res)=>{
    UserModel.find({})
    .then(users => res.json(users))
    .catch(err => res.json(err))
})


app.post('/createUser', async(req,res)=>{
    try {
        const user = await UserModel.create(req.body)
        res.json(user)
    } catch (error) {
        res.status(500).json({error: error.message})
    }
})



app.get('/getUser/:id/', (req,res)=>{
    const id = req.params.id;
    UserModel.findById({_id:id})
    .then(users => res.json(users))
    .catch(err=>console.log(err))
})



app.put('/updateUser/:id', (req,res)=>{
    const id = req.params.id
    UserModel.findByIdAndUpdate({_id:id}, {name:req.body.name, email: req.body.email, age : req.body.age})
    .then(users => res.json(users))
    .catch(err=>console.log(err))
})


app.delete('/deleteUser/:id', (req,res)=>{
    const id = req.params.id;
    UserModel.findByIdAndDelete({_id:id})
    .then(users => res.json(users))
    .catch(err=>console.log(err))
})

app.listen(3983, ()=> console.log(`Your server is running on http://localhost:3983`))