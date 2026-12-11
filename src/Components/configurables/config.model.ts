export const configOptions = {
    commentDebug: {
        label: 'Comment-out debug lines',
        defaultValue: true,
    },
    deleteComments: {
        label: 'Delete comments',
        defaultValue: false,
    },
    includeEmmy: { label: 'Include Emmy annotations', defaultValue: true },
    useAlias: {
        label: 'Use @type one-liner instead of @param/@return',
        defaultValue: false,
    },
    shouldDeleteLineBreaks: {
        label: 'Delete extra linebreaks',
        defaultValue: false,
        change: 'deleteLineBreaks()',
    },
    avoidRepeatUntil: {
        label: 'Use while loops instead of repeat...until',
        defaultValue: false,
    },
    deleteNatives: {
        label: 'Comment-out native declarations',
        defaultValue: true,
    },
    exportPublicApis: {
        label: 'Export public APIs',
        description: 'Keeps public functions and methods available under their scope-prefixed _G names while preserving their local names for code inside the library.',
        defaultValue: true,
    },
    preserveAssignmentAlignment: {
        label: 'Preserve assignment alignment',
        description: 'Keeps the original spacing before assignment operators in globals, locals, and struct fields so aligned values remain aligned in Lua.',
        defaultValue: true,
    },
    includeWatermark: {
        label: 'Include conversion watermark',
        description: 'Adds a final comment identifying generated Lua as converted by vJass2Lua.',
        defaultValue: true,
    },
} as const;

export type ConfigOptionKey = keyof typeof configOptions;
export type ConfigModel = { [K in ConfigOptionKey]: boolean };

export const configOptionKeys = Object.keys(configOptions) as ConfigOptionKey[];

export const configModel = Object.fromEntries(
    configOptionKeys.map((key) => [key, configOptions[key].defaultValue]),
) as ConfigModel;
