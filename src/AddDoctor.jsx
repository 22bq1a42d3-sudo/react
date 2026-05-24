import React from 'react'
import { useState } from 'react'
import axios from 'axios'

export default function AddDoctor() {
  const[name,setName] = useState("")
  const[salary,setSalary] = useState("")
  const[specialization,setSpecialization] = useState("")
  const[gender,setGender] = useState("")
  const[age,setAge] = useState("")

  function handleSubmit(e){
    e.preventDefault()
    const newDoctor={
      name:name,
      salary:salary,
      specialization:specialization,
      gender:gender,
      age:age
    };
    axios.post("https://doc-back.onrender.com/doctors", newDoctor)
    .then(()=>{
      alert("Doctor added successfully")
      setName("")
      setSalary("")
      setSpecialization("")
      setGender("")
      setAge("")
    })
  }
  return (
    <div>
      Register here
      <form action="" onSubmit={handleSubmit}>
        <input 
        type="text"
        placeholder="enter doctor name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
        />

<br /><br />
        <input 
        type="text"
        placeholder="enter doctor salary"
        value={salary}
        onChange={(e)=>setSalary(e.target.value)}
        />
<br /><br />
        <input 
        type="text"
        placeholder="enter doctor specialization"
        value={specialization}
        onChange={(e)=>setSpecialization(e.target.value)}
        />
<br /><br />
        <input 
        type="text"
        placeholder="enter doctor age"
        value={age}
        onChange={(e)=>setAge(e.target.value)}
        />
<br /><br />

        

        <select name="" id="" >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
<br /><br />

        <button>Add doctor</button>
      </form> 
    
    </div>
  )
}
