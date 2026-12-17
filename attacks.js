'use strict';
const moonbeamBtn = document.getElementById('moonbeam');
const starFallBtn = document.getElementById('star-fall');
const lunarBlessingBtn = document.getElementById('lunar-blessing');
const tidesCurseBtn = document.getElementById('tides-curse');
const lunarRevengeBtn = document.getElementById('lunar-revenge');
const ultimatProgressBar = document.getElementById('ultimate-bar');


moonbeamBtn.addEventListener("click", (event) => {
    event.preventDefault();

    moonbeam();
});

starFallBtn.addEventListener("click", (event) => {
    event.preventDefault();

    starFall();
});

lunarBlessingBtn.addEventListener("click", (event) => {
    event.preventDefault();

    lunarBlessing();
});

tidesCurseBtn.addEventListener("click", (event) => {
    event.preventDefault();

    tidesCurse();
});

lunarRevengeBtn.addEventListener("click", (event) => {
    event.preventDefault();

    lunarRevenge();
});

async function moonbeam() {
    if (!canAttack) return;

    const damage = calculateDamage(
        selene.power,
        enemy.defense
    );

    await moonbeamAnimation(selene, enemy);

    enemy.health = Math.max(0, enemy.health - damage);

    updateUltimateBar(15);

    console.log(`Moonbeam dealt ${damage} damage!`);

    endTurn();
}

async function starFall() {
    if (!canAttack) return;

    const damage = calculateDamage(
        selene.power,
        enemy.defense,
        1.75
    );

    await starFallAnimation(enemy);

    enemy.health = Math.max(0, enemy.health - damage);

    updateUltimateBar(25);

    console.log(`Star Fall dealt ${damage} damage!`);

    endTurn();
}

async function lunarBlessing() {
    if (!canAttack) return;

    const healing = Math.round(selene.maxHealth * 0.25);

    const previousHealth = selene.health;

    await lunarBlessingAnimation(selene);

    selene.health = Math.min(
        selene.maxHealth,
        selene.health + healing
    );

    updateUltimateBar(5);

    console.log(
        `Lunar Blessing restored ${selene.health - previousHealth} health!`
    );

    endTurn();
}

async function tidesCurse() {
    if (!canAttack) return;

    const previousDefense = enemy.defense;

    enemy.defense = Math.max(0, enemy.defense - 5);

    await tidesCurseAnimation(enemy);

    updateUltimateBar(5);

    console.log(
        `Tides Curse reduced enemy defense by ${
            previousDefense - enemy.defense
        }!`
    );

    endTurn();
}

async function lunarRevenge() {
    if (!canAttack || selene.ultProgress < 100) return;

    const missingHealth = selene.maxHealth - selene.health;

    const damage = calculateDamage(
        selene.power * 2.5 + missingHealth * 0.5,
        enemy.defense
    );

    await lunarRevengeAnimation(selene, enemy);

    enemy.health = Math.max(0, enemy.health - damage);

    updateUltimateBar(0, true);

    console.log(`Lunar Revenge dealt ${damage} damage!`);

    endTurn();
}

function endTurn() {
    canAttack = false;

    updateStats();

    if (enemy.health <= 0) {
        characters.pop();

        showPlayerCards();

        
        return;
    }

    enemy.fight();
    updateStats();

    if (selene.health <= 0) {
        console.log("Game Over!");
        resetGame();
        return;
    }

    canAttack = true;

    render();
}

function updateUltimateBar(progress, reset = false) {
    if (reset) {
        selene.ultProgress = 0;
    } else {
        selene.ultProgress = Math.min(
            100,
            selene.ultProgress + progress
        );
    }

    ultimatProgressBar.style.width = `${selene.ultProgress}%`;

    lunarRevengeBtn.disabled = selene.ultProgress < 100;
}

function updateStats() {
    selene.healthSpan.textContent = selene.health;
    selene.powerSpan.textContent = selene.power;
    selene.defenseSpan.textContent = selene.defense;

    enemy.healthSpan.textContent = enemy.health;
    enemy.powerSpan.textContent = enemy.power;
    enemy.defenseSpan.textContent = enemy.defense;

    roundSpan.textContent = round;
    scoreSpan.textContent = score;
}

function resetGame() {
    addScoreToScoreboard(score, round);
    characters.pop();
    characters.pop();

    selene = new Selene(-3.5, -2, 0);  
    enemy = new MinorEnemy(3.5,-2.35,0);

    round = 1;
    score = 0;

    characters.push(selene, enemy);
}

function calculateDamage(power, defense, multiplier = 1) {
    return Math.max(1, Math.round(power * multiplier - defense));
}

function addScoreToScoreboard(score, round) {

}

