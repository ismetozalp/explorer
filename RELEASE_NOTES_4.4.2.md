# Explorer v4.4.2

- **No white flash when opening Explorer in a dark Cockpit.** Explorer now paints
  the right background before its stylesheets load and stays hidden until it's
  ready, so a dark session no longer flashes white as it opens.
- **"Follow system" follows Cockpit's theme.** If Cockpit is set to Dark but your
  OS is Light, Explorer now stays dark to match Cockpit (previously it followed
  only the OS).
- **Clear startup error.** If Explorer ever fails to load, it shows a short error
  message instead of a blank pane.

Thanks to @Whatevser for the fix (PR #3).
