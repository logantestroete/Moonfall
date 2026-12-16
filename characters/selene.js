'use strict';

class Selene extends GameObject {

    constructor(x, y, z) {
        super(x, y, z);

        this.name = "Selene";
        this.maxHealth = 300;

        this.health = this.maxHealth;
        this.power = 35;
        this.defense = 15;
        this.ultProgress = 0;

        this.healthSpan = document.getElementById("selene-health");
        this.powerSpan = document.getElementById("selene-power");
        this.defenseSpan = document.getElementById("selene-defense");

        this.healthSpan.textContent = this.health;
        this.powerSpan.textContent = this.power;
        this.defenseSpan.textContent = this.defense;

        this.color = [0.6, 0.1, 0.1];
        this.scale = [0.75, 1.25, 1];
    }
}