const luaTypes = new Map([
    ['real', 'number'],
    ['code', 'function'],
]);

export const convertJASSTypeToLua = (type: string) => luaTypes.get(type) ?? type;

