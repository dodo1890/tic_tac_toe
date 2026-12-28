const r = require("raylib");

const createHighlightRec = (centre, length) => {
    const distance = 40;
    return {
        x: centre.x - distance,
        y: centre.y - distance,
        width: length,
        height: length,
    };
};

const drawO = (centre) => {
    r.DrawRing(centre, 25, 35, 0, 360, 100, r.BLACK);
};

const drawX = ({ x, y }) => {
    const size = 30;
    const thickness = 10;
    r.DrawLineEx(
        { x: x - size, y: y - size },
        { x: x + size, y: y + size },
        thickness,
        r.BLACK,
    );

    r.DrawLineEx(
        { x: x + size, y: y - size },
        { x: x - size, y: y + size },
        thickness,
        r.BLACK,
    );
};

const createPlayers = () => {
    let player = "X";
    const XPos = { x: 200, y: 100 };
    const OPos = { x: 300, y: 100 };
    return {
        swap: function () {
            player = player === "X" ? "O" : "X";
        },
        state: function () {
            return player;
        },
        draw: function (centers, cellstates) {
            for (let index = 0; index < cellstates.length; index++) {
                // const drawMove = cellstates[index] === "X" ? drawX : drawO;
                // drawMove(centers[index]);
                if (cellstates[index] === "X") drawX(centers[index]);
                if (cellstates[index] === "O") drawO(centers[index]);
            }
        },
        reset: function () {
            player = "X";
        },
        drawTurns: function ({ isGameOver }) {
            if (!isGameOver) {
                drawX(XPos);
                drawO(OPos);
            }
        },
        drawHighlights: function ({ isGameOver }) {
            if (!isGameOver) {
                const pos = player === "X" ? XPos : OPos;
                const rec = createHighlightRec(pos, 80);
                r.DrawRectangleRoundedLines(rec, 0.3, 20, 5, r.BLACK);
            }
        },
    };
};

module.exports = {
    createPlayers,
};
