import React from "react";

const Child = ({todos,handleComplete}) => {
    console.log(todos,handleComplete);
    const {learn,build,deploy} = todos;
    const {setLearn,setBuild,setDeploy} = handleComplete;
    return (
        <div>
            <h1>Child Component</h1>
            <ul>
                <li>Learn React <button style={{display: learn ? 'none' : 'inline-block'}} onClick={()=>setLearn(true)}>Complete</button></li>
                <li>Build a React app <button style={{display: build ? 'none' : 'inline-block'}} onClick={()=>{setBuild(true)}}>Complete</button></li>
                <li>Deploy the React app <button style={{display: deploy ? 'none' : 'inline-block'}} onClick={()=>{setDeploy(true)}}>Complete</button></li>
            </ul>
        </div>
    )
}

export default Child;