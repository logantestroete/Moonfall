'use strict';

'use strict';

class Beam extends GameObject {

    constructor(x, y, z) {
        super(x, y, z);

        this.color = [0.8, 0.5, 1.0];
        this.scale = [0.01, 0.12, 0.12];
    }
}