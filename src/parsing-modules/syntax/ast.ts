export type ContainerKind =
    | 'program'
    | 'globals'
    | 'function'
    | 'method'
    | 'library'
    | 'scope'
    | 'struct'
    | 'module'
    | 'interface'
    | 'textmacro'
    | 'zinc'
    | 'novjass';

export interface SourceLocation {
    start: number;
    end: number;
    line: number;
}

export interface ContainerNode {
    kind: ContainerKind;
    header: string;
    body: string;
    children: ContainerNode[];
    location: SourceLocation;
    bodyLocation: SourceLocation;
}

export interface ProgramNode {
    kind: 'program';
    source: string;
    children: ContainerNode[];
    diagnostics: string[];
}
