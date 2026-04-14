 
import { useState } from "react";
export default function Player({ initialName, symbol, isActive, onChangeName}) {
  const [playerName, setPlayerName] = useState(initialName);
  const [isEditing, setIsEditing] = useState(false);
  function handleClick(){ 
    setIsEditing((editing) => !editing);
    if(isEditing){ 
      onChangeName(symbol, playerName);
    }
  }


  function handleChange(event){ 
    setPlayerName(event.target.value);
  }

  let editableName = <span className='player-name'>{playerName}</span>;
  let buttonText = "Edit";

  if(isEditing){
    editableName =  <input onChange={handleChange} type="text"required value={playerName}/>;
    buttonText = "Save";
  }
  return (
    <li className={isActive ? "active" : ""}>
        <span className="player">
            {editableName}
            <span className='player-symbol'>{symbol}</span>
        </span>
        <button onClick={()=> handleClick()}>{buttonText}</button>
    </li>
  )
}