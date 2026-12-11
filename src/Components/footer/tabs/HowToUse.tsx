const steps = [
    {
        number: '01',
        title: 'Edit vJASS or Zinc',
        description: 'Syntax highlighting helps you read the source as you type. Open related libraries in extra tabs when the code depends on them.',
        image: './how-to/01-live-translation.png',
        alt: 'vJASS source and translated Lua displayed side by side in the editor.',
    },
    {
        number: '02',
        title: 'Follow the Lua output',
        description: 'Automatic mode refreshes after a short pause. The two panes follow corresponding lines, even when translation changes the line count.',
        image: './how-to/02-dependencies.png',
        alt: 'Custom Projectiles and its Vector dependency open as source and Lua tabs.',
    },
    {
        number: '03',
        title: 'Copy or export your result',
        description: 'Share one Lua file or download all generated files together. Review the translation and test it in your map before use.',
        image: './how-to/03-share-output.png',
        alt: 'Share Lua dialog with individual file copy actions and a download all as ZIP option.',
    },
];

const Intro = () => (
    <div className="how-to-guide">
        <div className="guide-intro">
            <div className="guide-intro-copy">
                <span className="guide-eyebrow">A QUICK TOUR</span>
                <h2>Convert vJASS and Zinc into Lua</h2>
                <p>
                    vJass2Lua understands vJASS and Zinc syntax, highlights your source,
                    and lets you inspect the Lua translation as you work. Choose automatic
                    conversion to experiment live, or switch to manual mode when you want
                    to control each conversion.
                </p>
            </div>
            <div className="guide-flow" aria-label="Source flows into Lua output">
                <span>vJASS</span><i aria-hidden="true">→</i><span>Lua</span>
            </div>
        </div>
        <div className="guide-steps">
            {steps.map((step) => (
                <article className="guide-step" key={step.number}>
                    <div className="guide-step-copy">
                        <span className="guide-step-number">{step.number}</span>
                        <div>
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </div>
                    </div>
                    <figure>
                        <img src={step.image} alt={step.alt} loading="lazy" />
                    </figure>
                </article>
            ))}
        </div>
        <p className="guide-note">
            Required libraries must be open in a source tab before conversion. Missing
            optional libraries are listed in the status message and skipped. Generated
            Lua is a candidate translation; validate it in your Warcraft III project.
        </p>
    </div>
);

export default Intro;
