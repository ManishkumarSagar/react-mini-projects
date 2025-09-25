import '../css/counterapp.css';
import { useState } from 'react';
const Counterapp= ()=>{
    const [count,setcount]= useState(0);

    const incre= ()=>{
        setcount(count +1)
    };
    const decre= ()=>{
        setcount(count -1)
    };
    const reset= ()=>{
        setcount(0)
    };

    return(
        <>
        <div id="maincount">
            <div class="counthead">
                <h1>Counter : {count}</h1>
            </div>
            <div class="countinput">
                <input type="button" value="Increment" onClick={incre}/>
                <input type="button" value="Decrement" onClick={decre}/>
                <input type="button" value="Reset" onClick={reset}/>
            </div>
        </div>
        </>
    )
}
export default Counterapp;