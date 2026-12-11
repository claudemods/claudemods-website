<p align="center"><img src="images/avenger-logo.gif" alt="Avenger" width="468"></p>

# Avenger Desktop

## 🌐 Website: [claudemods.co.uk](https://claudemods.co.uk)

**The taskbar, all apps, the compositor, the login screen and the lock screen are built in house.**

> ## 🚧 Work in progress — not released
> Avenger Desktop is still being built. There is **no release yet**. Some features are unfinished or untested, things change daily, and you should not rely on it on a machine you care about.
> Current version: **0.1.0 (development build, pre-launch)**.

Avenger Desktop is a Windows 11-style Linux desktop for gamers and power users on **Arch Linux and CachyOS and Fedora**, with its own Wayland compositor, a floating taskbar, animated wallpapers and a full set of built-in apps. X11 apps run through XWayland. The interface is Qt Quick (QML) with a C++26 back end.

![Avenger Desktop with the Avenger wallpaper and taskbar](images/desktop.gif)

## The taskbar

![The floating taskbar with its cyan icons and edge](images/taskbar.png)

A floating, gradient taskbar with cyan (`#00ffff`) icons and edge. From left to right:

- **Start** – the app menu
- **Files** – the file manager
- **Overview** – every open window at once
- **System Monitor**
- **Updates** – see and install system updates
- **Music** – what is playing, plus Spotify and YouTube Music
- **Clipboard** – history of what you copied
- **Volume** – up to 150%, devices, per-app volume, equaliser
- **Brightness** – with Night Light and Game Mode
- **Wi-Fi and Bluetooth** – networks and devices in one pop-up
- **Battery** – power profiles, health and charge limit
- **Clock and calendar**
- **Notifications** – history and Do Not Disturb
- **Show desktop**

You can put it at the bottom, top, left or right.

## Start menu

![The Start menu with Avenger's apps](images/start-menu.png)

Search, pinned apps you can drag into any order, all apps, lock and power buttons. Flatpak, AppImage and other installed apps appear here too.

## Wallpapers and colours

![The wallpaper page in Settings](images/wallpapers.png)

- The animated **Avenger** wallpaper and the Avenger collection
- **CachyOS wallpapers**, when the `cachyos-wallpapers` package is installed
- Your own pictures and GIFs
- Fill, Fit, Stretch, Centre or Tile, with a zoom slider
- Delete pictures you don't want
- Several colour schemes, or your own background, text and accent colours

## Desktop features

- **Overview** with window previews, search, virtual desktops, click anywhere to go back, and ✕ to force close
- **Full screen** apps cover the taskbar
- **Several monitors**, each with its own taskbar
- **Desktop icons** and a right-click menu
- **Notifications** with pop-ups, history and Do Not Disturb
- **System sounds** for login, notifications, errors and more, with music turned down while they play
- **Performance overlay** – CPU, GPU, RAM, temperatures and frame rate over games
- **Game Mode** – effects off and tearing allowed for lower latency
- **Power and battery** – power profiles, sleep blocking, charge limit
- **Adjustable mouse pointer** size and colour
- **Voice typing**
- **Login screen** and **lock screen**
- **First-boot setup**, then a Welcome app with a *What's new* page
- **Boot time notification** at sign-in
- **HDR** (experimental)

## Apps

### Files and storage
| App | What it does |
|---|---|
| Files | Tabs, split view, search and trash. Reads ext4, NTFS, exFAT and FAT32. Disk usage, duplicate finder, cleaner, SFTP/FTP/WebDAV transfers, file hashes and an assistant |
| Archive | Create, open and extract archives |
| Viewer | Pictures: zoom, rotate, slideshow, adjustments |
| Shot | Screenshots with mark-up |
| Image Writer | Write ISO images to USB drives |
| Partitions | Plan and apply partition changes |
| Downloads and Torrent | Downloads and torrents in one list |

### Internet and people
| App | What it does |
|---|---|
| Browser | Tabs, bookmarks, history, downloads, private windows, tracker blocking |
| Mail | Folders, compose, reply, forward |
| Chat | IRC client |
| Remote and VNC | Connect to other computers over RDP, VNC and SSH |
| Link | Connect an Android phone |
| Tube | Search, play and download online video and music |
| DNS and Firewall | Encrypted DNS and firewall rules |

### Media and creativity
| App | What it does |
|---|---|
| Player | Music and video, with its own FFmpeg-based engine |
| Mixer | Per-app volume and a 10-band equaliser |
| Recorder | Record your voice or screen |
| Camera | Photos and video from a webcam |
| Scan | Scan to images or multi-page PDF |
| Burner | Make and burn discs |
| Paint | Layers, brushes, shapes and filters |

### Everyday tools
| App | What it does |
|---|---|
| Editor, Source and Write | Code and text editing, project search, Git, PDF tabs |
| Calculator | Simple, science, statistics and number bases |
| Clock, Stopwatch and Alarm | World clocks, timers and alarms |
| Notes and Sticky Notes | Notes on the desktop |
| Hub | Calendar, contacts, tasks and notes |
| Keys and Keyring | Two-factor codes, QR codes, OpenPGP |
| Ruler, Magnifier and Mouse | Screen and pointer tools |

### System
| App | What it does |
|---|---|
| Settings | Every setting in one searchable place |
| Store | Install, update and remove software: pacman, AUR, Flatpak, AppImage |
| Terminal | Tabs, split panes, find |
| System Monitor | CPU, memory, disk, network, processes |
| Logs | Read the system journal |
| Boot | BIOS time and boot history |
| Machines | Virtual machines with QEMU/KVM |
| Emulator | Run Windows programs and games with Proton |
| Android | Android apps |
| Mirrors and Kernels | Fastest mirrors, kernels and schedulers |
| Recovery | System recovery tools |
| Wiki | Help for every app and feature |

## Building

For developers only, while this is unreleased. Needs Arch or CachyOS, Qt 6.8 or newer and GCC 16.

```bash
cd avenger-desktop-src
sh tools/install-deps.sh
cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build build
```

To try the shell in an ordinary window:

```bash
./build/avenger-shell --demo
```

Some internal names still say `claude`; the rename to Avenger is not finished.

## Report issues and get involved

- Discord: <https://discord.gg/ScWVkBkGcX>
- GitHub: <https://github.com/claudemods>
- Website: <https://claudemods.co.uk>

---

*Avenger Desktop is a work in progress and has not been released.*
