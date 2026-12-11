const HowItWorks = () => (
    <div>
        <p>
            vJass2Lua recognizes vJASS and Zinc syntax as you type, with syntax
            highlighting in the source editor. In automatic mode, the Lua Output
            refreshes after a short pause, so you can experiment and compare the
            translation while you work. Manual mode lets you choose when to convert.
        </p>
        <p>
            Add related source files in extra tabs when a library depends on them.
            Required libraries must be present for conversion; missing optional
            libraries are reported while conversion continues. Each source file has
            its own Lua output tab, which you can review, copy, or share.
        </p>
        <p>
            The output is a candidate translation. Check it in the context of your
            Warcraft III map, install any runtime support it needs, and test it in
            game before relying on it.
        </p>
    </div>
);

export default HowItWorks;
