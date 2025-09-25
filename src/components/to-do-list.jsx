import '../css/to-do-list.css';
import { useState } from 'react';
const Todolist= ()=>{
    const [notes,setnotes]= useState('');
    const [notesList,setnotesList]= useState([]);

    const handlenotes= (event)=>{
        setnotes(event.target.value)
    };
    const handleSubmit= (event)=>{
        event.preventDefault();
        if(notes.trim() !== ''){
        setnotesList([...notesList,notes]);
        setnotes("");
    };
    };

    const handleDelete= (index)=>{
        const updatedlist= notesList.filter((_, i)=> i !== index)
        setnotesList(updatedlist);
    }
    
    return(
        <>
        <div id="maintododiv">
            <div class="todohead">
                <h2>To-Do-List</h2>
            </div>
            <div class="todobody">
                <input type="text" placeholder="write your notes" value={notes} onChange={handlenotes}/>
                <button onClick={handleSubmit}>+ ADD</button>
            </div>
            <div>
                <ul class="todoli">
            {notesList.map((items,index)=>(
                    <li key={index}>{items}
                        <button class="btncls" onClick={()=>{handleDelete(index)}}> X </button>
                    </li>
            ))}
                </ul> 
            </div>
        </div>
        </>
    )
}
export default Todolist;