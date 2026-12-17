'use strict';

const { mat3, mat4, vec3 } = glMatrix;

const canvas = document.getElementById('gl-canvas');
const gl = canvas.getContext('webgl2');

let program;

// lighting model parameters
const La = [0.45, 0.45, 0.45];  // ambient light intensity
const Ld = [1.0, 1.0, 1.0];      // diffuse light intensity
const ka = [0.5, 0.5, 0.5];   // ambient reflectivity
const kd = [0.95, 0.46, 0.26];   // diffuse reflectivity
const Ls = [1.0, 1.0, 1.0];      // specular light intensity
const ks = [0.5, 0.5, 0.5];      // specular reflectivity (gray: highlight takes the light's color)
const shininess = 128.0;         // Blinn-Phong exponent (beta): bigger = smaller, sharper highlight
const l = vec3.fromValues(0.5, 0.56, 1); // direction to a distant light
vec3.normalize(l, l);

let selene;
let enemy;

let floor;
let wall; 

// Game recording variables
let score = 0;
let round = 1;

// recording html tags
const roundSpan = document.getElementById("round-number");
const scoreSpan = document.getElementById("game-score");

roundSpan.textContent = round;
scoreSpan.textContent = score;

let canAttack = true;

const characters = [];
const effects = [];


// Like its name suggests, this updates the model-view-projection matrix
function updateMVP(model) {

    const view = mat4.create();
    mat4.lookAt(view, eye, at, up);

    const projection = mat4.create();

    mat4.perspective(
        projection,
        Math.PI / 4,
        canvas.width / canvas.height,
        0.1,
        20
    );

    const mvp = mat4.create();

    mat4.multiply(mvp, view, model);
    mat4.multiply(mvp, projection, mvp);

    const normalMatrix = mat3.create();
    mat3.normalFromMat4(normalMatrix, model);

    gl.uniformMatrix4fv(
        gl.getUniformLocation(program, 'uMVP'),
        false,
        mvp
    );

    gl.uniformMatrix4fv(
        gl.getUniformLocation(program, 'uModel'),
        false,
        model
    );

    gl.uniformMatrix3fv(
        gl.getUniformLocation(program, 'uNormalMatrix'),
        false,
        normalMatrix
    );
}


function init() {
  program = createProgram(vertexShaderSource, fragmentShaderSource);
  gl.useProgram(program)

  gl.uniform3fv(gl.getUniformLocation(program, 'uLa'), La); // ambient light intensity
  gl.uniform3fv(gl.getUniformLocation(program, 'uLd'), Ld);    // diffuse light intensity
  gl.uniform3fv(gl.getUniformLocation(program, 'uKa'), ka); // ambient reflectivity
  gl.uniform3fv(gl.getUniformLocation(program, 'uKd'), kd); // diffuse reflectivity
  gl.uniform3fv(gl.getUniformLocation(program, 'ul'), l);   // direction to a distant light
  gl.uniform3fv(gl.getUniformLocation(program, 'uLs'), Ls); // specular light intensity
  gl.uniform3fv(gl.getUniformLocation(program, 'uKs'), ks); // specular reflectivity
  gl.uniform1f(gl.getUniformLocation(program, 'uShininess'), shininess); // Blinn-Phong exponent

  gl.enable(gl.DEPTH_TEST); // so objects in front obscure objects behind them
  gl.viewport(0, 0, canvas.width, canvas.height); // draw over the entire canvas
  gl.clearColor(0.09, 0.09, 0.09, 1); // background color is almost black
}

function render() {

  gl.clear(
      gl.COLOR_BUFFER_BIT |
      gl.DEPTH_BUFFER_BIT
  ); 
  gl.uniform3fv(
      gl.getUniformLocation(program, 'uEye'),
      eye
  ); 
  for (const character of characters) {
      character.draw();
  }

  for (const effect of effects) {
    effect.draw();
  }

  floor.draw();
  wall.draw();
}

// A helper function to avoid having to repeat ourselves: creates the buffer, binds it, fills it, and 
// sets up the vertex attribute pointer
function bindVertexAttribute(bufferType, attribName, data, componentsPerValue) {
  const buffer = gl.createBuffer();
  gl.bindBuffer(bufferType, buffer); // binds the GPU buffer to the bufferType (ARRAY_BUFFER or ELEMENT_ARRAY_BUFFER)
  gl.bufferData(bufferType, new Float32Array(data), gl.STATIC_DRAW);

  const location = gl.getAttribLocation(program, attribName);
  gl.enableVertexAttribArray(location);
  gl.vertexAttribPointer(location, componentsPerValue, gl.FLOAT, false, componentsPerValue * 4, 0); // location, componentsPerValue, type, normalized, stride, offset
}

// The index buffer doesn't involve attributes directly. It tells the GPU which vertices to use to feed in as attributes to the shader.
// Since it's not an attribute, we don't need to set up a vertexAttribPointer for it. We just create the buffer, bind it, and fill it with data.
function bindIndexBuffer(data) {
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffer); // binds the GPU buffer to the bufferType (ARRAY_BUFFER or ELEMENT_ARRAY_BUFFER)
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(data), gl.STATIC_DRAW);
}

async function startMeUp() {
  init()  
  selene = new Selene(-3.5, -2, 0);  
  enemy = new MinorEnemy(3.5,-2.35,0);

  characters.push(selene);
  characters.push(enemy);

  for (const character of characters) {
      character.init();
  }

  floor = new GameObject(-2,-3,0);
  wall = new GameObject(0,0,-10);

  wall.scale = [30, 40, 0];
  wall.color = [0.03, 0.03, 0.01]

  floor.scale = [30, 0.1, 10];
  floor.color = [0.3, 0.3, 0.35];

  // initialize floor and wall textures
  floor.textureRepeat = [15, 5];

  floor.texture = await createTextureFromImage(
    gl,
    "textures/floorTexture.jpg"
  );

  wall.textureRepeat = [5, 20];

  wall.texture = await createTextureFromImage(
    gl,
    "textures/wallTexture.jpg"
  );

  wall.init();
  floor.init();

  render();
}

window.addEventListener('DOMContentLoaded', startMeUp);