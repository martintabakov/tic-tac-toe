export default function GameOver({winner, onRestart}) {
  return (
    <div id="game-over">
        <h2>Game Over!</h2>
      <p>{winner  ? `Winner: Player ${winner}!` : "It's a tie!"}</p>
      <p> 
        <button onClick={onRestart}>Play Again</button>
      </p>
    </div>
  );
}