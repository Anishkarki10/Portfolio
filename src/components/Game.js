import { useState } from "react";

const lines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
const empty = Array(9).fill("");

export const Game = () => {
  const [cells, setCells] = useState(empty);
  const moves = cells.filter(Boolean).length;
  const turn = moves % 2 ? "X" : "O";
  const line = lines.find(([a, b, c]) => cells[a] && cells[a] === cells[b] && cells[a] === cells[c]);
  const over = Boolean(line) || moves === 9;

  const status = line
    ? `${cells[line[0]]} wins.`
    : moves === 9
    ? "It’s a draw."
    : moves === 0
    ? "O goes first."
    : `${turn} to play.`;

  const play = (index) => {
    if (over || cells[index]) return;
    setCells(cells.map((cell, i) => (i === index ? turn : cell)));
  };

  return (
    <section className="game" aria-labelledby="game-title">
      <div className="game-words">
        <h2 id="game-title">Tic Tac Toe</h2>
        <p>A small JavaScript game of mine, rebuilt here in React. Two players, one screen.</p>
        <p className="game-status" role="status">
          {status}
        </p>
        <div className="game-actions">
          <button type="button" className="button" onClick={() => setCells(empty)} disabled={moves === 0}>
            Start again
          </button>
          <a className="link" href="https://anishkarki10.github.io/Tic-Tac-Toe/" target="_blank" rel="noopener noreferrer">
            Play the original
          </a>
        </div>
      </div>
      <div className="board" role="group" aria-label="Tic Tac Toe board">
        {cells.map((cell, index) => (
          <button
            key={index}
            type="button"
            data-win={Boolean(line && line.includes(index))}
            aria-disabled={over || Boolean(cell)}
            aria-label={`Row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}, ${cell || "empty"}`}
            onClick={() => play(index)}
          >
            {cell}
          </button>
        ))}
      </div>
    </section>
  );
};
