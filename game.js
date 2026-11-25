const categories = [
    {id: "maantieto", name: "Maantieto"},
    {id: "yleistieto", name: "Yleistieto"},
    {id: "historia", name: "Historia"},
    {id: "nippelitieto", name: "Nippelitieto"},
    {id: "tiede", name: "Tiede"},
    {id: "urheilu", name: "Urheilu"},
];

//local questons
const LOCAL_QUESTIONS = {
    maantieto: [
        {
            question: "Mikä on Euroopan laajin kaupunki?",
            answers: ["Kiiruna", "Rovaniemi", "Inari", "Pariisi"],
            correctAnswer: 2,
            explanation: "Rovaniemi on virallisesti Euroopan laajin kaupunki se on pinta-alaltaan noin 8 016 km²."
        }
    ],
    yleistieto: [
        {
            question: "Mikä on maapallon korkein vuori sen juurelta huipulle",
            answers: ["Kili Man Jaro", "Mount Everest", "Mauna Kea", "Chimborazo"],
            correctAnswer: 3,
            explanation: "Maapallon korkein vuori on Maunua Kea Havajilla sen korkeus on yli 10 000km mutta yli puolet siitä on merenpinnan alla"
        }
    ],
    historia: [
        {
            question: "Milloin perustettiin maailman ensimmäinen yliopisto",
            answers: ["1096", "1492", "1325", "862"],
            correctAnswer: 1,
            explanation: "Vuonna 1096 perustettiin Oxfordin yliopisto joka oli maailman ensimmäinen yliopisto"
        }
    ],
    nippelitieto: [
        {
            question: "Minkä valtion Suomen armeija valtasi vuonna 2007?",
            answers: ["Sealand", "Valtio", "Ladonia", "Ei mitään"],
            correctAnswer: 2,
            explanation: "Suomen puolustusvoimat valtasi vuonna 2007 mikrovaltion nimeltä Valtio"
        }
    ],
    tiede: [
        {
            question: "Miten aikamatkailu on mahdollista?",
            answers: ["Teslan alkeellisella 'Ajanhidastajalla' ", "Nasan Avaruusaluksella", "Vuonna 2017 keksityllä Chronoscopella", "Einstein–Rosen Bridge Modulatorilla"],
            correctAnswer: 2,
            explanation: "Nasan avaruusaluksella tai millä tahansa muulla avaruus aluksella"
        }
    ],
    urheilu: [
        {
            question: "Mikä maailman suurin määrä maaleja yhdessä jalkapallo-ottelussa?",
            answers: ["31", "121", "78", "149"],
            correctAnswer: 4,
            explanation: "Maailman suurin virallinen maalimäärä yhdessä jalkapallo-ottelussa on 149 maalia, kun madagaskarilainen AS Adema voitti Stade Olympique de l’Emyrnen lukemin 149–0 lokakuussa 2002."
        }
    ],
};

const API_URL = "https://oma-trivial-api-0f8ffa1eed2e.herokuapp.com/api/questions"
const playerQuestionUI = {
    panel: document.querySelector("#player-q-panel"),
    category: document.querySelector("#player-q-category"),
    text: document.querySelector("#player-q-text"),
    answers: document.querySelector("#player-answers"),
    feedback: document.querySelector("#player-feedback"),
}


const BOARD_SIZE = 18;
const boardElement = document.querySelector("#board");

const gameState = {
    player: {
        name: "Pelaaja",
        position: 0,
    }
}

const rollButton = document.querySelector("#roll-button");
const diceElement = document.querySelector("#dice");

diceElement.addEventListener("click", rollDice);

createaBoard();
function createaBoard() {
    boardElement.innerHTML = "";
    const coordinates = createBoardCoordinates();

    for(let index = 0; index < BOARD_SIZE; index += 1){
        const category = categories[index % categories.length];
        const square = document.createElement("div");
        const coordinate = coordinates[index];

        square.className = "square";
        
        square.dataset.spaceIndex = index;

        // ruutu sijoitetaan oikeaan kohtaan
        square.style.gridColumn = coordinate.column;
        square.style.gridRow = coordinate.row;

        square.dataset.category = category.id;
        square.textContent = category.name;
        boardElement.append(square);
    }

    
}

function createBoardCoordinates() {
    const coordinates = [];
    
    //pelilaudan ylärivin koordinaatit
    for (let column = 1; column <= 7; column += 1) {
        coordinates.push({ row: 1, column });
    }

    // pelilaudan oikea pystyreuna
    for (let row = 2; row <= 4; row ++) {
        coordinates.push({ row, column: 7});
    }

    //pelilaudan alareuna
    for (let column = 6; column >= 1; column --) {
        coordinates.push({ row: 4, column });
    }
    
    // pelilaudan vasen pystyreuna
    for (let row = 3; row >= 2; row --) {
        coordinates.push({ row, column: 1});
    }
    return coordinates;
}

function rollDice() {
    console.log("Noppaa heitetty")

    const result = Math.floor(Math.random() * 6) + 1;
    diceElement.textContent = result;

    movePlayer(result);
}

function movePlayer(steps) {
    const player = gameState.player;
    player.position = (player.position + steps) % BOARD_SIZE;

    updateToken();

    //selvitetään mihin kohtaan pelaajan nappula pysähtyi
    const categoryPosition = getCategoryAtPosition(player.position);
    console.log(categoryPosition)

    const question = getLocalQuestion(categoryPosition.id);
    console.log(question);
    console.log(question.question);
}

function updateToken() {

    // poistetaan edellinen merkki
    document.querySelectorAll(".token").forEach((token) => {
        token.remove();
    });
    const currentSpace = document.querySelector(
        `[data-space-index="${gameState.player.position}"]`
    );

    const token = document.createElement("span")
    token.className = "token player-token";
    token.textContent = "😀"


    currentSpace.append(token);
}

function getCategoryAtPosition(position){
    return categories[position % categories.length];
}

function getLocalQuestion(categoryId) {
    const questions = LOCAL_QUESTIONS[categoryId];
    console.log(questions);
    return questions[0];
}