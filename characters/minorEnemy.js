'use strict';

class MinorEnemy extends GameObject {

    constructor(x, y, z) {
        super(x, y, z);

        this.name = getEnemyName();

        this.health = 150;
        this.power = 25;
        this.defense = 5;
        this.score = 50;

        this.healthSpan = document.getElementById("enemy-health");
        this.powerSpan = document.getElementById("enemy-power");
        this.defenseSpan = document.getElementById("enemy-defense");
        this.nameSpan = document.getElementById("enemy-name");

        this.nameSpan.textContent = this.name;
        this.healthSpan.textContent = this.health;
        this.powerSpan.textContent = this.power;
        this.defenseSpan.textContent = this.defense;

        this.color = [0.6, 0.1, 0.1];
        this.scale = [0.75, 0.5, 1];
    }
}