export const diagnosticLines = (diagnostics: string[] | undefined) =>
    [...new Set((diagnostics ?? []).flatMap((message) =>
        [...message.matchAll(/line\s+(\d+)/gi)].map((match) => Number(match[1])),
    ))];

