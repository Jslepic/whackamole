// ===== MODEL =====
const model = {
    score: 0,
    timeLeft: 30,
    board: [], // holds block states
    moleInterval: null,
    timerInterval: null
};

// ===== VIEW =====
const view = {
    scoreEl: document.getElementById("score"),
    timerEl: document.getElementById("timer"),
    boardEl: document.getElementById("game-board"),

    initBoard() {
        this.boardEl.innerHTML = "";
        model.board = [];
        for (let i = 0; i < 12; i++) {
            const block = document.createElement("div");
            block.classList.add("block");
            block.dataset.id = i;

            // placeholder image
            const img = document.createElement("img");
            img.src = "mole.jpeg"; // <-- replace with real image later
            img.alt = "Mole";

            block.appendChild(img);
            this.boardEl.appendChild(block);

            model.board.push({ id: i, hasMole: false });
        }
    },

    updateScore() {
        this.scoreEl.textContent = model.score;
    },

    updateTimer() {
        this.timerEl.textContent = model.timeLeft;
    },

    showMole(id) {
        const block = this.boardEl.querySelector(`[data-id='${id}'] img`);
        block.style.display = "block";
    },

    hideMole(id) {
        const block = this.boardEl.querySelector(`[data-id='${id}'] img`);
        block.style.display = "none";
    },

    reset() {
        this.updateScore();
        this.updateTimer();
        this.boardEl.querySelectorAll("img").forEach(img => img.style.display = "none");
    }
};

// ===== CONTROLLER =====
const controller = {
    startGame() {
        // reset everything
        model.score = 0;
        model.timeLeft = 30;
        view.reset();

        // start timer
        model.timerInterval = setInterval(() => {
            model.timeLeft--;
            view.updateTimer();
            if (model.timeLeft <= 0) {
                controller.endGame();
            }
        }, 1000);

        // spawn moles
        model.moleInterval = setInterval(() => {
            controller.spawnMole();
        }, 1000);
    },

    endGame() {
        clearInterval(model.timerInterval);
        clearInterval(model.moleInterval);
        alert("Time is Over!");
    },

    spawnMole() {
        // limit: at most 3 moles
        const activeMoles = model.board.filter(b => b.hasMole);
        if (activeMoles.length >= 3) return;

        const emptyBlocks = model.board.filter(b => !b.hasMole);
        if (emptyBlocks.length === 0) return;

        const randIndex = Math.floor(Math.random() * emptyBlocks.length);
        const chosen = emptyBlocks[randIndex];

        chosen.hasMole = true;
        view.showMole(chosen.id);

        // auto hide after 2 sec if not clicked
        setTimeout(() => {
            chosen.hasMole = false;
            view.hideMole(chosen.id);
        }, 2000);
    },

    handleClick(e) {
        if (e.target.tagName === "IMG") {
            const block = e.target.parentElement;
            const id = parseInt(block.dataset.id);
            const obj = model.board.find(b => b.id === id);

            if (obj.hasMole) {
                obj.hasMole = false;
                view.hideMole(id);
                model.score++;
                view.updateScore();
            }
        }
    }
};

// ===== INITIALIZE =====
document.getElementById("startBtn").addEventListener("click", () => controller.startGame());
view.initBoard();
view.boardEl.addEventListener("click", controller.handleClick);
