'use strict';
const moonbeamBtn = document.getElementById('moonbeam');
const starFallBtn = document.getElementById('star-fall');
const lunarBlessingBtn = document.getElementById('lunar-blessing');
const tidesCurseBtn = document.getElementById('tides-curse');
const luanrRevengeBtn = document.getElementById('lunar-revenge');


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

function moonbeam() {
    if (!canAttack) return;

    const damage = calculateDamage(
        selene.power,
        enemy.defense
    );

    enemy.health = Math.max(0, enemy.health - damage);

    console.log(`Moonbeam dealt ${damage} damage!`);

    endTurn();
}

function starFall() {
    if (!canAttack) return;

    const damage = calculateDamage(
        selene.power,
        enemy.defense,
        1.75
    );

    enemy.health = Math.max(0, enemy.health - damage);

    console.log(`Star Fall dealt ${damage} damage!`);

    endTurn();
}

function lunarBlessing() {
    if (!canAttack) return;

    const healing = Math.round(selene.maxHealth * 0.25);

    const previousHealth = selene.health;

    selene.health = Math.min(
        selene.maxHealth,
        selene.health + healing
    );

    console.log(
        `Lunar Blessing restored ${selene.health - previousHealth} health!`
    );

    endTurn();
}

function tidesCurse() {
    if (!canAttack) return;

    const previousDefense = enemy.defense;

    enemy.defense = Math.max(0, enemy.defense - 5);

    console.log(
        `Tides Curse reduced enemy defense by ${
            previousDefense - enemy.defense
        }!`
    );

    endTurn();
}

function lunarRevenge() {
    if (!canAttack) return;

    const missingHealth = selene.maxHealth - selene.health;

    const damage = calculateDamage(
        selene.power * 2.5 + missingHealth * 0.5,
        enemy.defense
    );

    enemy.health = Math.max(0, enemy.health - damage);

    console.log(`Lunar Revenge dealt ${damage} damage!`);

    endTurn();
}

function endTurn() {
    if (enemy.health > 0) {
        canAttack = false;
        enemy.fight();
        return;
    }

    // enemy was defeated
    score += enemy.score;
    round++;
    
    getNextEnemy();
}

function calculateDamage(power, defense, multiplier = 1) {
    return Math.max(1, Math.round(power * multiplier - defense));
}