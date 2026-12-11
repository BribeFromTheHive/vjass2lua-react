const Optional = () => (
    <div className="info-panel">
        <div className="info-heading">
            <div>
                <span className="guide-eyebrow">OPTIONAL COMPATIBILITY</span>
                <h2>Support for public globals</h2>
            </div>
            <p>Add compatibility code only when your translated resources rely on it.</p>
        </div>
        <article className="info-feature-card">
            <div className="info-feature-mark" aria-hidden="true">_G</div>
            <div>
                <span className="info-card-label">OPTIONAL RUNTIME PLUGIN</span>
                <h3>Global Variable Remapper</h3>
                <p>
                    Use the <a href="https://github.com/BribeFromTheHive/Lua-Core/blob/main/Global%20Variable%20Remapper.lua">Global Variable Remapper</a> when
                    public non-constant vJASS variables need to keep their external prefixed names while remaining accessible internally without that prefix.
                </p>
                <p className="info-muted">String concatenation is handled during translation; no string metatable workaround is needed.</p>
            </div>
        </article>
    </div>
);

export default Optional;
