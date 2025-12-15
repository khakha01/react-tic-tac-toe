import type { Player } from "../../types/game";

interface BoardProps {
  board: Player[][];
  onCellClick: (row: number, col: number) => void;
  winner: Player;
  isDraw: boolean;
  currentPlayer: Player;
  loading: boolean;
}

export const Board = ({
  board,
  onCellClick,
  winner,
  isDraw,
  currentPlayer,
  loading,
}: BoardProps) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-xl">Đang tải ván cờ...</p>
      </div>
    );
  }

  return (
    <div className="text-center">
      <div className="mb-4 text-2xl font-bold">
        {winner ? (
          <div className="text-green-600 font-bold text-2xl animate-bounce bg-white/80 px-6 py-3 rounded-lg shadow-lg inline-block">
            Chúc mừng! Người thắng: <span>{winner}</span>
          </div>
        ) : isDraw ? (
          <span className="text-yellow-600">Hòa!</span>
        ) : (
          <span>
            Tới lượt: <span className="text-green-500">{currentPlayer}</span>
          </span>
        )}
      </div>

      <div className="inline-block border border-gray-900 rounded-2xl shadow-2xl bg-amber-50 overflow-auto">
        <div className="flex flex-col">
          {board.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="flex flex-nowrap"
              style={{ width: "fit-content" }}
            >
              {row.map((cell, colIndex) => (
                <button
                  key={`${rowIndex}-${colIndex}`}
                  className="w-10 h-10 sm:w-6 sm:h-6 md:w-6 md:h-6 lg:w-6 lg:h-w-6  border border-gray-600 bg-white text-xl sm:text-2xl md:text-3xl font-boldflex items-center justify-centerhover:bg-gray-100 active:bg-gray-200 transition-all duration-150disabled:cursor-not-allowed
                  "
                  onClick={() => onCellClick(rowIndex, colIndex)}
                  disabled={!!winner || isDraw || !!cell}
                >
                  {cell === "X" && (
                    <span className="flex justify-center text-blue-600 drop-shadow font-bold text-sm">
                      X
                    </span>
                  )}
                  {cell === "O" && (
                    <span className="flex justify-center text-red-600 drop-shadow font-bold text-sm">
                      O
                    </span>
                  )}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
