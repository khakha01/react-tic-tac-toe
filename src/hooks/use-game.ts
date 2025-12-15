import { useState, useEffect } from "react";
import type { GameState, Player } from "../types/game";

const BOARD_SIZE = 15; // Kích thước bàn cờ 15x15
const WIN_COUNT = 5; // Thắng khi có 5 quân liên tiếp

const INITIAL_BOARD: Player[][] = Array(BOARD_SIZE)
  .fill(null)
  .map(() => Array(BOARD_SIZE).fill(null));

const STORAGE_KEY = "caro_game_state";

export const useGame = () => {
  const [gameState, setGameState] = useState<GameState>({
    board: INITIAL_BOARD,
    currentPlayer: "X",
    winner: null,
    isDraw: false,
  });

  const [history, setHistory] = useState<GameState[]>([]);
  const [loading, setLoading] = useState(true);

  // Load game khi mount
  useEffect(() => {
    const loadGame = async () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          // Đảm bảo board đúng kích thước
          if (
            parsed.gameState?.board &&
            parsed.gameState.board.length === BOARD_SIZE
          ) {
            setGameState(parsed.gameState);
            setHistory(parsed.history || []);
          }
        }
      } catch (error) {
        console.error("Error loading game:", error);
      } finally {
        setLoading(false);
      }
    };

    loadGame();
  }, []);

  // Lưu game mỗi khi thay đổi
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ gameState, history }));
    }
  }, [gameState, history, loading]);

  /**
   * Xử lý khi người chơi click vào 1 ô trên bàn cờ
   */

  const makeMove = (row: number, col: number) => {
    if (gameState.board[row][col] || gameState.winner || gameState.isDraw)
      return;

    setHistory((prev) => [...prev, gameState]);

    const newBoard: Player[][] = gameState.board.map((r) => [...r]);
    newBoard[row][col] = gameState.currentPlayer;

    const winner = checkWinner(newBoard, row, col);
    const isDraw = !winner && newBoard.flat().every((cell) => cell !== null);

    setGameState({
      board: newBoard,
      currentPlayer: gameState.currentPlayer === "X" ? "O" : "X",
      winner,
      isDraw,
    });
  };

  /**
   * Undo nước đi gần nhất
   */

  const undoMove = () => {
    if (history.length === 0) return;

    const prevState = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setGameState(prevState);
  };

  /**
   * Reset toàn bộ game về trạng thái ban đầu
   */
  const resetGame = () => {
    setGameState({
      board: INITIAL_BOARD,
      currentPlayer: "X",
      winner: null,
      isDraw: false,
    });
    setHistory([]);
  };

  return {
    ...gameState,
    loading,
    makeMove,
    resetGame,
    undoMove,
    canUndo: history.length > 0,
  };
};

/**
 * Kiểm tra người chơi hiện tại có thắng hay không
 */

function checkWinner(
  board: Player[][],
  row: number,
  col: number
): Player | null {
  const player = board[row][col];
  if (!player) return null;

  const directions = [
    [0, 1],   // ngang
    [1, 0],   // dọc
    [1, 1],   // chéo \
    [1, -1],  // chéo /
  ];

  for (const [dr, dc] of directions) {
    let count = 1;

    // Đếm về phía trước
    let r = row + dr;
    let c = col + dc;
    while (
      r >= 0 &&
      r < board.length &&
      c >= 0 &&
      c < board[0].length &&
      board[r][c] === player
    ) {
      count++;
      r += dr;
      c += dc;
    }

    // Kiểm tra đầu phía trước có bị chặn không
    const blockedForward =
      r < 0 ||
      r >= board.length ||
      c < 0 ||
      c >= board[0].length ||
      board[r][c] !== null;

    // Đếm về phía sau
    r = row - dr;
    c = col - dc;
    while (
      r >= 0 &&
      r < board.length &&
      c >= 0 &&
      c < board[0].length &&
      board[r][c] === player
    ) {
      count++;
      r -= dr;
      c -= dc;
    }

    // Kiểm tra đầu phía sau có bị chặn không
    const blockedBackward =
      r < 0 ||
      r >= board.length ||
      c < 0 ||
      c >= board[0].length ||
      board[r][c] !== null;

    if (
      count === WIN_COUNT &&
      !(blockedForward && blockedBackward)
    ) {
      return player;
    }
  }

  return null;
}
