# Sleep Control: GNOME Shell extension 🌙

A top-bar menu for Ubuntu / GNOME Shell that changes when the screen blanks and when the computer suspends, in one click, without opening Settings.

## Features

- **Screen blank:** Never, 10 seconds, or 5, 10, 15 or 30 minutes (`org.gnome.desktop.session idle-delay`)
- **Automatic suspend on AC power:** Never, 10 or 30 minutes, or 1 hour (`org.gnome.settings-daemon.plugins.power sleep-inactive-ac-timeout` and `sleep-inactive-ac-type`)
- A check mark shows the current value each time the menu opens (no check mark if the value set in GNOME Settings is not in the list)

## Tech stack

JavaScript (ES modules) · GJS · GNOME Shell 46 APIs (PanelMenu, PopupMenu, Gio.Settings)

## Install

```bash
git clone https://github.com/Sedki7/sleep-control-ubuntu-extension \
  ~/.local/share/gnome-shell/extensions/sleep-control@sedki
```

Log out and back in so GNOME Shell finds the extension, then enable it:

```bash
gnome-extensions enable sleep-control@sedki
```

## Writing your own extension

I wrote down the steps I followed to build this one in [GUIDE.md](GUIDE.md).
