// Egg, Salt, Butter
function HalfFry(salt, butter) {
    if (salt === void 0) { salt = 1; }
    if (butter === void 0) { butter = 2; }
    var coocked = 1 + salt + butter;
    return coocked;
}
var table1 = HalfFry(2, 4);
console.log(table1);
