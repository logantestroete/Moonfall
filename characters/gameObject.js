'use strict';

class GameObject {

    constructor(x = 0, y = 0, z = 0) {

        // Geometry
        this.vertices = [];
        this.positions = [];
        this.normals = [];
        this.indices = [];
        this.texture = null;
        this.texCoords = [];
        this.textureRepeat = [1,1];

        // Transformations
        this.position = vec3.fromValues(x, y, z);
        this.rotation = vec3.fromValues(0, 0, 0);
        this.scale = vec3.fromValues(1, 1, 1);

        this.model = mat4.create();

        // Material
        this.color = [1, 1, 1];

        // WebGL
        this.vao = null;
    }

    buildGeometry() {
        const s = 0.5;

        const faces = [
            // Front
            {
                normal: [0, 0, 1],
                vertices: [
                    [-s, -s, s],
                    [ s, -s, s],
                    [ s,  s, s],
                    [-s,  s, s]
                ]
            },

            // Back
            {
                normal: [0, 0, -1],
                vertices: [
                    [ s, -s, -s],
                    [-s, -s, -s],
                    [-s,  s, -s],
                    [ s,  s, -s]
                ]
            },

            // Right
            {
                normal: [1, 0, 0],
                vertices: [
                    [s, -s,  s],
                    [s, -s, -s],
                    [s,  s, -s],
                    [s,  s,  s]
                ]
            },

            // Left
            {
                normal: [-1, 0, 0],
                vertices: [
                    [-s, -s, -s],
                    [-s, -s,  s],
                    [-s,  s,  s],
                    [-s,  s, -s]
                ]
            },

            // Top
            {
                normal: [0, 1, 0],
                vertices: [
                    [-s, s,  s],
                    [ s, s,  s],
                    [ s, s, -s],
                    [-s, s, -s]
                ]
            },

            // Bottom
            {
                normal: [0, -1, 0],
                vertices: [
                    [-s, -s, -s],
                    [ s, -s, -s],
                    [ s, -s,  s],
                    [-s, -s,  s]
                ]
            }
        ];

        this.vertices = [];
        this.indices = [];

        const texCoords = [
            [0, 0],
            [this.textureRepeat[0], 0],
            [this.textureRepeat[0], this.textureRepeat[1]],
            [0, this.textureRepeat[1]]
        ];

        for (const face of faces) {
            const start = this.vertices.length;

            for (let i = 0; i < face.vertices.length; i++) {
                this.vertices.push({
                    coordinates: face.vertices[i],
                    vertexNormal: face.normal,
                    texCoord: texCoords[i]
                });
            }

            this.indices.push(
                start, start + 1, start + 2,
                start, start + 2, start + 3
            );
        }
    }

    buildAttributeArrays() {

        this.positions = [];
        this.normals = [];
        this.texCoords = [];

        for (const vert of this.vertices) {

            this.positions.push(...vert.coordinates);

            this.normals.push(...vert.vertexNormal);

            this.texCoords.push(...vert.texCoord);
        }
    }

    init() {

        this.buildGeometry();
        this.buildAttributeArrays();

        this.vao = gl.createVertexArray();

        gl.bindVertexArray(this.vao);

        bindVertexAttribute(
            gl.ARRAY_BUFFER,
            'aPosition',
            this.positions,
            3
        );

        bindVertexAttribute(
            gl.ARRAY_BUFFER,
            'aNormal',
            this.normals,
            3
        );

        bindVertexAttribute(
            gl.ARRAY_BUFFER,
            'aTexCoord',
            this.texCoords,
            2
        );

        bindIndexBuffer(this.indices);

        gl.bindVertexArray(null);
    }

    updateModel() {
        mat4.identity(this.model);

        mat4.translate(
            this.model, this.model, this.position
        );

        mat4.rotateX(
            this.model, this.model, this.rotation[0]
        );

        mat4.rotateY(
            this.model, this.model, this.rotation[1]
        );

        mat4.rotateZ(
            this.model, this.model, this.rotation[2]
        );

        mat4.scale(
            this.model, this.model, this.scale
        );
    }

    draw() {

        gl.useProgram(program);

        this.updateModel();
        updateMVP(this.model);

        gl.uniform3fv(
            gl.getUniformLocation(program, 'uKd'),
            this.color
        );

        gl.uniform1i(
            gl.getUniformLocation(program, 'uUseTexture'),
            this.texture !== null ? 1 : 0
        );

        gl.activeTexture(gl.TEXTURE0);

        gl.bindTexture(gl.TEXTURE_2D, this.texture);

        gl.uniform1i(
            gl.getUniformLocation(program, 'uTextureMap'),
            0
        );

        gl.bindVertexArray(this.vao);

        gl.drawElements(
            gl.TRIANGLES,
            this.indices.length,
            gl.UNSIGNED_SHORT,
            0
        );

        gl.bindVertexArray(null);
    }
}
