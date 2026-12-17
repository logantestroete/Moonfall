'use strict';

class EliteEnemy extends GameObject {

    constructor(x, y, z) {
        super(x, y, z);

        this.name = getEnemyName();

        this.health = 300 + Math.ceil(Math.min(500, 0.05 * round - 1));
        this.power = 35 + Math.ceil(Math.min(500, 0.05 * round - 1));
        this.defense = 15 + Math.ceil(Math.min(500, 0.05 * round - 1));
        this.score = 100 + Math.ceil(Math.min(500, 0.05 * round - 1));

        this.healthSpan = document.getElementById("enemy-health");
        this.powerSpan = document.getElementById("enemy-power");
        this.defenseSpan = document.getElementById("enemy-defense");
        this.nameSpan = document.getElementById("enemy-name");

        this.nameSpan.textContent = this.name;
        this.healthSpan.textContent = this.health;
        this.powerSpan.textContent = this.power;
        this.defenseSpan.textContent = this.defense;

        this.color = [Math.random(), Math.random(), Math.random()];
        this.scale = [0.75, 1.75, 1];
    }

    async fight() {
        const damage = calculateDamage(this.power, selene.defense);

        await moonbeamAnimation(enemy, selene);

        selene.health = Math.max(0, selene.health - damage);
    }
}