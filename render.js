const r = require("raylib");
const { createBoard } = require("./board");
const { checkWinner, game } = require("./game");
const { createPlayers } = require("./player");

const running = function () {
    return !r.WindowShouldClose();
};

const setup = function () {
    const WIDTH = 512;
    const HEIGHT = 612;
    const FPS = 20;

    const board = createBoard(100, 220, 100);
    const players = createPlayers();

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, "TIC TAC TOE");
    r.SetTargetFPS(FPS);

    return {
        board,
        players,
        game,
    };
};

const checkDraw = (states) => {
    return states.every((state) => state);
};

const update = function ({ board, players, game }) {
    const result = checkWinner(board.getStates());
    game.winner = result.winner;
    game.winnigCells = result.winnigCells;

    board.update(players, game);

    if (r.IsKeyPressed(r.KEY_R)) {
        board.reset();
        players.reset();
        game.winner = null;
        game.winnigCells = null;
    }
};

const draw = function ({ board, players, gameState }) {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    board.draw();
    players.draw(board.getCenters(), board.getStates());
    players.drawTurns(gameState);
    players.drawHighlights(gameState);
    // b.drawXO(world.board, world.cells, s.gameState.isGameOver);
    // b.drawCells(world.cells, r.BLACK, s.gameState.isGameOver)
    // b.drawXWinner(s.gameState.XWon);
    // b.drawOWinner(s.gameState.OWon);
    // b.drawDrawState(s.gameState.draw);
    // b.drawPlayersTurn(world.players, s.gameState.isGameOver);

    r.EndDrawing();
};

const teardown = function () {
    r.CloseWindow();
};

module.exports = { running, setup, update, draw, teardown };
