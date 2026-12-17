'use strict';

class ShadowKing extends GameObject {

    constructor(x, y, z) {
        super(x, y, z);

        this.name = "Shadow King";

        this.health = 700 + Math.ceil(Math.min(5000, 0.05 * round - 1));
        this.power = 40 + Math.ceil(Math.min(100, 0.05 * round - 1));
        this.defense = 25 + Math.ceil(Math.min(100, 0.05 * round - 1));
        this.score = 200 + Math.ceil(Math.min(100, 0.05 * round - 1));

        this.healthSpan = document.getElementById("enemy-health");
        this.powerSpan = document.getElementById("enemy-power");
        this.defenseSpan = document.getElementById("enemy-defense");
        this.nameSpan = document.getElementById("enemy-name");

        this.nameSpan.textContent = this.name;
        this.healthSpan.textContent = this.health;
        this.powerSpan.textContent = this.power;
        this.defenseSpan.textContent = this.defense;

        this.color = [0.1, 0.1, 0.1];
        this.scale = [1.0, 3.0, 1.0];
    }

    async fight() {
        const damage = calculateDamage(this.power, selene.defense);

        await moonbeamAnimation(enemy, selene);

        selene.health = Math.max(0, selene.health - damage);
    }
}