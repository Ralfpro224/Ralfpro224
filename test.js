setTrophies = function(value) {
    return typeof log != 'undefined' && log !== null ? log.log({
        event: "finishLevel",
        score: value,
        stars: value,
        type: "test"
    }) : void 8;
};
setTrophies(42);

setStars = function(value) {
    return typeof log != 'undefined' && log !== null ? log.log({
        event: "finishLevel",
        score: value,
        stars: value
    }) : void 8;
};
setStars(42);

addCoins = function(amount) {
        return typeof log != 'undefined' && log !== null ? log.log({
            event: "adjustCoins",
            value: amount
        }) : void 8;
    };
addCoins(42)
