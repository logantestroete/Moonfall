function createProgram(vertexSource, fragmentSource) {
  const program = gl.createProgram();
  gl.attachShader(program, createShader(gl.VERTEX_SHADER, vertexSource));
  gl.attachShader(program, createShader(gl.FRAGMENT_SHADER, fragmentSource));
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program));
  }
  return program;
}

function createShader(type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader));
  }
  return shader;
}

async function createTextureFromImage(gl, url) {

    const image = new Image();
    image.src = url;

    await image.decode();

    const texture = gl.createTexture();

    gl.bindTexture(gl.TEXTURE_2D, texture);

    gl.texParameteri(
        gl.TEXTURE_2D,
        gl.TEXTURE_WRAP_S,
        gl.REPEAT
    );

    gl.texParameteri(
        gl.TEXTURE_2D,
        gl.TEXTURE_WRAP_T,
        gl.REPEAT
    );

    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

    gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        image
    );

    gl.generateMipmap(gl.TEXTURE_2D);

    return texture;
}

function getEnemyName() {
  return enemyNames[Math.floor(Math.random() * enemyNames.length)];
}

function getNextEnemy() {
  if (round % 5 === 0) {
    enemy = new ShadowKing(3.5,-2,0);
  } else {
    const eliteChance = Math.min(0.80, round * 0.05);

    if (Math.random() < eliteChance) {
      enemy = new EliteEnemy(3.5,-2,0);
    } else {
      enemy = new MinorEnemy(3.5,-2.35,0);
    }
  }

  enemy.init();
  characters.push(enemy);
}

const enemyNames = [
    "Shadow Wraith",
    "Hollow Knight",
    "Bone Reaper",
    "Crypt Stalker",
    "Dark Sentinel",
    "Void Walker",
    "Blood Fiend",
    "Soul Devourer",
    "Grave Keeper",
    "Fallen Guardian",
    "Night Crawler",
    "Dread Knight",
    "Ash Revenant",
    "Cursed Wanderer",
    "Phantom Assassin",
    "Deathbringer",
    "Rotting Husk",
    "Forsaken Soldier",
    "Shadow Lurker",
    "Doom Herald",
    "Abyssal Horror",
    "Twisted Cultist",
    "Corrupted Mage",
    "Undead Champion",
    "Spectral Warrior",
    "Graveborn",
    "Dark Acolyte",
    "Skull Crusher",
    "Bone Collector",
    "Crimson Shade",
    "Nightmare Beast",
    "Void Serpent",
    "Shadow Hound",
    "Hellfang",
    "Dread Wolf",
    "Bloodfang",
    "Crypt Spider",
    "Plague Rat",
    "Feral Ghoul",
    "Venom Stalker",
    "Ashen Golem",
    "Obsidian Golem",
    "Frost Revenant",
    "Flame Wraith",
    "Thunder Fiend",
    "Stone Guardian",
    "Infernal Brute",
    "Abyssal Titan",
    "Cinder Demon",
    "Chaos Spawn",
    "Soul Hunter",
    "Moonless Knight",
    "Blackblade",
    "Dusk Reaper",
    "Nightblade",
    "Silent Executioner",
    "Fallen Paladin",
    "Cursed Berserker",
    "Dark Crusader",
    "Grimblade",
    "Plague Doctor",
    "Death Weaver",
    "Soul Binder",
    "Void Sorcerer",
    "Blood Witch",
    "Shadow Priest",
    "Bone Shaman",
    "Crypt Warlock",
    "Hex Weaver",
    "Dread Prophet",
    "The Nameless",
    "The Forgotten",
    "The Banished",
    "The Hollow",
    "The Forsaken",
    "The Broken",
    "The Watcher",
    "The Devourer",
    "The Unseen",
    "The Damned",
    "Grave Titan",
    "Obsidian Reaper",
    "Crimson Executioner",
    "Eclipse Guardian",
    "Abyssal Champion",
    "Nightfall Sentinel",
    "Soulbreaker",
    "Doombringer",
    "World Eater",
    "Shadow Colossus",
    "Grim Stalker",
    "Pale Wanderer",
    "Dreadborn",
    "Voidborn",
    "Ashborn",
    "Bloodborn",
    "Gravewalker",
    "Deathstalker",
    "Night Terror",
    "Eternal Shade"
];