import { useGame } from "../../hooks/use-game";
import { Board } from "../presenter/Board";

export const GameContainer = () => {
  const { board, currentPlayer, winner, isDraw, loading, undoMove, canUndo, makeMove, resetGame} = useGame();

  return (
    <div className="bg-home min-h-screen bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-2xl px-10 py-4">
        <h1 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-orange-300 via-orange-500 to-red-700 bg-clip-text text-transparent">
          Game Cờ Caro X-O
        </h1>

        <Board
          board={board}
          currentPlayer={currentPlayer}
          winner={winner}
          isDraw={isDraw}
          loading={loading}
          onCellClick={makeMove}
        />

        <div className="mt-2 text-center flex gap-2 justify-center">
          {!winner && (
            <button
              onClick={undoMove}
              disabled={!canUndo}
              className=" px-3 py-1 rounded-lg font-semibold bg-gradient-to-r from-orange-600 to-pink-500 text-white disabled:opacity-1 disabled:cursor-not-allowed hover:scale-105 transition"
            >
              Hoàn tác
            </button>
          )}

          <button
            onClick={resetGame}
            className=" px-3 py-1 rounded-lg font-semibold bg-gradient-to-r from-emerald-400 to-teal-500 text-white disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 transition"
          >
            Chơi lại
          </button>
        </div>
      </div>
    </div>
  );
};
