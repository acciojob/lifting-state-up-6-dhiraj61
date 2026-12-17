
import React, { useState } from "react";
import './../styles/App.css';
import Child from "./Child";

const App = () => {
  const [learn,setLearn] = useState(false);
  const [build,setBuild] = useState(false);
  const [deploy,setDeploy] = useState(false);

  return (
    <div>
        <h1>Parent Component</h1>
        <Child learn={learn} build={build} deploy={deploy} setLearn={setLearn} setBuild={setBuild} setDeploy={setDeploy}/>
    </div>
  )
}

export default App
