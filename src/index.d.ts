import type { Color, Move, Piece, PieceSymbol, Square } from 'chess.js';

export type Locale = 'da' | 'en';
export type PieceStyle = 'standard' | 'chess24';
export type BoardTheme = 'clay' | 'forest' | 'slate';
export type PromotionPiece = 'q' | 'r' | 'b' | 'n';
export type PromotionSetting = PromotionPiece | 'ask';
export type ChangeReason = 'move' | 'navigate' | 'position' | 'delete';
export type PieceLetter = 'K' | 'Q' | 'R' | 'B' | 'N' | 'P' | 'k' | 'q' | 'r' | 'b' | 'n' | 'p';

export interface BoardSettings {
  flipped: boolean;
  draggable: boolean;
  pieceStyle: PieceStyle;
  theme: BoardTheme;
  showCoordinates: boolean;
  showLastMoveArrow: boolean;
  showBestMoveArrow: boolean;
  evalBar: boolean;
  thinFrame: boolean;
  promotion: PromotionSetting;
  controls: boolean;
  keyboard: boolean;
  playbackSpeed: number;
  locale: Locale;
}

export type BoardSettingsChanges = Partial<BoardSettings>;

export interface ChessBoardOptions extends BoardSettingsChanges {
  fen?: string;
  game?: ChessGame;
  headers?: Record<string, string>;
  ariaLabel?: string;
  onMove?: (move: Move, board: ChessBoard) => void;
  onSelect?: (square: Square, targets: Square[]) => void;
  onSettingsChange?: (changes: BoardSettingsChanges, board: ChessBoard) => void;
}

export interface ChessBoardChangeDetail {
  reason: ChangeReason;
  ply: number;
  total: number;
}

export interface GameStatus {
  inCheck: boolean;
  checkmate: boolean;
  draw: boolean;
  gameOver: boolean;
}

export class ChessGame {
  constructor(fen?: string | null);
  fen(): string;
  load(fen: string): void;
  reset(): void;
  loadLine(fen: string, sans: string[], ply?: number): number;
  turn(): Color;
  pieceAt(square: Square): Piece | null;
  legalMoves(square: Square): Move[];
  legalTargets(square: Square): Square[];
  move(from: Square, to: Square, promotion?: PromotionPiece): Move | null;
  undo(): Move | null;
  redo(): Move | null;
  goTo(ply: number): number;
  ply(): number;
  total(): number;
  history(): string[];
  lastMove(): Move | null;
  deleteMovesAfterPosition(): number;
  line(): string[];
  pgn(headers?: Record<string, string>): string;
  status(): GameStatus;
}

export class GameControls {
  constructor(board: ChessBoard);
  readonly element: HTMLDivElement;
  isPlaying(): boolean;
  start(): void;
  stop(): void;
  update(): void;
  destroy(): void;
}

export class ChessBoard {
  constructor(container: HTMLElement, options?: ChessBoardOptions);
  readonly element: HTMLDivElement;
  readonly game: ChessGame;
  readonly selectedSquare: Square | null;
  readonly settings: BoardSettings;
  readonly controlBar: GameControls | null;
  readonly headers: Record<string, string>;
  onMove: ((move: Move, board: ChessBoard) => void) | null;
  onSelect: ((square: Square, targets: Square[]) => void) | null;
  onSettingsChange: ((changes: BoardSettingsChanges, board: ChessBoard) => void) | null;

  setHeaders(headers?: Record<string, string>): void;
  setPgnSource(source: ((headers: Record<string, string>) => string | null) | null): void;
  exportPgn(headers?: Record<string, string>): string;
  configure(changes?: BoardSettingsChanges): void;
  flip(): void;
  setPosition(fen: string): void;
  reset(): void;
  setLine(fen: string, sans: string[], ply?: number): number;
  setBestMove(uci: string | null): void;
  setEvaluation(centipawns: number | null): void;
  previewMove(from: Square, to: Square, promotion?: PromotionPiece): boolean;
  clearPreview(): void;
  deleteMovesAfterPosition(): number;
  goTo(ply: number): number;
  select(square: Square): boolean;
  clearSelection(): void;
  makeMove(from: Square, to: Square): Move | null;
  undo(): Move | null;
  redo(): Move | null;
  render(): void;
  destroy(): void;
}

export const boardThemes: BoardTheme[];
export const pieceStyles: Record<PieceStyle, Record<PieceLetter, string>>;
