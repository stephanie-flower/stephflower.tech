<template>

    <div>
        <div v-if="state === 'lost'">
            You lose!
            <button class="ms-btn" @click="resetGame">Retry</button>
        </div>
        <div v-if="state === 'won'">
            You win!
            <button class="ms-btn" @click="resetGame">Play again</button>
        </div>
        <div v-for="row of grid" :key="row.toString()" >
            <div class="row">
                <div v-for="cell of row" :key="cell.position.toString()">
                    <div class="cell"
                        :class="{ clicked: cell.clicked, flagged: cell.flagged }" 
                         @click="select(cell)"
                         @click.right="flag(cell)"
                         oncontextmenu="return false;">
                         <div v-if="cell.clicked">
                            <img v-if="cell.mine" src="/minesweeper/mine.png" class="mine" />
                            <div v-else-if="cell.number > 0"><br>{{ cell.number }}</div>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

</template>

<script setup lang="ts">
import { computed, ref, type Ref } from "vue";
import Chance from "chance";

const width: number = 8;
const height: number = 8;
const noOfMines: number = 10;

type GameState = 'playing' | 'won' | 'lost';

type Position = {
    x: number;
    y: number;
}

type Cell = {
    position: Position;
    mine: boolean;
    number: number;
    flagged: boolean;
    clicked: boolean;
}

function generateMines(max: number, exclude?: Position): Position[] {
    let genMines: Position[] = [];
    let chance = Chance();

    let locations = Array.from({ length: width * height }, (value, index) => index);
    if (exclude) {
        const excludeIndex = pointToIndex(exclude);
        locations = locations.filter((i) => i !== excludeIndex);
    }

    const pickCount = Math.min(max, locations.length);
    let mineLocations = chance.pickset(locations, pickCount);

    for (const num of mineLocations) {
        genMines.push(indexToPoint(num));
    }
    
    return genMines;
}

function indexToPoint(i: number): Position {
    return {
        x: Math.floor(i / width),
        y: i % width,
    }
}

function pointToIndex(p: Position): number {
    return p.x * width + p.y;
}

function generateGrid(): Cell[][] {
    let grid: Cell[][] = [];

    for (let i = 0; i < height; i++) {
        grid[i] = [];
        for (let j = 0; j < width; j++) {
            grid[i][j] = {
                position: {x: i, y: j},
                mine: mines.some((mine) => mine.x === i && mine.y === j),
                number: 0,
                flagged: false,
                clicked: false,
            };
        }
    }
    return grid;
}

function generateNumbers() {
    for (const mine of mines) {
        for (let x = -1; x < 2; x++) {
            for (let y = -1; y < 2; y++) {
                if (!(y === 0 && x === 0)) {
                    let newPos = {x: mine.x + x, y: mine.y + y}
                    if (validPosition(newPos)) {
                        grid.value[newPos.x][newPos.y].number += 1;
                    }
                }
            }
        }
    }
}

function validPosition(pos: Position): boolean {
    return pos.x >= 0 && pos.x < height && pos.y >=0 && pos.y < width
}
let mines: Position[] = [];
const grid: Ref<Cell[][]> = ref(generateGrid());
const state: Ref<GameState> = ref("playing");
const flagsPlaced = computed(() => grid.value.flat().filter((cell) => cell.flagged).length);

const adj: Position[] = [{x: 1, y: 0}, 
                         {x: 0, y: 1},
                         {x: 1, y: -1},
                         {x: -1, y: 0},
                         {x: 0, y: -1},
                         {x: -1, y: -1},
                         {x: 1, y: 1},
                         {x: -1, y: 1}];

function select(cell: Cell) {
    // don't do anything if the game is over, the cell is flagged, or already revealed
    if (state.value !== 'playing' || cell.flagged || cell.clicked) return;

    if (mines.length === 0) {
        mines = generateMines(noOfMines, cell.position);
        for (let i = 0; i < height; i++) {
            for (let j = 0; j < width; j++) {
                grid.value[i][j].mine = mines.some((m) => m.x === i && m.y === j);
                grid.value[i][j].number = 0;
            }
        }
        generateNumbers();
    }

    cell.clicked = true;

    if (cell.mine) {
        state.value = 'lost';
        return;
    }

    if (cell.number === 0) {
        for (const pos of adj) {
            const newPos = { x: cell.position.x + pos.x, y: cell.position.y + pos.y };
            if (validPosition(newPos)) {
                const neighbour = grid.value[newPos.x][newPos.y];
                if (!neighbour.clicked && !neighbour.flagged) {
                    select(neighbour);
                }
            }
        }
    }

    // won once every safe cell is revealed
    if (grid.value.flat().every((c) => c.mine || c.clicked)) {
        state.value = 'won';
    }
}

function flag(cell: Cell) {
    if (state.value !== 'playing' || cell.clicked) return;

    // only as many flags as there are mines
    if (!cell.flagged && flagsPlaced.value >= noOfMines) return;

    cell.flagged = !cell.flagged;
}

function resetGame() {
    mines = [];
    grid.value = generateGrid();
    // ensure numbers are zeroed
    for (let i = 0; i < height; i++) {
        for (let j = 0; j < width; j++) {
            grid.value[i][j].number = 0;
            grid.value[i][j].flagged = false;
            grid.value[i][j].clicked = false;
        }
    }
    state.value = 'playing';
}

</script>

<style scoped>

.row {
    display: flex;
    flex-direction: row;
}

.cell {
    width: 32px;
    height: 32px;
    border: 1px solid black;
    margin: 1px;
    background-image: url("/minesweeper/cell.png");
    background-size: cover;
    background-repeat: no-repeat;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    user-select: none;
}

.clicked {
    background-image: url("/minesweeper/cell_clicked.png");
}

.flagged {
    background-image: url("/minesweeper/cell_flagged.png");
}

.mine {
    height: 75%;
    image-rendering: pixelated;
}

</style>