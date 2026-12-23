# Sleep Control: GNOME Shell extension 🌙

A top-bar menu for Ubuntu / GNOME Shell that changes when the screen blanks and when the computer suspends, in one click, without opening Settings.

## Features

- **Screen blank:** Never, 10 seconds, 10, 15 or 30 minutes (`org.gnome.desktop.session idle-delay`)
- **Automatic suspend on AC power:** Never, 10 or 30 minutes, or 1 hour (`org.gnome.settings-daemon.plugins.power sleep-inactive-ac-timeout`)
- A check mark shows the current value each time the menu opens

## Tech stack

JavaScript (ES modules) · GJS · GNOME Shell 46 APIs (PanelMenu, PopupMenu, Gio.Settings)

## Install

```bash
git clone https://github.com/Sedki7/sleep-control-ubuntu-extension \
  ~/.local/share/gnome-shell/extensions/sleep-control@sedki
gnome-extensions enable sleep-control@sedki
```

Log out and back in (on Wayland) so GNOME Shell loads the extension.

## Writing your own extension

I wrote down the steps I followed to build this one in [GUIDE.md](GUIDE.md).
