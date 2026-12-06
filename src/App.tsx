import 'react';
import ConfigComponent from './Components/configurables/config';
import TextAreaComponent from './Components/textarea/TextArea';
import EditorFooter from './Components/textarea/EditorFooter';
import TopButtonsComponent from './Components/top-buttons/Buttons';
import FooterComponent from './Components/footer/FooterComponent.tsx';
import { ConfigContext, useConfigState } from './ConfigContext.ts';
import './App.css';

const App = () => {
    const configValue = useConfigState();
    return (
        <div className="app">
            <ConfigContext.Provider value={configValue}>
                <header className="app-header">
                    <h1>vJass2Lua</h1>
                    <p>Transcompile vJASS and Zinc into Warcraft III Lua.</p>
                </header>
                <TopButtonsComponent />
                <div className="text-and-config">
                    <TextAreaComponent />
                    <ConfigComponent />
                </div>
                <EditorFooter />
            </ConfigContext.Provider>
            <FooterComponent />
        </div>
    );
};

export default App;
