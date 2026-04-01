import './App.css'

// export default function ToDo({ founder, time ,istrue}) {
   
//  if (istrue) {
//     return(
//                <div style={{
//             color: 'red',
//             border: '2px solid salmon',
//             borderRadius: '2px',
//             width: '50%',
//             padding: '10px',
//             margin: '10px',
        
//         }}>
//             <h3>Founder:{founder} </h3>
//             <h3>time: {time}</h3>
//         </div>
//     )
//  }
//  return (
//       <div style={{
//             color: 'red',
//             border: '2px solid salmon',
//             borderRadius: '2px',
//             width: '50%',
//             padding: '10px',
//             margin: '10px',
        
//         }}>
//             <h3>Founder isn't found</h3>
//             <h3>time ---</h3>
//         </div>
//  )

// }

// export default function ToDo({founder,time,istrue}) {
//     return istrue ? <h3 className='salami'>founder: {founder}, time: {time}</h3> 
//     : <h3 className='salami'>founder not found, time:--time--</h3> 
// }

export default function Conditional ({founder,istrue,time}) {
    const displayTime=time?time :'time is not set'
    if (istrue) {
        return(
            <div>
                <h3 className='salami'>Founder : {founder? founder :'no founder found'} Time :{time? time :displayTime}</h3>
            </div>
        )
    }
    return(
        <div>
            <h3 className='salami'>No Data Available</h3>
        </div>
    )
}
