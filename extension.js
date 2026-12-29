import St from 'gi://St';
import GObject from 'gi://GObject';
import Gio from 'gi://Gio';

import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import * as PanelMenu from 'resource:///org/gnome/shell/ui/panelMenu.js';
import * as PopupMenu from 'resource:///org/gnome/shell/ui/popupMenu.js';

const Indicator = GObject.registerClass(
class Indicator extends PanelMenu.Button {
    _init() {
        super._init(0.0, 'Sleep Control');

        // GNOME settings
        this._sessionSettings = new Gio.Settings({
            schema_id: 'org.gnome.desktop.session',
        });

        this._powerSettings = new Gio.Settings({
            schema_id: 'org.gnome.settings-daemon.plugins.power',
        });

        const label = new St.Icon({
            icon_name: 'preferences-system-symbolic',
            style_class: 'system-status-icon',
        });

        this.add_child(label);

        // =========================
        // Screen blanking
        // =========================

        this.menu.addMenuItem(
            new PopupMenu.PopupSeparatorMenuItem()
        );

        const screenTitle = new PopupMenu.PopupMenuItem(
            'Screen blank',
            { reactive: false }
        );

        this.menu.addMenuItem(screenTitle);

        this._screenItems = [];

        const screenOptions = [
            ['Never', 0],
            ['10 seconds', 10],
            ['5 minutes', 300],
            ['10 minutes', 600],
            ['15 minutes', 900],
            ['30 minutes', 1800],
        ];

        for (const [name, seconds] of screenOptions) {
            const item = new PopupMenu.PopupMenuItem(name);

            this._screenItems.push({
                item,
                seconds,
            });

            item.connect('activate', () => {
                this._sessionSettings.set_uint(
                    'idle-delay',
                    seconds
                );

                this._updateScreenSelection();
            });

            this.menu.addMenuItem(item);
        }

        // =========================
        // Automatic suspend
        // =========================

        this.menu.addMenuItem(
            new PopupMenu.PopupSeparatorMenuItem()
        );

        const suspendTitle = new PopupMenu.PopupMenuItem(
            'Automatic suspend',
            { reactive: false }
        );

        this.menu.addMenuItem(suspendTitle);

        this._suspendItems = [];

        const suspendOptions = [
            ['Never', 0],
            ['10 minutes', 600],
            ['30 minutes', 1800],
            ['1 hour', 3600],
        ];

        for (const [name, seconds] of suspendOptions) {
            const item = new PopupMenu.PopupMenuItem(name);

            this._suspendItems.push({
                item,
                seconds,
            });

            item.connect('activate', () => {
                this._setSuspendTimeout(seconds);
                this._updateSuspendSelection();
            });

            this.menu.addMenuItem(item);
        }

        // Update check marks whenever the menu opens
        this.menu.connect('open-state-changed', (_, open) => {
            if (open) {
                this._updateScreenSelection();
                this._updateSuspendSelection();
            }
        });

        // Initial state
        this._updateScreenSelection();
        this._updateSuspendSelection();
    }

    // =========================
    // Screen selection
    // =========================

    _updateScreenSelection() {
        const currentSeconds =
            this._sessionSettings.get_uint('idle-delay');

        for (const { item, seconds } of this._screenItems) {
            item.setOrnament(
                seconds === currentSeconds
                    ? PopupMenu.Ornament.CHECK
                    : PopupMenu.Ornament.NONE
            );
        }
    }

    // =========================
    // Suspend selection
    // =========================

    // GNOME Settings switches automatic suspend off with
    // 'sleep-inactive-ac-type' = 'nothing' and keeps the timeout,
    // so both keys have to be read and written.

    _getSuspendTimeout() {
        const type =
            this._powerSettings.get_string('sleep-inactive-ac-type');

        if (type === 'nothing')
            return 0;

        // This key is a signed integer, unlike 'idle-delay'
        return this._powerSettings.get_int('sleep-inactive-ac-timeout');
    }

    _setSuspendTimeout(seconds) {
        if (seconds === 0) {
            this._powerSettings.set_string(
                'sleep-inactive-ac-type',
                'nothing'
            );
            return;
        }

        this._powerSettings.set_int(
            'sleep-inactive-ac-timeout',
            seconds
        );

        // Turn suspend back on, but keep a custom action like 'hibernate'
        if (this._powerSettings.get_string('sleep-inactive-ac-type') === 'nothing') {
            this._powerSettings.set_string(
                'sleep-inactive-ac-type',
                'suspend'
            );
        }
    }

    _updateSuspendSelection() {
        const currentSeconds = this._getSuspendTimeout();

        for (const { item, seconds } of this._suspendItems) {
            item.setOrnament(
                seconds === currentSeconds
                    ? PopupMenu.Ornament.CHECK
                    : PopupMenu.Ornament.NONE
            );
        }
    }
});

export default class SleepControlExtension {
    enable() {
        this._indicator = new Indicator();

        Main.panel.addToStatusArea(
            'sleep-control',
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