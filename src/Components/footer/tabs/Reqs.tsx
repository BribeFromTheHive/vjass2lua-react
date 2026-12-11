const requirements = [
    {
        label: '01 · Protect your work',
        title: 'Keep a backup',
        body: 'Save a version-controlled or backup copy of the map before changing its script language or integrating generated Lua.',
    },
    {
        label: '02 · Configure Warcraft III',
        title: 'Enable Lua in the map',
        body: 'In World Editor, open Scenario → Map Options and select Lua as the script language. Follow Blizzard’s guidance for maps with custom script and custom triggers.',
    },
    {
        label: '03 · Integrate deliberately',
        title: 'Review and test output',
        body: 'Check API globals, initialization order, runtime assumptions, and map-specific dependencies. Test the result in the target map before relying on it.',
    },
];

const Reqs = () => (
    <div className="info-panel">
        <div className="info-heading">
            <div>
                <span className="guide-eyebrow">BEFORE YOU INTEGRATE</span>
                <h2>Prepare the target map</h2>
            </div>
            <p>This browser tool converts source text; it does not edit or save a Warcraft III map.</p>
        </div>
        <div className="info-card-grid">
            {requirements.map((item) => (
                <article className="info-card" key={item.title}>
                    <span className="info-card-label">{item.label}</span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                </article>
            ))}
        </div>
        <div className="runtime-note">
            <span className="runtime-note-icon" aria-hidden="true">i</span>
            <p>
                Some generated code uses the <a href="https://github.com/BribeFromTheHive/Lua-Core/blob/main/vJass2Lua%20Runtime%20Plugin.lua">vJass2Lua Runtime Plugin</a> for
                struct or module behavior, or <a href="https://www.hiveworkshop.com/threads/global-initialization.317099/">Total Initialization</a> for its
                initialization model. Include these only when the translated code needs them; neither tool converts a whole map.
            </p>
        </div>
    </div>
);

export default Reqs;
