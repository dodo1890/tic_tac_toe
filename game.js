const r = require("raylib");
const { createBoard } = require("./board");
const { checkWinner, gameState } = require("./gameState");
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
        gameState,
    };
};

const checkDraw = (states) => {
    return states.every((state) => state);
};

const update = function ({ board, players, gameState }) {
    let winner = checkWinner(board.getStates());
    board.update(players, gameState);

    if (winner) {
        gameState[`${winner}Won`] = true;
        gameState.isGameOver = true;
        return;
    }

    if (r.IsKeyPressed(r.KEY_R)) {
        board.reset();
        players.reset();
        winner = null;
    }

    if (checkDraw(board.getStates())) {
        gameState["draw"] = true;
        gameState.isGameOver = true;
        return;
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
