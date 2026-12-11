import { useEffect, useState } from 'react';

const questions = [
    {
        question: 'What does vJass2Lua convert?',
        answer: 'It converts vJASS or Zinc source into candidate Lua. It does not open map archives, convert GUI triggers, inspect a complete map dependency graph, or write a finished map.',
    },
    {
        question: 'Can I convert my entire map here?',
        answer: 'No. Use the editor for source files or manually managed script sections. A whole-map workflow would need to handle map metadata, triggers, resource order, dependencies, and safe map writing.',
    },
    {
        question: 'How do I enable Lua in Warcraft III?',
        answer: 'In World Editor, open Scenario → Map Options and choose Lua as the script language. Keep a backup and follow Blizzard’s guidance for maps with custom script and custom triggers.',
    },
    {
        question: 'When do I need the runtime plugin?',
        answer: 'Some output relies on the vJass2Lua Runtime Plugin for struct or module behavior. Total Initialization may be needed for code that relies on its initialization model. Check the generated output and your map setup.',
    },
    {
        question: 'Does the editor connect to HiveWE?',
        answer: 'No. This is a browser-based source editor and does not read or write local maps or HiveWE projects.',
    },
    {
        question: 'What should I check before using the Lua?',
        answer: 'Review dependencies, initialization order, Warcraft API use, and runtime assumptions. Test the generated script in a backed-up copy of the target map.',
    },
];

const FAQs = () => {
    const [mobileLayout, setMobileLayout] = useState(() => window.matchMedia('(max-width: 700px)').matches);

    useEffect(() => {
        const query = window.matchMedia('(max-width: 700px)');
        const update = (event: MediaQueryListEvent) => setMobileLayout(event.matches);
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
    }, []);

    return (
        <div className="faq-panel">
            <div className="info-heading">
                <div>
                    <span className="guide-eyebrow">QUICK ANSWERS</span>
                    <h2>Frequently asked questions</h2>
                </div>
                <p>About conversion, Warcraft III, and what this browser tool can do.</p>
            </div>
            <div className="faq-grid">
                {questions.map(({ question, answer }, index) => (
                    <details className="faq-card" key={question} open={mobileLayout && index === 0}>
                        <summary><span className="faq-marker">{String(index + 1).padStart(2, '0')}</span>{question}</summary>
                        <p>{answer}</p>
                    </details>
                ))}
            </div>
        </div>
    );
};

export default FAQs;
