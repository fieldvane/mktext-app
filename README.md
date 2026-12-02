<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/banner-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="images/banner-light.png">
    <img src="images/banner-light.png" alt="mktext. Your agents do the work. You keep it. A free notepad for your own computer that runs Claude Code, Codex, Cursor's agent, your API key or a local model, hands work between them, and writes every decision down as Markdown in your folder. Free, no account, no telemetry." width="100%">
  </picture>
</p>

<p align="center">
  <a href="https://github.com/fieldvane/mktext-app/releases/latest"><img src="https://img.shields.io/badge/Download-Windows-e07a62?style=for-the-badge" alt="Download for Windows"></a>
  <a href="https://github.com/fieldvane/mktext-app/releases/latest"><img src="https://img.shields.io/badge/Download-macOS-e07a62?style=for-the-badge" alt="Download for macOS"></a>
  <a href="https://github.com/fieldvane/mktext-app/releases/latest"><img src="https://img.shields.io/badge/Download-Linux-e07a62?style=for-the-badge" alt="Download for Linux"></a>
  <a href="https://fieldvane.github.io/mktext-app/docs.html"><img src="https://img.shields.io/badge/Read_the_docs-4a4a45?style=for-the-badge" alt="Read the docs"></a>
</p>

<p align="center">
  <a href="https://fieldvane.github.io/mktext-app/">Website</a> ·
  <a href="https://fieldvane.github.io/mktext-app/docs.html">Docs</a> ·
  <a href="https://fieldvane.github.io/mktext-app/guides.html">Guides</a> ·
  <a href="https://fieldvane.github.io/mktext-app/whats-new.html">What's new</a> ·
  <a href="https://github.com/fieldvane/mktext-app/issues/new?template=bug.yml">Report a bug</a>
</p>

<img src="images/hero-night.png" alt="The mktext window: a folder of notes in the rail, a release plan in split view with its diagram drawn, and an agent's conversation beside it" width="100%">

## Why it's worth a try

<table>
  <tr>
    <td width="50%" valign="top">
      <b>Every agent, one window</b><br>
      <code>claude</code>, <code>codex</code> and <code>cursor-agent</code> as you already have them, mktext's own agent with your key, or a model on your computer. Ask one, or all three at once.
    </td>
    <td width="50%" valign="top">
      <b>Hand work between vendors</b><br>
      A <a href="https://fieldvane.github.io/mktext-app/docs.html#patterns">pattern</a> is a note: Codex builds until <code>npm test</code> passes, Claude reviews, you approve.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <b>Your tests decide, not a model</b><br>
      Gates and triggers run your commands; a model is asked only when a check really fails.
    </td>
    <td valign="top">
      <b>Context that doesn't balloon</b><br>
      The brief goes once, handoffs carry decisions, compaction keeps them, and a meter says when to start fresh.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <b>A record you own</b><br>
      Every turn is Markdown in your folder, and agents read it back through <code>mktext mcp</code>.
    </td>
    <td valign="top">
      <b>Limits you set</b><br>
      Spend, time and tries on every pattern, team and routine, with costs as your tool reports them.
    </td>
  </tr>
</table>

## Where the tokens go, and don't

<table>
  <tr>
    <td width="33%" align="center" valign="top">
      <h3>0</h3>
      tokens for a command you run with <code>!</code>, a gate, or dictation
    </td>
    <td width="33%" align="center" valign="top">
      <h3>once</h3>
      per conversation for the brief, not every turn (it used to be about 2,000 tokens a turn)
    </td>
    <td width="33%" align="center" valign="top">
      <h3>4,000</h3>
      words at most carried into a pattern step: decisions, not transcripts
    </td>
  </tr>
</table>

Costs are shown only as your tool reports them, never estimated.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="images/activity.png" alt="A note an agent wrote, waiting on the reader with Put back, Ask for changes and Approve, and the Activity pane with what is waiting and what it cost" width="100%"><br>
      An agent's note waits for your verdict; Activity says what runs, what waits and what it cost.
    </td>
    <td width="50%" valign="top">
      <img src="images/live-wide.png" alt="The Live pane, wide: a payments dashboard running from the folder's product directory, with routes, Point at it, Snapshot and the output drawer" width="100%"><br>
      Live: what you are building, running from your folder, beside your notes.
    </td>
  </tr>
</table>

## Get it

Every file is on the [latest release](https://github.com/fieldvane/mktext-app/releases/latest).
Each name carries the version, written `…` below.

| System | File | What it is |
| --- | --- | --- |
| **Windows** | [`mktext_…_x64-setup.exe`](https://github.com/fieldvane/mktext-app/releases/latest) | **Start here.** Installs for you alone, with no administrator needed, and updates itself. |
| | [`mktext_…_x64_en-US.msi`](https://github.com/fieldvane/mktext-app/releases/latest) | For machines managed with MSI packages. **It does not update itself**: download the new one from here. |
| | [`mktext-windows-x64-portable.exe`](https://github.com/fieldvane/mktext-app/releases/latest) | Runs without installing, for trying a build. |
| **macOS** 10.15 or later | [`mktext_…_universal.dmg`](https://github.com/fieldvane/mktext-app/releases/latest) | One app for Apple silicon and Intel. Drag it to Applications. It updates itself. |
| **Linux** | [`mktext_…_amd64.AppImage`](https://github.com/fieldvane/mktext-app/releases/latest) | Any distribution. Make it executable and run it. It updates itself. |
| | [`mktext_…_amd64.deb`](https://github.com/fieldvane/mktext-app/releases/latest) | Debian, Ubuntu and their family: `sudo apt install ./mktext_…_amd64.deb` |
| | [`mktext-…-1.x86_64.rpm`](https://github.com/fieldvane/mktext-app/releases/latest) | Fedora, openSUSE and their family: `sudo dnf install ./mktext-…-1.x86_64.rpm` |

On Linux, the install script can choose the `.deb`, `.rpm` or AppImage for your system, check it,
and install it. Run it again to update:

```bash
curl -fsSL https://raw.githubusercontent.com/fieldvane/mktext-app/main/install.sh | sh
```

On Arch Linux, the AUR package `mktext-bin`: `paru -S mktext-bin`, or `yay -S mktext-bin`.

<details>
<summary><b>Checking a download</b></summary>

Each release carries `SHA256SUMS`, the fingerprint of every file in it. The install script checks
it for you. By hand, in the folder holding the download and `SHA256SUMS`:

| System | Command |
| --- | --- |
| Linux | `sha256sum --check --ignore-missing SHA256SUMS` |
| macOS | `shasum -a 256 mktext_…_universal.dmg`, then find the same line in `SHA256SUMS` |
| Windows | `(Get-FileHash .\mktext_…_x64-setup.exe).Hash.ToLower()` in PowerShell, then find the same value in `SHA256SUMS` |

</details>

<details>
<summary><b>What it needs</b></summary>

| System | Needs |
| --- | --- |
| Windows | Windows 10 or 11, 64-bit. Microsoft Edge WebView2, which Windows 11 and an up-to-date Windows 10 already have; the setup installs it when it is missing. |
| macOS | macOS 10.15 Catalina or later, on Apple silicon or Intel. |
| Linux | x86-64, and a distribution at least as new as Ubuntu 22.04, such as Debian 12 or Fedora 36. The `.deb` and `.rpm` have your package manager install WebKitGTK 4.1; the AppImage carries what it needs. |

**Built-in dictation** turns speech into text on your own computer. On Intel or AMD it needs a
processor with AVX2: most Intel Core processors from 2013 on, and AMD's from 2015. On an older one
mktext says so and offers a provider instead; everything else works without it. Apple silicon runs
it.

mktext is made and used daily on Linux. The macOS and Windows builds come from the same release
but are early: tell us what you find.

</details>

<details>
<summary><b>The first launch</b></summary>

mktext asks for a folder for your notes, or makes `Documents/mktext`, then shows you around the
window and asks whether you want to just write or work with an agent.

**The installers are not code-signed yet**, so your system warns you the first time:

- **Windows**: SmartScreen says *Windows protected your PC*. Choose *More info*, then *Run anyway*.
- **macOS**: Gatekeeper may say the app is damaged or from an unidentified developer. Drag it to
  Applications, then run `xattr -dr com.apple.quarantine /Applications/mktext.app` in Terminal.
- **Linux**: no warning. Check the download against `SHA256SUMS` as above.

</details>

<details>
<summary><b>Updates</b></summary>

The first run asks *Tell me when a new version is out?* It rests on *Yes*; choose *No* to keep it
off. With it on, once a day while mktext is open, it asks this repository which version is
newest. The AppImage, the setup `.exe` and the Mac app download the new version and **install it
only if its signature checks**. **mktext never restarts by itself**: the top bar says *Restart to
update*, and you press it when you are ready. A `.deb` or `.rpm` is downloaded and checked, then
you are given the command to install it; the AUR package updates with your AUR helper; the `.msi`
never updates itself and points you to this page. You can turn checking off in About (press the
name *mktext* in the top bar). More in
[Updates](https://fieldvane.github.io/mktext-app/docs.html#updates).

</details>

<details>
<summary><b>Privacy</b></summary>

No account, no server of ours, no telemetry: **mktext counts nothing** about you or how you use
it. Your notes stay files on your computer. What it asks the network for by itself is the
update check, once a day while checking is on, carrying nothing but mktext's version; and, when a
new version is out, that version itself: the AppImage, the setup `.exe`, the Mac app, the `.deb`
and the `.rpm` download it from GitHub's release host on their own, to check its signature before
offering it. GitHub counts how many times each release file is downloaded, as it does for any
download.

</details>

---

[Report a bug](https://github.com/fieldvane/mktext-app/issues/new?template=bug.yml) ·
[Ask for a feature](https://github.com/fieldvane/mktext-app/issues/new?template=feature.yml) ·
[Tell us what bothers you](https://github.com/fieldvane/mktext-app/issues/new?template=feedback.yml) ·
[Security](SECURITY.md), reported privately and never in a public issue

In a bug, say the version: it is beside the name *mktext* at the top left of the window. Look
through the [open issues](https://github.com/fieldvane/mktext-app/issues) first: yours may be there
already. An issue waiting for an answer from you is closed after three weeks without one, and can
be reopened any time.

This repository holds mktext's releases, not its source, which is private for now. So it takes no
code contributions: a pull request is closed with a note. Ideas and reports are welcome as issues.

Free under the [mktext licence](LICENSE); not open source, for now.
