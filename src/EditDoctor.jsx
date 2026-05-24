import React, { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'

export default function EditDoctor() {

  const[name,setName] = useState("sai")
    const[salary,setSalary] = useState("")
    const[specialization,setSpecialization] = useState("")
    const[gender,setGender] = useState("")
    const[age,setAge] = useState("")

useEffect(()=>{
loadDoctors()
},[])
    const {id} = useParams()
    function loadDoctors(){
      axios.get(`https://doc-back.onrender.com/doctors/${id}`)
      .then((mani)=>{
        console.log(mani.data);
        setName(mani.data.name);
        setGender(mani.data.gender);
        setAge(mani.data.age);
        setSalary(mani.data.salary);
        setSpecialization(mani.data.specialization)
      })
    }

    function updateDoctor(e){
      e.preventDefault()
axios.put(`https://doc-back.onrender.com/doctors/${id}`,{
  name,
  salary,
  age,
  gender,
  specialization
}).then(()=>{
  alert("Doctor updated successfully")
})

    }


  return (
    <div>
      UPDATE DOCTOR


      <div>
      
      <form action="" onSubmit={updateDoctor}>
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

        <button>Update doctor</button>
      </form> 
    
    </div>
    </div>
  )
}
