const find = {
    textMacros: /^( *)--! *textmacro +(\w+)(.*?)^ *--! *endtextmacro/gms,
    runTextMacros:
        /^( *)--! *runtextmacro +(?:(optional) +)?(\w+) *\((.*?)\)/gm,
    takes: /^ takes *(.*)/m,
};

export const parseTextmacros = (mainParsedStr: string) => {
    const macros = new Map<string, { arguments: string[]; body: string }>();

    // JassHelper expands textmacros before the JASS compiler sees functions,
    // structs, or control flow. Keeping the definitions as Lua functions is
    // incorrect because a macro body may intentionally be only half of a
    // statement (for example an `if` opened by one macro and closed by another).
    mainParsedStr = mainParsedStr.replace(
        find.textMacros,
        (_, _indent: string, name: string, rawBody: string) => {
            const takes = rawBody.match(find.takes);
            const argumentsList = takes
                ? takes[1]
                      .split(',')
                      .map((argument) => argument.trim())
                      .filter(Boolean)
                : [];
            const body = takes
                ? rawBody.replace(find.takes, '')
                : rawBody;
            macros.set(name, { arguments: argumentsList, body });
            return '';
        },
    );

    return mainParsedStr.replace(
        find.runTextMacros,
        (
            _wholeMatch: string,
            indent: string,
            _optional: string | undefined,
            name: string,
            rawArguments = '',
        ) => {
            const macro = macros.get(name);
            if (!macro) {
                const argumentsSuffix = rawArguments.trim()
                    ? `, ${rawArguments.trim()}`
                    : '';
                // The compiler may only be processing one source file. An
                // optional macro can be declared by another imported module,
                // so preserve the invocation for the runtime bridge instead
                // of assuming that it is absent from the map.
                return `${indent}vJass.runtextmacro("${name}"${argumentsSuffix})`;
            }

            const callArguments = String(rawArguments)
                .split(',')
                .map((argument) => argument.trim());
            return (
                indent +
                macro.arguments.reduce(
                    (body, argumentName, index) =>
                        body.replace(
                            new RegExp(`\\$${argumentName}\\$?\\b`, 'g'),
                            callArguments[index] ?? '',
                        ),
                    macro.body,
                )
            );
        },
    );
};
