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
    useAlias: {
        label: 'Use @type one-liner instead of @param/@return',
        defaultValue: true,
    },
} as const;

export type ConfigOptionKey = keyof typeof configOptions;
export type ConfigModel = { [K in ConfigOptionKey]: boolean };

export const configOptionKeys = Object.keys(configOptions) as ConfigOptionKey[];

export const configModel = Object.fromEntries(
    configOptionKeys.map((key) => [key, configOptions[key].defaultValue]),
) as ConfigModel;
