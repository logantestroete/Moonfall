'use strict'

'use strict';

// This function will call the update function that is passed
// as a parameter for the duration that is given in miliseconds.
// The progress will function will stop when progress hits 1.
// We have progress go from 0 to 1 so that I can use it for Linear Interpolation
function animate(duration, update) {

    return new Promise(resolve => {

        const startTime = performance.now();

        function frame(currentTime) {

            const elapsed = currentTime - startTime;

            const progress = Math.min(
                elapsed / duration,
                1
            );

            // update animation
            update(progress);

            // draw everything
            render();

            if (progress < 1) {
                requestAnimationFrame(frame);
            } else {
                resolve();
            }
        }

        requestAnimationFrame(frame);
    });
}

// Function for calculating linear interpolation
function lerp(start, end, progress) {
    return start + (end - start) * progress;
}

async function hitAnimation(target) {

    const originalColor = [...target.color];

    const originalX = target.position[0];

    await animate(300, progress => {

        target.position[0] =
            originalX +
            Math.sin(progress * Math.PI * 6) *
            0.15 * (1 - progress);

        if (Math.floor(progress * 6) % 2 === 0) {
            target.color = [1, 1, 1];
        } else {
            target.color = originalColor;
        }
    });

    target.color = originalColor;
    target.position[0] = originalX;

    render();
}

async function moonbeamAnimation(attacker, target) {

    const startX = attacker.position[0];
    const endX = target.position[0];

    const distance = Math.abs(endX - startX);
    const direction = Math.sign(endX - startX);

    const beam = new Beam(
        startX,
        attacker.position[1],
        attacker.position[2]
    );

    beam.init();
    effects.push(beam);

    // Phase 1: Charge
    await animate(200, progress => {

        const size = lerp(0.01, 0.25, progress);

        beam.scale = [size, size, size];
    });

    // Phase 2: Extend the beam
    await animate(200, progress => {

        const length = Math.max(
            0.01,
            distance * progress
        );

        beam.scale = [length, 0.15, 0.15];

        beam.position[0] =
            startX + direction * length / 2;
    });

    // Phase 3: Sustain and pulse
    await animate(300, progress => {

        const pulse =
            0.15 + Math.sin(progress * Math.PI * 6) * 0.05;

        beam.scale[1] = pulse;
        beam.scale[2] = pulse;

        beam.color = [
            0.8 + progress * 0.2,
            0.5 + progress * 0.5,
            1.0
        ];
    });

    // Remove the beam from the scene
    effects.splice(effects.indexOf(beam), 1);

    render();
}

async function starFallAnimation(target) {

    const stars = [];

    const x = target.position[0];
    const y = target.position[1];
    const z = target.position[2];

    // Create three stars above the enemy
    for (let i = -1; i <= 1; i++) {

        const star = new GameObject(x + i, y + 4, z);

        star.color = [1.0, 0.85, 0.2];
        star.scale = [0.25, 0.25, 0.25];
        star.emissive = true;

        star.init();

        stars.push(star);
        effects.push(star);
    }

    // Animate the stars falling
    await animate(500, progress => {

        for (const star of stars) {

            star.position[1] = lerp(
                y + 4,
                y,
                progress * progress
            );

            star.rotation[2] = progress * Math.PI * 2;
        }
    });

    // Remove the stars
    for (const star of stars) {
        effects.splice(effects.indexOf(star), 1);
    }

    render();
}

async function lunarBlessingAnimation(target) {

    const particles = [];
    const originalColor = [...target.color];

    const x = target.position[0];
    const y = target.position[1];
    const z = target.position[2];

    // Create four healing particles around Selene
    for (let i = 0; i < 4; i++) {

        const angle = i * Math.PI / 2;

        const particle = new GameObject(
            x + Math.cos(angle),
            y - 1,
            z + Math.sin(angle)
        );

        particle.color = [0.2, 1.0, 0.4];
        particle.scale = [0.15, 0.15, 0.15];
        particle.emissive = true;

        particle.init();

        particles.push(particle);
        effects.push(particle);
    }

    await animate(800, progress => {

        // Move particles upward
        for (const particle of particles) {

            particle.position[1] = lerp(
                y - 1,
                y + 2,
                progress
            );

            particle.rotation[1] =
                progress * Math.PI * 2;
        }

        // Make Selene pulse green
        const pulse = Math.sin(progress * Math.PI);

        target.color = [
            lerp(originalColor[0], 0.2, pulse),
            lerp(originalColor[1], 1.0, pulse),
            lerp(originalColor[2], 0.4, pulse)
        ];
    });

    // Restore Selene's original color
    target.color = originalColor;

    // Remove healing particles
    for (const particle of particles) {
        effects.splice(effects.indexOf(particle), 1);
    }

    render();
}

async function tidesCurseAnimation(target) {

    const particles = [];

    const x = target.position[0];
    const y = target.position[1];
    const z = target.position[2];

    for (let i = 0; i < 4; i++) {

        const angle = i * Math.PI / 2;

        const particle = new GameObject(
            x + Math.cos(angle) * 1.5,
            y + 2,
            z + Math.sin(angle) * 1.5
        );

        particle.color = [0.1, 0.5, 1.0];
        particle.scale = [0.2, 0.2, 0.2];
        particle.emissive = true;

        particle.init();

        particles.push(particle);
        effects.push(particle);
    }

    await animate(800, progress => {

        const radius = lerp(1.5, 0.2, progress);

        for (let i = 0; i < particles.length; i++) {

            const angle =
                i * Math.PI / 2 +
                progress * Math.PI * 4;

            particles[i].position[0] =
                x + Math.cos(angle) * radius;

            particles[i].position[1] =
                lerp(y + 2, y - 1, progress);

            particles[i].position[2] =
                z + Math.sin(angle) * radius;
        }
    });

    for (const particle of particles) {
        effects.splice(effects.indexOf(particle), 1);
    }

    render();
}

async function lunarRevengeAnimation(attacker, target) {

    const start = [
        attacker.position[0],
        attacker.position[1] + 2,
        attacker.position[2]
    ];

    const end = [...target.position];

    const orb = new GameObject(
        start[0],
        start[1],
        start[2]
    );

    orb.color = [0.8, 0.3, 1.0];
    orb.scale = [0.01, 0.01, 0.01];
    orb.emissive = true;

    orb.init();

    effects.push(orb);

    // Phase 1: Charge the energy
    await animate(500, progress => {

        const size = lerp(0.01, 1.2, progress);

        orb.scale = [size, size, size];

        orb.rotation[0] = progress * Math.PI * 2;
        orb.rotation[1] = progress * Math.PI * 2;
    });

    // Phase 2: Launch toward the enemy
    await animate(700, progress => {

        for (let i = 0; i < 3; i++) {

            orb.position[i] = lerp(
                start[i],
                end[i],
                progress * progress
            );
        }

        orb.rotation[0] = progress * Math.PI * 4;
        orb.rotation[1] = progress * Math.PI * 4;
    });

    // Phase 3: Expand on impact
    await animate(300, progress => {

        const size = lerp(1.2, 3.0, progress);

        orb.scale = [size, size, size];

        orb.color = [
            lerp(0.8, 1.0, progress),
            lerp(0.3, 1.0, progress),
            1.0
        ];
    });

    effects.splice(effects.indexOf(orb), 1);

    render();
}