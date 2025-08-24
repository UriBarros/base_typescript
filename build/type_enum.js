"use strict";
// type enum
var DesignerColors;
(function (DesignerColors) {
    DesignerColors["white"] = "#ffffff";
    DesignerColors["black"] = "#000000";
})(DesignerColors || (DesignerColors = {}));
// console.log(DesignerColors.black)
var StatusPermission;
(function (StatusPermission) {
    StatusPermission[StatusPermission["ADMIN"] = 0] = "ADMIN";
    StatusPermission[StatusPermission["USER"] = 1] = "USER";
    StatusPermission[StatusPermission["SUPPORT"] = 2] = "SUPPORT";
})(StatusPermission || (StatusPermission = {}));
console.log(StatusPermission.SUPPORT);
