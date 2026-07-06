"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRequestId = createRequestId;
const crypto_1 = require("crypto");
function createRequestId() {
    return `req_${(0, crypto_1.randomUUID)()}`;
}
//# sourceMappingURL=request-id.js.map