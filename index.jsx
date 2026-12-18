const { useState } = React;

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function getWinner(squares) {
  for (const [first, second, third] of winningLines) {
    const mark = squares[first];

    if (mark && mark === squares[second] && mark === squares[third]) {
      return mark;
    }
  }

  return null;
}

export function Board() {
  const [squares, setSquares] = useState(() => Array(9).fill(null));

  const winner = getWinner(squares);
  const moveCount = squares.filter(Boolean).length;
  const nextPlayer = moveCount % 2 === 0 ? "X" : "O";

  let status = `Next player: ${nextPlayer}`;

  if (winner) {
    status = `Winner: ${winner}`;
  } else if (moveCount === squares.length) {
    status = "Draw!";
  }

  function playSquare(index) {
    if (winner || squares[index] !== null) {
      return;
    }

    const nextSquares = [...squares];
    nextSquares[index] = nextPlayer;
    setSquares(nextSquares);
  }

  function resetGame() {
    setSquares(Array(9).fill(null));
  }

  return (
    <main className="game">
      <h1>Tic-Tac-Toe</h1>
      <p className="status" role="status">{status}</p>

      <div className="board" role="group" aria-label="Tic-tac-toe board">
        {squares.map((mark, index) => (
          <button
            key={index}
            type="button"
            className="square"
            data-mark={mark}
            aria-label={`Square ${index + 1}: ${mark ?? "empty"}`}
            onClick={() => playSquare(index)}
          >
            {mark}
          </button>
        ))}
      </div>

      <button type="button" id="reset" onClick={resetGame}>
        Reset Game
      </button>
    </main>
  );
}
