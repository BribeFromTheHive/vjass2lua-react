import React, { useState } from 'react';
import Intro from './tabs/Intro';
import Reqs from './tabs/Reqs';
import Optional from './tabs/Optional';
import FAQs from './tabs/FAQs';
import Examples from './tabs/Examples.tsx';
import HowItWorks from './tabs/HowItWorks.tsx';
import './footer.css';

const FooterComponent = () => {
    const tabs = {
        intro: { title: 'Introduction', component: Intro },
        reqs: { title: 'Requirements', component: Reqs },
        opt: { title: 'Optional', component: Optional },
        faq: { title: 'FAQs', component: FAQs },
        examples: { title: 'Examples', component: Examples },
        how: { title: 'How this works', component: HowItWorks },
    };

    type TabId = keyof typeof tabs;

    const [selectedTab, setSelectedTab] = useState<TabId>('intro');

    return (
        <div className={'footer'}>
            <div className={'tab-buttons'} role="tablist" aria-label="Information">
                {Object.entries(tabs).map(([id, { title }]) => (
                    <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={selectedTab === id}
                        aria-controls={`tab-panel-${id}`}
                        className={selectedTab === id ? 'active' : ''}
                        onClick={() => setSelectedTab(id as TabId)}
                    >
                        {title}
                    </button>
                ))}
            </div>
            <div id={`tab-panel-${selectedTab}`} role="tabpanel" className="tab-panel">
                {React.createElement(tabs[selectedTab].component)}
            </div>
        </div>
    );
};

export default FooterComponent;
