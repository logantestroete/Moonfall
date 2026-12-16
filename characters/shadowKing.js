'use strict';

class ShadowKing extends GameObject {

    constructor(x, y, z) {
        super(x, y, z);

        this.name = "Shadow King";

        this.health = 700;
        this.power = 40;
        this.defense = 25;
        this.score = 200;

        this.healthSpan = document.getElementById("enemy-health");
        this.powerSpan = document.getElementById("enemy-power");
        this.defenseSpan = document.getElementById("enemy-defense");
        this.nameSpan = document.getElementById("enemy-name");

        this.nameSpan.textContent = this.name;
        this.healthSpan.textContent = this.health;
        this.powerSpan.textContent = this.power;
        this.defenseSpan.textContent = this.defense;

        this.color = [0.6, 0.1, 0.1];
        this.scale = [0.75, 2, 1];
    }
}