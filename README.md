<p align="center"><img src="images/avenger-logo.gif" alt="Avenger" width="468"></p>

# Avenger Desktop — Web Demo

## 🌐 Website: [claudemods.co.uk](https://claudemods.co.uk)

**The taskbar, all apps, the compositor, the login screen and the lock screen are built in house. Avenger Desktop is for Arch Linux, CachyOS and Fedora and runs on its own avenger-linux kernel (written entirely in C++26 with contracts, built with PGO and LTO profiles).**

> ## A demo of Avenger Desktop
> Try the desktop in your browser. Avenger Desktop is not released yet, and a few things here are simulated.
>
> What changed lately: [Patch notes](PATCHNOTES.md).

Try Avenger Desktop in your browser with nothing to install. Log in and explore the taskbar, Start menu, apps, wallpapers, sounds and music.

## The Avenger kernel

The boot menu starts **Avenger Linux**: the custom **avenger-linux** kernel, written entirely in **C++26**, using **contracts**, and built with **PGO** and **LTO** profiles.

## The boot

The demo starts like a real machine: the **Limine boot menu** with the Avenger picture and the taskbar colours, with the **Avenger Linux** entry, then the **Plymouth** splash (the glowing slider), then the login screen. Press **Esc** during the splash for the boot log. **Skip boot ›** (bottom right) jumps straight to the login screen.

![The Avenger boot menu, then the Avenger splash](images/boot.gif)

The desktop uses the same picture and colours: the Limine theme in `data/limine/` themes an existing Limine setup and never changes your bootloader without asking.

The splash: a glowing slider starts on the left, runs to the right, bounces off both sides and returns to the left, then the colour fills the bar all the way to the right.

![The Avenger login screen, then the sign-in animation](images/login.gif)

*The login screen, then the sign-in animation.*

## Getting started

1. Open the demo from [claudemods.co.uk](https://claudemods.co.uk).
2. On the login screen, click **Click to log in** as *Avenger* (the demo has no password).
3. The desktop appears and the music starts.

![The demo desktop with its wallpaper and taskbar](images/desktop.jpg)

![Avenger Sound Studio](images/soundstudio.jpg)
*Avenger Sound Studio, laid out like FxSound.*

## The taskbar

![The demo taskbar](images/taskbar.jpg)

Start, Files, Overview, System Monitor, Updates, Music, Clipboard, Volume, Brightness, Wi-Fi and Bluetooth, Battery, Clock, Notifications and Show desktop, with cyan icons and edge.

## Music

![The music widget playing a song](images/music.jpg)

- Six songs play after you log in, on repeat
- Each plays for 40 seconds, or switch on **Play full songs**
- Play, pause, skip, volume and a song list, with the video in the widget
- The music dips while a system sound plays

## What you can try

- **A whole machine in a tab:** the demo starts with the boot menu, then the Avenger Plymouth animation (press **Esc** to see the boot log, like the real boot), then the login screen

- **Start menu** with search and all the apps. Type, move with the **arrow keys** and press **Enter** to open the highlighted app
- **Overview** of open windows, with previews; click anywhere to go back
- **Windows** you can move, resize, snap, minimise and close
- **Voice typing** – a microphone button in the apps and next to the Start menu search (needs a browser with speech recognition, and microphone permission)
- **Files** – Home, Desktop and more, with a *Select app* picker for opening files, a Files settings page, and a disk tool with Sunburst, Tree, Map and Largest files views
- **Settings** – colours, wallpapers including the CachyOS collection, mouse pointer size and colour, and more
- **Volume pop-up → Microphone** shows a live **level bar** like OBS (-60 to 0 dB, green / yellow / red, peak marker). It uses your real microphone if you allow it, otherwise a demo signal
- **Clipboard** keeps text and **real pictures**: copy or paste an image and it appears as a preview
- **Notifications and system sounds**, including volume, **charger plugged in / pulled out** and the other event sounds
- A **microphone icon at the end of text fields** starts voice typing
- **Setup** – the one-time setup as its own app with the Avenger lettering (Colours, Wallpaper, Taskbar, Sound, Power, Apps & updates, Finish). *Avenger (default)* is the first colour scheme, and Wallpaper is its own page with big pictures. Finish opens **Welcome**

![Avenger Setup](images/setup-welcome.jpg)

![The Wallpaper page of Avenger Setup](images/setup-pictures.jpg)

- **Welcome** – a tour with a *What's new* page; it has no setup in it
- **Wi-Fi widget → Speed test** – download, upload, ping and jitter (simulated in the demo; the desktop measures them for real, natively, with no web page)

![The speed test in the Wi-Fi widget](images/speedtest-wifi.jpg)

- **Login screen** (no password in the demo: click *Click to log in*), **lock screen** and power menu
- A version note in the corner with your local date

## Apps in the demo

Files, Browser, Settings, Store, Terminal, Editor, System Monitor, Recovery, Firewall, VNC Viewer, Calculator, Paint, Player, Tube, Burner, Link, Wiki, Welcome and many more.

## What is simulated

The **Mixer** is one window with no tabs: the left panel has the overall volume, a slider and Mute for every app, the outputs (**Avenger** first) and the microphone, and the **Sound Studio** fills the rest (FxSound-style: presets and output drop-downs, a live visualiser, effect sliders and the equaliser; the Volume pop-up only has the volume slider, the output device and a link to it) uses a real Web Audio chain in FxSound's order: 10-band EQ, Clarity, Ambience, Surround, Master Gain and Balance, Bass Boost and Dynamic Boost. It processes the Player and the Mixer's test sound. The desktop routes every app through PipeWire; Clarity, Ambience and Dynamic Boost are approximations of FxSound's in both.


The demo is a web page, so it can't touch your real computer. Wi-Fi, Bluetooth, updates, software installs, disks and similar are examples only.

## Running it yourself

Unzip the demo, then on Linux:

```bash
cd avenger-desktop-demo
python3 -m http.server 8765
```

It opens at <http://localhost:8765>. Open it at that address rather than straight from your files, so YouTube music plays.

On a web server, upload the folder as it is.

## Feedback

- Discord: <https://discord.gg/ScWVkBkGcX>
- GitHub: <https://github.com/claudemods>
- Website: <https://claudemods.co.uk>

---

*This is a demo of a work in progress. Avenger Desktop has not been released.*

## The apps

The apps are the same list, names and order as the desktop's Start menu. Beyond the basics the demo has working versions of several desktop features: **Chat** (networks, nick menu, topic, settings), **Source** (editor commands), **Keyring** (real AES-256 encryption of text and files), **Keys** (one-time codes), **Hub** (real calendar and contact files), **Recorder** (your microphone), **Files settings**, **Paint** filters, and more. Some apps only show a message for actions that need the real system.
