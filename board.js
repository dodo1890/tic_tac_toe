const r = require("raylib");

const calcCentre = ({ x, y, width, height }) => {
    return { x: x + width / 2, y: y + height / 2 };
};

const findClickedCellIndex = (point, cellDimensions) => {
    for (let i = 0; i < cellDimensions.length; i++)
        if (r.CheckCollisionPointRec(point, cellDimensions[i])) {
            return i;
        }
    return null;
};

const createBoardLines = function (x, y, length) {
    const max = length * 3;
    const lines = [];
    for (let i = 1; i < 3; i++) {
        const left = { x, y: y + i * length };
        const right = { x: x + max, y: y + i * length };
        const top = { x: x + i * length, y };
        const bottom = { x: x + i * length, y: y + max };
        lines.push(left, right, top, bottom);
    }
    return lines;
};

const createCellDimensions = (x, y, length) => {
    const cellDimensions = [];
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
            const cell = {
                x: x + col * length,
                y: y + row * length,
                width: length,
                height: length,
            };
            cellDimensions.push(cell);
        }
    }
    return cellDimensions;
};

const createBoard = (x, y, length) => {
    const cellStates = [null, null, null, null, null, null, null, null, null];
    const cellDimensions = createCellDimensions(x, y, length);
    const boardLines = createBoardLines(x, y, length);
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
            const cell = {
                x: x + col * length,
                y: y + row * length,
                width: length,
                height: length,
            };
            cellDimensions.push(cell);
        }
    }
    const cellCenters = cellDimensions.map((cell) => calcCentre(cell));

    return {
        draw: function () {
            for (let i = 0; i < boardLines.length; i += 2) {
                r.DrawLineEx(boardLines[i], boardLines[i + 1], 5, r.BLACK);
            }
        },
        update: function (player, { isGameOver }) {
            if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT) && !isGameOver) {
                const point = r.GetMousePosition();
                const index = findClickedCellIndex(point, cellDimensions);
                if (index !== null && cellStates[index] === null) {
                    cellStates[index] = player.state();
                    player.update();
                }
            }
        },
        reset: function () {
            for (let index = 0; index < cellStates.length; index++) {
                cellStates[index] = null;
            }
        },
        getCenters: function () {
            return cellCenters;
        },
        getStates: function () {
            return cellStates;
        },
    };
};

// const findClickedCellIndex = (point, cells) => {
//     for (let i = 0; i < cells.length; i++)
//         if (r.CheckCollisionPointRec(point, cells[i])) {
//             return i;
//         }
//     return null;
// };

const drawXO = (board, cells, isGameOver) => {
    if (!isGameOver) {
        for (let i = 0; i < board.length; i++) {
            const { x, y } = cells[i];
            if (board[i] !== null) {
                r.DrawText(board[i], x + 24, y + 14, 80, r.BLACK);
            }
        }
    }
};

const drawXWinner = (isXWon) => {
    if (isXWon) {
        r.DrawText("X WON", 10, 80, 250, r.GREEN);
    }
};

const drawOWinner = (isOWon) => {
    if (isOWon) {
        r.DrawText("O WON", 10, 80, 250, r.GREEN);
    }
};

const drawDrawState = (isDraw) => {
    if (isDraw) {
        r.DrawText("DRAW", 50, 80, 250, r.GREEN);
    }
};

const drawPlayerTurn = (player, isGameOver) => {
    if (!isGameOver) {
        r.DrawText(`Player ${player}'s turn`, 10, 10, 30, r.BLACK);
    }
};

module.exports = {
    createBoard,
    drawXO,
    drawXWinner,
    drawOWinner,
    drawDrawState,
    drawPlayerTurn,
};
