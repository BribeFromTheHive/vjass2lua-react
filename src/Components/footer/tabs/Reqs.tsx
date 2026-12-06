const Reqs = () => (
    <div>
        <p>
            This page is a source transcompiler. It does not currently open,
            modify, or save Warcraft III map files.
        </p>
        <ul>
            <li>A backup or version-controlled copy of the map.</li>
            <li>A Warcraft III version with Lua map support and a map whose
                script language is set to Lua in the World Editor.</li>
            <li>Manual review of generated Lua, including Warcraft API globals,
                initialization order, and runtime behavior.</li>
            <li>
                <a href="https://github.com/BribeFromTheHive/Lua-Core/blob/main/vJass2Lua%20Runtime%20Plugin.lua">
                    The vJass2Lua Runtime Plugin
                </a>{' '}
                only when the generated code relies on its compatibility layer.
            </li>
            <li>
                <a href="https://www.hiveworkshop.com/threads/global-initialization.317099/">
                    Total Initialization
                </a>{' '}
                when the converted code relies on its initialization model.
            </li>
        </ul>
    </div>
);
export default Reqs;
