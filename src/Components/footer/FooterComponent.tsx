import React, { useState } from 'react';
import { BUILD_TIMESTAMP } from '../../buildInfo.ts';
import HowToUse from './tabs/HowToUse.tsx';
import Reqs from './tabs/Reqs';
import Optional from './tabs/Optional';
import FAQs from './tabs/FAQs';
import Examples from './tabs/Examples.tsx';
import './footer.css';

const FooterComponent = () => {
    const tabs = {
        how: { title: 'How to use', component: HowToUse },
        examples: { title: 'Examples', component: Examples },
        reqs: { title: 'Requirements', component: Reqs },
        opt: { title: 'Optional', component: Optional },
        faq: { title: 'FAQs', component: FAQs },
    };

    type TabId = keyof typeof tabs;

    const [selectedTab, setSelectedTab] = useState<TabId>('how');
    const builtAt = new Date(BUILD_TIMESTAMP);
    const localBuiltAt = new Intl.DateTimeFormat(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        timeZoneName: 'short',
    }).format(builtAt);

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
            <div className="build-timestamp">
                Built <time dateTime={builtAt.toISOString()}>{localBuiltAt}</time>
            </div>
        </div>
    );
};

export default FooterComponent;
