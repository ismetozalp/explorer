# Explorer v4.5.0

- **Interactive-script prompts can now show coloured buttons and icons.** When a
  custom action asks you a multiple-choice question (a `type: radio` prompt in
  the Script Prompt Protocol), each option can carry its own colour and a
  leading icon — so the important choices jump out. For example, a deploy script
  can list your branches with **`master` in green ⭐** and **`development` in
  magenta 🧪**, while the rest stay plain.
- **How to use it.** In your prompt block, add a `colors:` and/or `icons:` map
  keyed by the option label, or write options inline as objects
  (`{ label, color, icon }`). Any CSS colour works (`#2ea043`, `rebeccapurple`,
  `rgb(...)`), and the icon is just an emoji or short glyph. The value your
  script receives is unchanged — the colour and icon are display only. See the
  **Script Prompt Protocol** section in the README for examples.
- **Safe and theme-aware.** Coloured buttons use an outline style that stays
  readable in both light and dark Cockpit, and colours are sanitised so a script
  can't break the dialog.
