import '../css/githubfinder.css';
import { useState } from 'react';
const Githubfinder= ()=>{
    const [finduser,setfinduser]= useState("")
    const [userdata,setuserdata]= useState('')
    const [error,seterror]= useState('')

    const handlefinduser= (event)=>{
        setfinduser(event.target.value)
    };

    const fetchdata= async (event)=> {
        event.preventDefault();
        if(finduser === ""){
            seterror("please enter a username")
        }else{
            try {
                const response= await fetch(`https://api.github.com/users/${finduser}`);
                const data= await response.json();

                if(data.message=== "Not found") {
                    seterror("user not found")
                }else{
                    setuserdata(data)
                    setfinduser("")
                }    
            } catch (error){
                seterror("something went wrong")
            }
        }
    }

    return(
        <>
        <div id="gitmaindiv">
            <div class="githead">
                <h2>🔍 Github User Finder</h2>
            </div>
            <div class="gitinputs">
                <input type="text" placeholder="find user name" value={finduser} onChange={handlefinduser}></input>
                <input type="button" value="Submit" onClick={fetchdata}></input>
            </div>
        {userdata && (
            <div>
                <h3>{userdata.name || "No name"}</h3>
                <p>Username : {userdata.login}</p>
                <p>Followers : {userdata.followers}</p>
                <p>Following : {userdata.following}</p>
                <p>Public Repos : {userdata.public_repos}</p>
            </div>
        )}
        </div>
        </>
    )
}
export default Githubfinder;