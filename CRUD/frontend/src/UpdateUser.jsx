import React, { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import axios from "axios"

const UpdateUser = () => {
    const {id} = useParams()
    const [name, setName] = useState()
    const [email, setEmail] = useState()
    const [age, setAge] = useState()
    const navigate = useNavigate()

    useEffect(()=>{
        axios.get("http://localhost:3983/getUser/"+id)
        .then(result => {
            console.log(result)
            setName(result.data.name)
            setEmail(result.data.email)
            setAge(result.data.age)
        
    })
        .catch(err => console.log(err))
    },[])


    const Update = (e)=>{
        e.preventDefault();
        axios.put("http://localhost:3983/updateUser/" + id, {name,email,age})
        .then(res => {
            console.log(res)
            navigate('/')
        })
        .catch(err => console.log(err))
    }
    
  return (
    <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
        <div className="w-50 bg-white rounded p-3">
            <form onSubmit={Update}>
                <h2>Update User</h2>
                <div className='mb-2' ><label >Name<input type="text" value={name} onChange={(e)=>setName(e.target.value)} placeholder='Enter Name' className='form-control' /></label></div>
                <div className='mb-2' ><label>Enter Email<input value={email} onChange={(e)=>setEmail(e.target.value)} type="text" placeholder='Enter Email' className='form-control' /></label></div>
                <div className='mb-2' ><label>  Enter Age <input value={age} onChange={(e)=>setAge(e.target.value)} type="text" placeholder='Enter Age' className='form-control' /></label></div>
                <button className='btn btn-success' >Update</button>
            </form>
        </div>
    </div>
  )
}

export default UpdateUser
