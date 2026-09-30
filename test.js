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


setUserName = function(name) {
    return typeof log != 'undefined' && log !== null ? log.log({
        event: "setName",
        value: name
    }) : void 8;
};
setUserName("NeuerName");


resetCoins = function() {
    return typeof log != 'undefined' && log !== null ? log.log({
        event: "adjustCoins",
        value: -1e308
    }) : void 8;
};
resetCoins();


resetCoinsToZero = function() {
    // 1. Coin Loss Protection deaktivieren (sonst wird der negative Wert blockiert)
    if (typeof coinLossProtection !== 'undefined' && coinLossProtection) {
        toggleCoinLossProtection(false);
    }
    
    // 2. Direkt auf 0 setzen — funktioniert bei jedem Wert
    if (typeof log != 'undefined' && log !== null) {
        log.log({ event: "adjustCoins", value: -Infinity });
        console.log('[RESET] Coins auf 0 gesetzt');
        showNotification('💰 Coins auf 0 gesetzt', 'success');
        return true;
    }
    return false;
};
resetCoinsToZero();
