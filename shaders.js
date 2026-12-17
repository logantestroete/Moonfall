const vertexShaderSource = `#version 300 es
in vec3 aPosition;
in vec3 aNormal;
in vec2 aTexCoord;

uniform mat4 uMVP;
uniform mat4 uModel;        // model matrix alone: positions into world space
uniform mat3 uNormalMatrix; // model's 3x3: rotates normals into world space

out vec3 vNormal;
out vec3 vPosition;         // world-space surface point (p on the slides)
out vec2 vTexCoord;

void main() {
  // Phong shading interpolates the normal, not the color.
  vNormal = uNormalMatrix * aNormal; // now it's in world space, to match the light direction
  vPosition = vec3(uModel * vec4(aPosition, 1.0)); // w = 1.0: a point, so translation applies
  gl_Position = uMVP * vec4(aPosition, 1.0); // the position of the vertex is in clip space
  vTexCoord = aTexCoord;
}
`;

const fragmentShaderSource = `#version 300 es
precision mediump float;

out vec4 fragColor;

uniform vec3 ul;
uniform vec3 uLa;
uniform vec3 uLd;
uniform vec3 uKa;
uniform vec3 uKd;
uniform vec3 uLs;          // specular light intensity -- see class notes
uniform vec3 uKs;          // specular reflectivity
uniform float uShininess;  // Blinn-Phong exponent (beta)
uniform vec3 uEye;         // camera position, world space
uniform sampler2D uTextureMap;
uniform bool uUseTexture;

in vec3 vNormal;
in vec3 vPosition;         // this fragment's surface point, world space
in vec2 vTexCoord;

void main() {
  vec3 normal = normalize(vNormal);
  vec3 l = normalize(ul);

  // Phong shading: compute ndotl for this fragment.
  float ndotl = max(dot(normal, l), 0.0);
  vec3 materialColor = uKd;

  if (uUseTexture) {
      materialColor = texture(
          uTextureMap,
          vTexCoord
      ).rgb;
  }

  vec3 ambient = uLa * uKa;

  if (uUseTexture) {
      ambient *= materialColor;
  }

  vec3 diffuse = ndotl * uLd * materialColor;

  // TODO: Blinn-Phong specular term, ks * Ls * max(n . h, 0)^beta (see the class notes)
  //   1. v: unit vector from this fragment's position toward the eye
  //   2. h: the halfway vector between l and v
  //   3. ndoth: the clamped dot product of normal and h
  //   4. specular: no highlight on the side facing away from the light (ndotl == 0)
  //   Handy GLSL built-ins: normalize(), dot(), max(), pow()

  vec3 v = normalize(uEye - vPosition);
  vec3 h = normalize(l + v);

  float ndoth = max(dot(normal,h), 0.0);

  vec3 specular = uKs * uLs * pow(ndoth, uShininess);

  fragColor = vec4(ambient + diffuse + specular, 1.0);
}
`;