import 'react';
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
                    <div className="app-brand">
                        <h1>vJass2Lua</h1>
                        <p>Transcompile vJASS and Zinc into Warcraft III Lua.</p>
                    </div>
                    <TopButtonsComponent />
                </header>
                <div className="editor-area">
                    <TextAreaComponent />
                </div>
                <EditorFooter />
                <FooterComponent />
            </ConfigContext.Provider>
        </div>
    );
};

export default App;
