import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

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
    <HowToGuide />
);

const HowToGuide = () => {
    const [expandedImage, setExpandedImage] = useState<(typeof steps)[number] | null>(null);
    const closeButton = useRef<HTMLButtonElement>(null);
    const imageTrigger = useRef<HTMLButtonElement | null>(null);

    useEffect(() => {
        if (!expandedImage) return undefined;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeButton.current?.focus();
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                setExpandedImage(null);
            } else if (event.key === 'Tab') {
                event.preventDefault();
                closeButton.current?.focus();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = previousOverflow;
            imageTrigger.current?.focus();
        };
    }, [expandedImage]);

    return (
    <>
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
                        <button
                            type="button"
                            className="guide-image-button"
                            aria-label={`Expand image: ${step.title}`}
                            onClick={(event) => {
                                imageTrigger.current = event.currentTarget;
                                setExpandedImage(step);
                            }}
                        >
                            <img src={step.image} alt={step.alt} loading="lazy" />
                            <span className="guide-image-zoom" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none">
                                    <path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3M8 8 3 3m13 5 5-5M3 21l5-5m13 5-5-5" />
                                </svg>
                            </span>
                        </button>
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
    {expandedImage && createPortal(
        <div
            className="guide-image-backdrop"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) setExpandedImage(null);
            }}
        >
            <section
                className="guide-image-dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="guide-image-title"
            >
                <header className="guide-image-dialog-header">
                    <h2 id="guide-image-title">{expandedImage.title}</h2>
                    <button
                        ref={closeButton}
                        type="button"
                        className="guide-image-dialog-close"
                        aria-label="Close image preview"
                        onClick={() => setExpandedImage(null)}
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="m6 6 12 12M18 6 6 18" />
                        </svg>
                    </button>
                </header>
                <img className="guide-image-expanded" src={expandedImage.image} alt={expandedImage.alt} />
            </section>
        </div>,
        document.body,
    )}
    </>
    );
};

export default Intro;
