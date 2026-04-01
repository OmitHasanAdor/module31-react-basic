import './App.css'
import ToDo from './ToDo'
import Mujahid from './Mujahid'
import Amir from './Amir'
function App() {
  const Mujahids =['Hasan','Omit','Ador']
  const ArrOfObj=[
    {name:'Hasan',age:20,job:'Web Dev'},
    {name:'Omit',age:22,job:'app Dev'},
    {name:'Ador',age:24,job:'unemployeed'}
  ]


  return (
    <>
    {
      ArrOfObj.map((obj,index)=><Amir key={index} amir={obj.name} age={obj.age} job={obj.job}></Amir>)
    }


    {
      Mujahids.map((mujahid,index)=><Mujahid key={index} mujahid={mujahid}></Mujahid>)
    }
 <Person name="Hasan" tech="JS"></Person>
 <Person name="Omit" tech="Python"></Person>
 <Person name="Ador" tech="Java"></Person>
 <Job name="Nasah" tech="C++"></Job>
 <Job name="Tiom" tech="C#"></Job>
 <Job name="Roda" tech="Rust"></Job>
 <Salami name="Roda" tech="Rust"></Salami>
 <Salami name="Roda" tech="Java"></Salami>
 <Salami name="Roda" ></Salami>
 <ToDo founder="Hasan" time="March" istrue={true}></ToDo>
 <ToDo founder="Hasan" time="March" istrue={false}></ToDo>
 <ToDo founder="Hasan" time="" istrue={true}></ToDo>
    </>
  )
}
// const {name , tech}={name: 'Roda', tech: 'Python'}

function Salami ({name , tech='none'}) {
  console.log({name , tech})
  return(
    <div className='salami'>
       <h3>Name :{name}</h3>
      <p>Technology :{tech}</p>
    </div>
  )
}



function Person (props) {
  return(
    <div style={{
      color:'red',
      border:'2px solid salmon',
      borderRadius:'2px',
      width:'50%',
      padding:'10px',
      margin:'10px'
    }}>
      <h3>Name :{props.name}</h3>
      <p className='params'>Technology : {props.tech}</p>
    </div>
  )
}

function Job (props) {
  const jobStyle={
    color:'green',
    border:'2px solid green',
      borderRadius:'2px',
      width:'50%',
      padding:'10px',
      margin:'10px'

  }
  return(
    <div style={jobStyle}>
      <h3>Name :{props.name}</h3>
      <p className='params'>Technology :{props.tech}</p>
    </div>
  )
}

export default App
