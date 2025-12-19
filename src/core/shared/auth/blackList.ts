const blacklist = new Set<string>();

function addToBlacklist(token: string): void {
    blacklist.add(token);
}

function isBlacklisted(token: string): boolean {
    return blacklist.has(token);
}

export {
    addToBlacklist,
    isBlacklisted
};
