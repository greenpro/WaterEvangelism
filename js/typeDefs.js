"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MenuButton = exports.CheckLocation = void 0;
var CheckLocation;
(function (CheckLocation) {
    CheckLocation[CheckLocation["Glow"] = 0] = "Glow";
    CheckLocation[CheckLocation["AmazingFacts"] = 1] = "AmazingFacts";
    CheckLocation[CheckLocation["HopeChannel"] = 2] = "HopeChannel";
    CheckLocation[CheckLocation["ThreeABN"] = 3] = "ThreeABN";
    CheckLocation[CheckLocation["EGW"] = 4] = "EGW";
    CheckLocation[CheckLocation["Youtube"] = 5] = "Youtube";
})(CheckLocation || (exports.CheckLocation = CheckLocation = {}));
class MenuButton {
    constructor() {
        this.HrefPrefix = "";
        this.ButtonClass = "";
    }
}
exports.MenuButton = MenuButton;
