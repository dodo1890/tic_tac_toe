const r = require("raylib");
const { createBoard } = require("./board");
const { createGame } = require("./game");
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
    const game = createGame();

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, "TIC TAC TOE");
    r.SetTargetFPS(FPS);

    return {
        board,
        players,
        game,
    };
};

const isDraw = (states) => {
    return states.every((state) => state);
};

const update = function ({ board, players, game }) {
    // const result = game.checkWinner(board.getStates());

    if (r.IsKeyPressed(r.KEY_R)) {
        board.reset();
        players.reset();
        game.reset();
    }

    if (game.isOver()) return;

    board.update(players, game);
};

const draw = function ({ board, players, game }) {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    board.draw();
    players.draw(board.getCenters(), board.getStates(), game.isOver());
    players.drawTurns(game.isOver());
    players.drawHighlights(game.isOver());

    r.EndDrawing();
};

const teardown = function () {
    r.CloseWindow();
};

module.exports = { running, setup, update, draw, teardown };
