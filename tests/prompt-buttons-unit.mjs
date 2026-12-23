// Unit tests for the Script Prompt Protocol choice-button builder and its
// colour/icon sanitizers (js/features/actions.js): _choiceButtonsFromSpec,
// _safeCssColor, _safeIcon. Loads actions.js into a vm sandbox (it just assigns
// window.ExplorerActions = { ...methods }) and calls the pure methods on the
// mixin itself, same vm pattern as selection-summary-unit.mjs.
import assert from 'node:assert';
import vm from 'node:vm';
import fs from 'node:fs';

const sandbox = { window: {}, console };
const url = new URL('../js/features/actions.js', import.meta.url);
vm.runInNewContext(fs.readFileSync(url, 'utf8'), sandbox, { filename: url.pathname });
const A = sandbox.window.ExplorerActions;
assert.ok(A && typeof A._choiceButtonsFromSpec === 'function', 'ExplorerActions._choiceButtonsFromSpec loaded');

const build = (spec) => A._choiceButtonsFromSpec.call(A, spec);
const color = (v) => A._safeCssColor.call(A, v);
const icon = (v) => A._safeIcon.call(A, v);

// ── _safeCssColor: accepts a safe subset, rejects anything that could escape ──
for (const ok of ['#2ea043', '#a37', 'rebeccapurple', 'rgb(46, 160, 67)', 'hsl(120, 50%, 40%)', 'rgba(0,0,0,.5)']) {
    assert.strictEqual(color(ok), ok, `colour kept: ${ok}`);
}
for (const bad of ['red; background:url(x)', 'green"></button>', 'blue{}', 'x\\y', "a'b", '<svg>']) {
    assert.strictEqual(color(bad), '', `colour rejected: ${bad}`);
}
assert.strictEqual(color(null), '', 'null colour → empty');
assert.strictEqual(color('  teal  '), 'teal', 'colour trimmed');
assert.strictEqual(color('#'.padEnd(40, 'a')).length === 0 || color('#'.padEnd(40, 'a')).length <= 32, true, 'overlong colour capped/rejected');

// ── _safeIcon: short, single-line, stripped ─────────────────────────────────
assert.strictEqual(icon('⭐'), '⭐', 'emoji icon kept');
assert.strictEqual(icon('  🧪 '), '🧪', 'icon trimmed');
assert.strictEqual(icon('a\nb\tc'), 'abc', 'icon newlines/tabs stripped');
assert.strictEqual(icon(null), '', 'null icon → empty');
assert.ok(icon('x'.repeat(50)).length <= 8, 'icon capped to 8');

// ── _choiceButtonsFromSpec: plain string options (back-compat) ──────────────
{
    const b = build({ options: ['dev', 'staging', 'prod'], default: 'staging' });
    // Re-home vm-created arrays into this realm before deepStrictEqual (the
    // sandbox's Array.prototype differs, so a raw vm array never deep-equals one
    // built here — compare via Array.from).
    assert.deepStrictEqual(Array.from(b, x => x.id), ['dev', 'staging', 'prod'], 'ids are the option strings');
    assert.deepStrictEqual(Array.from(b, x => x.label), ['dev', 'staging', 'prod'], 'labels are the option strings');
    assert.strictEqual(b[1].variant, 'primary', 'default option is primary');
    assert.strictEqual(b[0].variant, 'outline-primary', 'non-default is outline-primary');
    assert.ok(!('color' in b[0]) && !('icon' in b[0]), 'no colour/icon when none given');
}

// ── colours + icons via parallel maps ───────────────────────────────────────
{
    const b = build({
        options: ['master', 'development', 'feature/x'],
        colors: { master: '#2ea043', development: 'rebeccapurple', 'feature/x': 'bad;value' },
        icons: { master: '⭐', development: '🧪' },
        default: 'master',
    });
    assert.strictEqual(b[0].color, '#2ea043', 'master colour applied');
    assert.strictEqual(b[0].icon, '⭐', 'master icon applied');
    assert.strictEqual(b[0].variant, 'primary', 'master is default');
    assert.strictEqual(b[1].color, 'rebeccapurple', 'development colour applied');
    assert.strictEqual(b[1].icon, '🧪', 'development icon applied');
    assert.ok(!('color' in b[2]), 'unsafe colour dropped for feature/x');
    assert.ok(!('icon' in b[2]), 'no icon for feature/x');
}

// ── object options ({ label, color, icon }) ─────────────────────────────────
{
    const b = build({
        options: [
            { label: 'master', color: '#2ea043', icon: '⭐' },
            { value: 'dev', color: 'teal' },
            'plain',
        ],
        default: 'dev',
    });
    assert.strictEqual(b[0].id, 'master', 'object label → id');
    assert.strictEqual(b[0].color, '#2ea043', 'object colour applied');
    assert.strictEqual(b[1].id, 'dev', 'object value → id when no label');
    assert.strictEqual(b[1].variant, 'primary', 'default matches object value');
    assert.strictEqual(b[2].id, 'plain', 'plain string still works alongside objects');
}

// ── per-option object overrides the map; empty options → [] ─────────────────
{
    const b = build({ options: [{ label: 'a', color: 'teal' }], colors: { a: 'red' } });
    assert.strictEqual(b[0].color, 'teal', 'inline object colour wins over colors map');
    assert.strictEqual(Array.from(build({})).length, 0, 'no options → empty list');
    assert.strictEqual(Array.from(build({ options: 'nope' })).length, 0, 'non-array options → empty list');
}

console.log('prompt-buttons-unit: all assertions passed');
