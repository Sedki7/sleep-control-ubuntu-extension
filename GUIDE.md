# Ubuntu / GNOME Shell Extension

A simple guide to create and test a GNOME Shell extension on Ubuntu.

## 1. Install requirements

```bash
sudo apt install gnome-shell gnome-shell-extension-manager gjs
```

Check your GNOME version:

```bash
gnome-shell --version
```

## 2. Create the extension

Create the extension folder:

```bash
mkdir -p ~/.local/share/gnome-shell/extensions/my-extension@example.com
cd ~/.local/share/gnome-shell/extensions/my-extension@example.com
```

Create two files:

```text
metadata.json
extension.js
```

## 3. Create `metadata.json`

```json
{
    "uuid": "my-extension@example.com",
    "name": "My Extension",
    "description": "My first GNOME Shell extension",
    "version": 1,
    "shell-version": ["46"]
}
```

Change `46` to your GNOME Shell version if necessary.

## 4. Create `extension.js`

Basic extension:

```js
import St from 'gi://St';
import GObject from 'gi://GObject';

import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import * as PanelMenu from 'resource:///org/gnome/shell/ui/panelMenu.js';

const Indicator = GObject.registerClass(
class Indicator extends PanelMenu.Button {
    _init() {
        super._init(0.0, 'My Extension');

        const label = new St.Label({
            text: 'HELLO',
            y_align: 2,
        });

        this.add_child(label);
    }
});

export default class MyExtension {
    enable() {
        this._indicator = new Indicator();

        Main.panel.addToStatusArea(
            'my-extension',
            this._indicator,
            0,
            'right'
        );
    }

    disable() {
        this._indicator?.destroy();
        this._indicator = null;
    }
}
```

## 5. Enable the extension

Log out and back in first, so GNOME Shell finds the new extension. Then:

```bash
gnome-extensions enable my-extension@example.com
```

Check its status:

```bash
gnome-extensions info my-extension@example.com
```

You should see:

```text
State: ACTIVE
```

## 6. Reload after changes

On X11:

```text
Alt + F2
```

Then type:

```text
r
```

Press Enter.

On Wayland, log out and back in, or test in a nested GNOME Shell window:

```bash
dbus-run-session -- gnome-shell --nested --wayland
```

Disabling and enabling the extension is not enough: GNOME Shell 45 and later
keep the old `extension.js` in memory until the shell restarts.

## 7. Useful imports

GNOME libraries:

```js
import Gio from 'gi://Gio';
import St from 'gi://St';
import GObject from 'gi://GObject';
```

GNOME Shell UI:

```js
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import * as PanelMenu from 'resource:///org/gnome/shell/ui/panelMenu.js';
import * as PopupMenu from 'resource:///org/gnome/shell/ui/popupMenu.js';
import * as MessageTray from 'resource:///org/gnome/shell/ui/messageTray.js';
```

## 8. Useful documentation

* GJS: https://gjs.guide/
* GNOME Shell Extensions: https://gjs.guide/extensions/
* GNOME API: https://gjs-docs.gnome.org/
* GNOME Shell source: https://gitlab.gnome.org/GNOME/gnome-shell

## 9. Debugging

Check extension errors:

```bash
journalctl -b --no-pager | grep -i "my-extension"
```

GNOME Looking Glass:

```text
Alt + F2 → lg
```
