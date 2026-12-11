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
                        <div className="brand-kicker"><span className="brand-kicker-dot" /> WARCRAFT III · SOURCE TRANSPILER</div>
                        <h1>vJass<span>2Lua</span></h1>
                        <p>Explore vJASS and Zinc as Warcraft III Lua, side by side.</p>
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
