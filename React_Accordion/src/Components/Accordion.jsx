import { useState } from 'react';
import "../css/Accordion.css"
import data from '../assets/data'   
const Accordion = () => {
    const [selected, setSelected] = useState(null);
    const handleSelection = (id)=>{
    //    if(selected === id){
    //     setSelected(null);
    //    } else{
    //     setSelected(id);
    //    }

        setSelected(selected === id ? null : id);
    }

    console.log(selected)
  return (
    <div className='wrapper'>
        <h1>React Accordion</h1>
        <div className='accordion'>
            {
                data && data.length>0 ? data.map((dataItem)=> {
                    return(
                        <div className={`item ${selected === dataItem.id ? "open" : ""}`} key={dataItem.id}>
                            <div className="title" onClick={()=> handleSelection(dataItem.id)}>
                                    {dataItem.question}
                                    <div>
                                        <span>+</span>
                                    </div>
                                </div> 
                                <div className="accordion-answer">
                                    {
                                        selected === dataItem.id ? <p>
                                            {dataItem.answer}
                                        </p> : null
                                    }
                                </div>
                        </div>
                    )
                }) : <div>No Data Found</div>

            }
        </div>
    </div>
  )
}

export default Accordion