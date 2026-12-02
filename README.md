# mktext

mktext is a Markdown notepad for your own computer: open a folder and start typing, and every note
stays an ordinary `.md` file there, synced by whatever you already use. It also works beside the
coding agents you have (Claude Code, Codex, Cursor) and keeps a readable record of what they did.

<img src="images/hero-night.png" alt="The mktext window: a folder of notes in the rail, a release plan in split view with its diagram drawn, and an agent's conversation beside it" width="100%">

**Free to use. No account, no telemetry.**
[Website](https://fieldvane.github.io/mktext-app/) ·
[Documentation](https://fieldvane.github.io/mktext-app/docs.html) ·
[Guides](https://fieldvane.github.io/mktext-app/guides.html) ·
[What's new](https://fieldvane.github.io/mktext-app/whats-new.html) ·
[Report a bug](https://github.com/fieldvane/mktext-app/issues/new?template=bug.yml)

## Download

Every file is on the [latest release](https://github.com/fieldvane/mktext-app/releases/latest).
Each name carries the version, written `…` below.

### Windows

| File | What it is |
| --- | --- |
| [`mktext_…_x64-setup.exe`](https://github.com/fieldvane/mktext-app/releases/latest) | **Start here.** Installs for you alone, with no administrator needed, and updates itself. |
| [`mktext_…_x64_en-US.msi`](https://github.com/fieldvane/mktext-app/releases/latest) | For machines managed with MSI packages. **It does not update itself**: download the new one from here. |
| [`mktext-windows-x64-portable.exe`](https://github.com/fieldvane/mktext-app/releases/latest) | Runs without installing, for trying a build. |

### macOS

| File | What it is |
| --- | --- |
| [`mktext_…_universal.dmg`](https://github.com/fieldvane/mktext-app/releases/latest) | One app for Apple silicon and Intel. Drag it to Applications. It updates itself. |

### Linux

| File | What it is |
| --- | --- |
| [`mktext_…_amd64.AppImage`](https://github.com/fieldvane/mktext-app/releases/latest) | Any distribution. Make it executable and run it. It updates itself. |
| [`mktext_…_amd64.deb`](https://github.com/fieldvane/mktext-app/releases/latest) | Debian, Ubuntu and their family: `sudo apt install ./mktext_…_amd64.deb` |
| [`mktext-…-1.x86_64.rpm`](https://github.com/fieldvane/mktext-app/releases/latest) | Fedora, openSUSE and their family: `sudo dnf install ./mktext-…-1.x86_64.rpm` |

Or let the install script choose the `.deb`, `.rpm` or AppImage for your system, check it, and
install it. Run it again to update:

```bash
curl -fsSL https://raw.githubusercontent.com/fieldvane/mktext-app/main/install.sh | sh
```

On Arch Linux, the AUR package `mktext-bin`: `paru -S mktext-bin`, or `yay -S mktext-bin`.

### Checking a download

Each release carries `SHA256SUMS`, the fingerprint of every file in it. The install script checks
it for you. By hand, in the folder holding the download and `SHA256SUMS`:

| System | Command |
| --- | --- |
| Linux | `sha256sum --check --ignore-missing SHA256SUMS` |
| macOS | `shasum -a 256 mktext_…_universal.dmg`, then find the same line in `SHA256SUMS` |
| Windows | `(Get-FileHash .\mktext_…_x64-setup.exe).Hash.ToLower()` in PowerShell, then find the same value in `SHA256SUMS` |

## What it needs

| System | Needs |
| --- | --- |
| Windows | Windows 10 or 11, 64-bit. Microsoft Edge WebView2, which Windows 11 and an up-to-date Windows 10 already have; the setup installs it when it is missing. |
| macOS | A Mac with Apple silicon or Intel. |
| Linux | x86-64, and a distribution at least as new as Ubuntu 22.04, such as Debian 12 or Fedora 36. The `.deb` and `.rpm` have your package manager install WebKitGTK 4.1; the AppImage carries what it needs. |

**Built-in dictation** turns speech into text on your own computer. On Intel or AMD it needs a
processor with AVX2: most Intel Core processors from 2013 on, and AMD's from 2015. On an older one mktext says so and offers a
provider instead; everything else works without it. Apple silicon runs it.

mktext is made and used daily on Linux. The macOS and Windows builds come from the same release
but are early: tell us what you find.

## The first launch

mktext asks for a folder for your notes, or makes `Documents/mktext`, then shows you around the
window and asks whether you want to just write or work with an agent.

**The installers are not code-signed yet**, so your system warns you the first time:

- **Windows**: SmartScreen says *Windows protected your PC*. Choose *More info*, then *Run anyway*.
- **macOS**: Gatekeeper may say the app is damaged or from an unidentified developer. Drag it to
  Applications, then run `xattr -dr com.apple.quarantine /Applications/mktext.app` in Terminal.
- **Linux**: no warning. Check the download against `SHA256SUMS` as above.

## Updates

The first run asks *Tell me when a new version is out?* It rests on *Yes*; choose *No* to keep it
off. With it on, once a day while mktext is open, it asks this repository which version is
newest. The AppImage, the setup `.exe` and the Mac app download the new version and **install it
only if its signature checks**. **mktext never restarts by itself**: the top bar says *Restart to update*, and
you press it when you are ready. A `.deb` or `.rpm` is downloaded and checked, then you are given
the command to install it; the AUR package updates with your AUR helper; the `.msi` points you to
this page. You can turn checking off in About (press the name *mktext* in the top bar). More in
[Updates](https://fieldvane.github.io/mktext-app/docs.html#updates).

## Privacy

No account, no server of ours, no telemetry: **mktext counts nothing** about you or how you use
it. Your notes stay files on your computer. What it asks the network for by itself is the
update check, once a day while checking is on, carrying nothing but mktext's version; and, when a
new version is out, that version itself: the AppImage, the setup `.exe`, the Mac app, the `.deb`
and the `.rpm` download it from GitHub's release host on their own, to check its signature before
offering it. GitHub counts how many times each release file is downloaded, as it does for any
download.

## Learn more

- [Documentation](https://fieldvane.github.io/mktext-app/docs.html): every feature, starting with
  [Install](https://fieldvane.github.io/mktext-app/docs.html#install).
- [Guides](https://fieldvane.github.io/mktext-app/guides.html): tasks walked through, step by step.
- [What's new](https://fieldvane.github.io/mktext-app/whats-new.html): each release, in plain words.

## Getting help

- **Something does not work**: [report a bug](https://github.com/fieldvane/mktext-app/issues/new?template=bug.yml).
  Say the version: it is beside the name *mktext* at the top left of the window.
- **An idea**: [ask for a feature](https://github.com/fieldvane/mktext-app/issues/new?template=feature.yml).
- **Something bothers you**: [tell us](https://github.com/fieldvane/mktext-app/issues/new?template=feedback.yml).
  Complaints and rough edges are welcome.
- **A security problem**: never in a public issue. See [SECURITY.md](SECURITY.md).

Look through the [open issues](https://github.com/fieldvane/mktext-app/issues) first: yours may be
there already. An issue waiting for an answer from you is closed after three weeks without one,
and can be reopened any time.

## Pull requests

This repository holds mktext's releases, not its source, which is private for now. So it takes no
code contributions: a pull request is closed with a note. Ideas and reports are welcome as issues.

## Licence

mktext is free to use. It is not open source. See [LICENSE](LICENSE).
