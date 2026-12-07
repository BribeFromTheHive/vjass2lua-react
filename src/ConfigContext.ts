import React, { useRef } from 'react';
import { useState } from 'react';
import { configModel } from './Components/configurables/config.model.ts';

export const useConfigState = () => {
    const [spacing, setSpacing] = useState(4);
    const [config, setConfig] = useState(configModel);
    const [codeInput, setCodeInput] = useState('');
    const [sourceLanguage, setSourceLanguage] = useState<'jass' | 'lua'>('jass');
    const [needsConversion, setNeedsConversion] = useState(false);
    const [focusLine, setFocusLine] = useState<number | undefined>();
    const isConverted = useRef(false);
    const prevText = useRef('');
    const [status, setStatus] = useState<{
        kind: 'idle' | 'success' | 'error' | 'info';
        message: string;
        lines?: number[];
    }>({ kind: 'idle', message: '' });
    return {
        spacing,
        setSpacing,
        config,
        setConfig,
        codeInput,
        setCodeInput,
        sourceLanguage,
        setSourceLanguage,
        needsConversion,
        setNeedsConversion,
        focusLine,
        setFocusLine,
        isConverted,
        prevText,
        status,
        setStatus,
    };
};

export type ConfigContextType = ReturnType<typeof useConfigState>;

export const ConfigContext = React.createContext<ConfigContextType>(
    null as unknown as ConfigContextType,
);
