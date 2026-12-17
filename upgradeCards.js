'use strict';

const upgradeCards = document.getElementById("upgrade-cards");

const upgrades = [
    {
        name: "Lunar Strength",
        description: "Gain 5 power.",
        rarity: "common",
        apply: () => {
            selene.power += 5;
        }
    },
    {
        name: "Moonstone Armor",
        description: "Gain 3 defense.",
        rarity: "common",
        apply: () => {
            selene.defense += 3;
        }
    },
    {
        name: "Celestial Vitality",
        description: "Gain 20 maximum health and heal 20 HP.",
        rarity: "common",
        apply: () => {
            selene.maxHealth += 20;
            selene.health += 20;
        }
    },
    {
        name: "Moonlight Restoration",
        description: "Restore 50% of your maximum health.",
        rarity: "common",
        apply: () => {
            selene.health = Math.min(
                selene.maxHealth,
                selene.health + Math.round(selene.maxHealth * 0.5)
            );
        }
    },
    {
        name: "Astral Empowerment",
        description: "Gain 10 power.",
        rarity: "rare",
        apply: () => {
            selene.power += 10;
        }
    },
    {
        name: "Guardian of the Moon",
        description: "Gain 6 defense.",
        rarity: "rare",
        apply: () => {
            selene.defense += 6;
        }
    },
    {
        name: "Blessing of the Stars",
        description: "Gain 5 power and 3 defense.",
        rarity: "rare",
        apply: () => {
            selene.power += 5;
            selene.defense += 3;
        }
    },
    {
        name: "Immortal Spirit",
        description: "Gain 50 maximum health and heal 50 HP.",
        rarity: "rare",
        apply: () => {
            selene.maxHealth += 50;
            selene.health += 50;
        }
    },
    {
        name: "Lunar Ascension",
        description: "Increase your power by 25%.",
        rarity: "legendary",
        apply: () => {
            selene.power = Math.round(selene.power * 1.25);
        }
    },
    {
        name: "Divine Protection",
        description: "Increase your defense by 50%.",
        rarity: "legendary",
        apply: () => {
            selene.defense = Math.round(selene.defense * 1.5);
        }
    },
    {
        name: "Eternal Moonlight",
        description: "Gain 30 maximum health and fully heal.",
        rarity: "legendary",
        apply: () => {
            selene.maxHealth += 30;
            selene.health = selene.maxHealth;
        }
    },
    {
        name: "Goddess of the Moon",
        description: "Gain 10 power, 5 defense and 25 maximum health.",
        rarity: "legendary",
        apply: () => {
            selene.power += 10;
            selene.defense += 5;
            selene.maxHealth += 25;
            selene.health += 25;
        }
    }
];

function getRarity() {
    const rand = Math.random();

    if (rand < 0.05) {
        return "legendary";
    }

    if (rand < 0.30) {
        return "rare";
    }

    return "common";
}

function getRandomCards(amount = 3) {
    const selectedCards = [];

    while (selectedCards.length < amount &&
           selectedCards.length < upgrades.length) {

        const rarity = getRarity();

        const availableCards = upgrades.filter(card =>
            card.rarity === rarity &&
            !selectedCards.includes(card)
        );

        if (availableCards.length === 0) {
            continue;
        }

        const index = Math.floor(
            Math.random() * availableCards.length
        );

        selectedCards.push(availableCards[index]);
    }

    return selectedCards;
}

function showPlayerCards() {
    canAttack = false;

    upgradeCards.innerHTML = "";
    upgradeCards.style.display = "flex";

    const cards = getRandomCards(3);

    for (const card of cards) {

        const cardElement = document.createElement("button");

        cardElement.type = "button";
        cardElement.classList.add("upgrade-card");
        cardElement.classList.add(card.rarity);

        cardElement.innerHTML = `
            <span class="card-rarity">${card.rarity}</span>

            <h2>${card.name}</h2>

            <p>${card.description}</p>
        `;

        cardElement.addEventListener("click", () => {
            selectUpgrade(card);
        });

        upgradeCards.appendChild(cardElement);
    }
}

function selectUpgrade(card) {

    // Prevent the player from selecting multiple cards
    if (upgradeCards.style.display === "none") {
        return;
    }

    // Hide and remove the upgrade cards
    upgradeCards.style.display = "none";
    upgradeCards.innerHTML = "";

    // Apply the selected upgrade to Selene
    card.apply();

    // Advance to the next round
    round++;
    score += enemy.score;

    // Generate the next enemy
    getNextEnemy();

    // Update the displayed character and game stats
    updateStats();

    // Allow the player to attack again
    canAttack = true;

    render();
}