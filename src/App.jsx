import Player from "./components/Player";
import Gameboard from "./components/Gameboard";
import Log from "./components/Log";
import { useState } from "react";
import { WINNING_COMBINATIONS } from "./winning-combinations";
import GameOver from "./components/GameOver";


const PLAYERS = {
  X: "Player 1",
  O: "Player 2"
}
const initialGameboard = [
  [null, null, null],
  [null, null, null],
  [null, null, null]
]

function deriveActivePlayer(turns) {
  let activePlayer = "X";
  if (turns.length > 0 && turns[0].player === "X") {
    activePlayer = "O";
  }
  return activePlayer;
}


function deriveWinner(gameBoard, players) {
  let winner;
  for (let combination of WINNING_COMBINATIONS) {
    const firstSquare = gameBoard[combination[0].rowIndex][combination[0].cell];
    const secondSquare = gameBoard[combination[1].rowIndex][combination[1].cell];
    const thirdSquare = gameBoard[combination[2].rowIndex][combination[2].cell];

    if (firstSquare !== null && firstSquare === secondSquare && firstSquare === thirdSquare) {
      winner = players[firstSquare];
    }


  }
  return winner;
}


function App() {
  const [players, setPlayers] = useState(PLAYERS)
  const [gameTurns, setGameTurns] = useState([]);
  const activePlayer = deriveActivePlayer(gameTurns); 
  let gameBoard = [...initialGameboard.map(row => [...row])];

  for (let turn of gameTurns) {
    const { square, player } = turn;
    const { rowIndex, cell } = square;
    gameBoard[rowIndex][cell] = player;
  }

  const winner = deriveWinner(gameBoard, players);
  const hasDrawn = !winner && gameTurns.length === 9;

  function handleSelectSquare(rowIndex, cellIndex) { 
    setGameTurns((turns) => {

      const currentPlayer = deriveActivePlayer(turns);
      const updatedTurns = [{ square: { rowIndex, cell: cellIndex }, player: currentPlayer }, ...turns];

      return updatedTurns
    });
  }

  function handleRestartGame() {
    setGameTurns([]);
  }

  function handleNamePlayerChange(symbol, newName) {
    setPlayers((currentPlayers) => {
      return {
        ...currentPlayers,
        [symbol]: newName
      }
    });
  }
  return (

    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player initialName={PLAYERS.X} symbol="X" isActive={activePlayer === 'X'} onChangeName={handleNamePlayerChange} />
          <Player initialName={PLAYERS.O} symbol="O" isActive={activePlayer === 'O'} onChangeName={handleNamePlayerChange} />
        </ol>
        {(winner || hasDrawn) && <GameOver winner={winner} onRestart={handleRestartGame} />}
        <Gameboard onSelectSquare={handleSelectSquare} turns={gameTurns} board={gameBoard} />
      </div>
      <Log turns={gameTurns} />
    </main>
  )
}

export default App
