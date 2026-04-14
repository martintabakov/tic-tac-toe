export default function Log({turns}) {

  return ( 
      <ol id="log">
        {turns.map((turn, index) => {
          const {square, player} = turn;
          const {rowIndex, cell} = square;  
            return (

                <li key={index} className="log-entry">
                    {`Player ${player} selected row ${rowIndex + 1}, cell ${cell + 1}`}
                </li>
            )
        })}
      </ol> 
  );
}