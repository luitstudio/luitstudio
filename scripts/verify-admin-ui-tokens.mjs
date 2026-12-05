import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("..", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

const [tokens, shell, sidebar, system, searchDialog] = await Promise.all([
  read("app/admin/(dashboard)/studio-original-tokens.css"),
  read("components/admin/AdminShell.tsx"),
  read("components/admin/studio-original/ui/sidebar.tsx"),
  read("app/admin/(dashboard)/admin-design-system.css"),
  read("components/admin/studio-original/SearchDialog.tsx"),
]);

assert.match(tokens, /--border:\s*#262626;/, "admin border token must remain #262626");
assert.match(tokens, /--sidebar-border:\s*#262626;/, "sidebar border token must remain #262626");
assert.match(shell, /border-b border-border/, "header must explicitly use the admin border token");
assert.doesNotMatch(sidebar, /group-data-\[side=left\]:border-r/, "desktop sidebar must not render a right separator");
assert.doesNotMatch(sidebar, /group-data-\[side=right\]:border-l/, "desktop sidebar must not render a left separator");
assert.match(system, /\[data-slot="sidebar-container"\][\s\S]*border-inline: 0;/, "desktop sidebar container must explicitly suppress rail borders");
assert.match(system, /\[data-slot="sidebar"\]\[data-mobile="true"\][\s\S]*border-inline: 0;/, "mobile sidebar Sheet must explicitly suppress rail borders");
assert.match(system, /background:\s*var\(--admin-elevated\);/, "floating surfaces must remain opaque");
assert.match(system, /color:\s*var\(--admin-text\);/, "admin form labels must remain readable");
assert.match(tokens, /--sidebar:\s*#171717;/, "sidebar background must remain the Studio Admin charcoal surface");
assert.match(shell, /admin-quick-create[\s\S]*bg-\[#e5e5e5\]/, "Quick Create must retain its intentional light primary action");
assert.match(system, /\.admin-command-dialog[\s\S]*background:\s*#171717;/, "command palette must retain an opaque charcoal panel");
assert.match(searchDialog, /admin-command-dialog/, "search dialog must use the dedicated command palette surface");
assert.match(searchDialog, /className="admin-command"/, "actual cmdk container must receive the command palette class");
assert.match(system, /\[cmdk-item\][\s\S]*background:\s*transparent;/, "unselected command items must be transparent");
assert.match(system, /\[data-selected="true"\][\s\S]*background:\s*#262626;/, "selected command item must use the dark selected surface");
assert.match(system, /\[cmdk-list\][\s\S]*scrollbar-color:\s*#404040 transparent;/, "command list must not use a white scrollbar");

console.log("Admin UI token regression checks passed.");
