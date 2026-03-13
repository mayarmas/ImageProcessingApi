"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const path_1 = __importDefault(require("path"));
const fs_1 = require("fs");
const utils_1 = require("../src/utils");
describe('doesFileExist() (beginner tests)', () => {
    it('is true when a file exists', async () => {
        const p = path_1.default.join(__dirname, 'dummy.txt');
        await fs_1.promises.writeFile(p, 'hello');
        const ok = await (0, utils_1.fileExists)(p);
        expect(ok).toBeTrue();
        await fs_1.promises.unlink(p);
    });
    it('is false when a file is missing', async () => {
        const p = path_1.default.join(__dirname, 'not_real.txt');
        const ok = await (0, utils_1.fileExists)(p);
        expect(ok).toBeFalse();
    });
});
