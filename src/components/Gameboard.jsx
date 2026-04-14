import { useState } from "react";


export default function Gameboard({onSelectSquare , board}) {
     
   
   


  return (
    <ol id="game-board">
       {board.map((row, rowIndex) =>  
            <li key={rowIndex} className="game-cell">
                <ol>
                    {row.map((playerSymbol, cellIndex) => 
                        <li key= {cellIndex} className="game-cell">
                            <button disabled={playerSymbol !== null ? true : false } onClick={() => onSelectSquare(rowIndex, cellIndex)}>{playerSymbol}</button>
                        </li>    
                    )}  
                </ol>
            </li> 
       )}
    </ol>
  );
}