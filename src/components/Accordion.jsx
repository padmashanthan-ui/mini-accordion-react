import React, { useState } from 'react'
import { IoIosArrowDown,IoIosArrowUp } from "react-icons/io";

const Accordion = ({items}) => {

    const [open, setOpen] = useState(null)

    const handle = (index) =>{
        setOpen((prevIndex)=> prevIndex === index ? null : index)
    }
  return (
    <section>
        
    <div className='container'>
        {
            items.map((item,index)=>{
                return(
                <div className='Title' key={index} >
                    <div className='header' onClick={()=>handle(index)}>
                        <h1>{item.title}</h1>
                        <h1>{open !== index ? <IoIosArrowDown/> : <IoIosArrowUp/> }</h1>
                    </div>
                     
                        {
                            open === index && (
                                <div className='content'>

                                    {item.content}
                                </div>


                            )
                        }
                    </div>
                )
            })
        }
    </div>
    </section>
  )
}

export default Accordion