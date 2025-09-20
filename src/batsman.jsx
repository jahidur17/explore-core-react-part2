import { useState } from "react"

export default function Batsman(){
    const [runs, setRuns] = useState(0);
    const [sixes, setSixes] = useState(0);
    const handleSingle =() => {
       const updateRuns = runs + 1; 
       setRuns(updateRuns);
    }
    
    const handleSix = () =>{
        const updateRuns = runs + 6;
        const updateSixes = sixes + 1;
        setSixes(updateSixes);
        setRuns(updateRuns);
    }
    
    const handleFour = () =>{
        const updateRuns = runs + 4;
        setRuns(updateRuns);
    }
    return(
        <div>
            <h3>player: bangla batsman</h3>
            <p><small>six: {sixes}</small></p>
            {
                runs >= 50 && <p>you score: 50</p>
            }
        <h1>score: {runs}</h1>
        <button  onClick={handleSingle}>singles</button>
        <button onClick={handleFour}>four</button>
        <button onClick={handleSix}>six</button>
        </div>
    )
}