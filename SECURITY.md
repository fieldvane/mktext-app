# Security

## Reporting a vulnerability

**Please report it privately, never in a public issue.** On this repository, open the
**Security** tab and press **Report a vulnerability**
([here](https://github.com/fieldvane/mktext-app/security/advisories/new)). Only you and the people
who build mktext can read it.

Say what you can of:

- the version of mktext (beside the name *mktext* at the top left of the window), how it was
  installed, and the system;
- what an attacker could do, and what they would need first;
- the steps to show it, or a proof of concept.

## What is in scope

- **The app**: the desktop application and the `mktext-cli` command installed with it, including
  how they read and write your files, what they show from a note, and anything they start or ask
  the network for.
- **Updates and their signatures**: the daily check, `latest.json`, the download, and the signature
  check that decides whether an update is installed.
- **The installers**: the files on the [releases](https://github.com/fieldvane/mktext-app/releases),
  their `SHA256SUMS`, the install script, and the AUR package `mktext-bin`.

Out of scope: problems in the coding agents mktext runs for you (Claude Code, Codex, Cursor) or in
your own tools such as `git`, which belong to their makers; and the website, unless it serves
something harmful.

The installers are not code-signed yet. That warnings appear on Windows and macOS is known, and
not a vulnerability.

## What to expect

- An answer that we have read it **within three working days**.
- Within two weeks, what we found: whether we could reproduce it and how serious we think it is.
- A fix in a release as soon as it is ready, a severe problem first. We tell you before the release,
  and credit you in the advisory if you would like to be.

Please give us the time to ship a fix before saying anything in public.
