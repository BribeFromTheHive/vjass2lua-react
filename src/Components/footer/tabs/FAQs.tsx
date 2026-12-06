const FAQs = () => (
    <ol>
        <li>
            <strong>Q: What does vJass2Lua convert?</strong>
            <br />
            A: It converts pasted vJASS or Zinc source into candidate Lua
            source. It does not open a Warcraft III map, read a trigger tree,
            convert GUI triggers, resolve every map dependency, or write a
            finished map file. Review and test the generated Lua before using
            it in a map.
        </li>
        <li>
            <strong>Q: Can I convert my entire map with this page?</strong>
            <br />
            A: No. The current tool has no .w3x/.w3m/.wtg import or export
            pipeline and cannot convert an entire map in one operation. Use it
            for source snippets or manually managed script sections.
        </li>
        <li>
            <strong>Q: How do I enable Lua in a Warcraft III map?</strong>
            <br />
            A: This is a Warcraft III World Editor operation, separate from
            this page. On a backup copy, open Scenario &gt; Map Options and
            select Lua in the Script Language dropdown. Blizzard’s Lua rollout
            notes say that maps using custom script must disable all custom
            triggers before conversion, so maps containing vJASS/custom script
            may require a staged migration rather than a simple switch. After
            switching, recreate or paste the reviewed Lua into the map’s Lua
            custom-script locations and test in-game.
        </li>
        <li>
            <strong>Q: Does the runtime plugin make map conversion automatic?</strong>
            <br />
            A: No. The runtime plugin supplies compatibility behavior used by
            some generated Lua, such as struct/module-style support. It does
            not provide map-file access, trigger editing, GUI conversion, or
            dependency discovery. Its availability and compatibility still
            need to be verified for the target map and Warcraft III version.
        </li>
        <li>
            <strong>Q: Can this page edit a HiveWE map directly?</strong>
            <br />
            A: Not currently. A browser page cannot safely write to a local
            HiveWE project or map without a local companion application and an
            explicit bridge. HiveWE’s current upstream feature list focuses on
            terrain, object, pathing, and related editor features; its README
            points to WC3 TypeScript as a separate trigger-editing tool. A
            direct integration would therefore require coordinated changes in
            the native editor and a local bridge API.
        </li>
        <li>
            <strong>Q: What is the safest current workflow?</strong>
            <br />
            A: Keep the original map under version control or backups, export
            or copy one source unit at a time, convert it here, inspect the
            generated Lua and EmmyLua annotations, install any required
            runtime code, then test in a Lua-configured map. Treat warnings,
            undeclared API globals, initialization order, and runtime behavior
            as manual review items.
        </li>
    </ol>
);

export default FAQs;
