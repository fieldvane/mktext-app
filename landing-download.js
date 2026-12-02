// Which installer to offer: the visitor's system, and the file for it in the newest release.
// Pure (no page, no network), so apps/desktop/src/landing-download.test.ts can hold it to its rules;
// landing.js asks GitHub for the release and draws what this answers.

/// Where the newest release is asked for: `fieldvane/mktext-app`, the public repository the release
/// workflow publishes to (the source is private), prereleases included. `/releases/latest` leaves
/// prereleases out, so it answered "no release" with installers on the page while every release
/// was one. The list is newest first: the first entry is the one wanted, as `scripts/install.sh`
/// reads it.
export const RELEASES_API = "https://api.github.com/repos/fieldvane/mktext-app/releases?per_page=1";

/// The newest release in what `RELEASES_API` answers, or null when there is none or the answer is
/// not a list.
export function newestRelease(list) {
  return Array.isArray(list) && list.length > 0 && list[0] !== null && typeof list[0] === "object" ? list[0] : null;
}

/// The visitor's system, the way download pages ask: the platform first, the user agent after it.
/// A phone or tablet is "phone": mktext is a desktop application and has nothing to offer one.
export function systemOf(platform, userAgent) {
  const said = `${platform ?? ""} ${userAgent ?? ""}`;
  if (/android|iphone|ipad|ipod|mobile/i.test(said)) return "phone";
  if (/mac/i.test(said)) return "mac";
  if (/win/i.test(said)) return "windows";
  return "linux";
}

/// Each system's files, in the order they are preferred. `ends` is how the file's name ends,
/// `format` how the page says it. A file marked `secondary` is listed beside the button and never
/// offered by it: Windows' portable `.exe` is for trying a build, not for installing one. Windows'
/// setup `.exe` comes first: mktext updates it itself, and never the `.msi`, which is said so.
export const SYSTEMS = {
  linux: {
    name: "Linux",
    formats: [
      { ends: ".AppImage", format: ".AppImage" },
      { ends: ".deb", format: ".deb" },
      { ends: ".rpm", format: ".rpm" },
    ],
  },
  mac: { name: "macOS", formats: [{ ends: ".dmg", format: ".dmg" }] },
  windows: {
    name: "Windows",
    formats: [
      { ends: "-setup.exe", format: "setup .exe" },
      { ends: ".msi", format: ".msi (does not update itself)" },
      { ends: "-portable.exe", format: "portable .exe", secondary: true },
    ],
  },
};

/// The files of a release `assets` list (`{ name, browser_download_url }`) that run on `system`,
/// in the order the system's formats are preferred.
export function installersFor(system, assets) {
  const formats = SYSTEMS[system]?.formats ?? [];
  const found = [];
  for (const { ends, format, secondary } of formats) {
    for (const asset of assets ?? []) {
      if (asset.name.toLowerCase().endsWith(ends.toLowerCase())) {
        found.push({ name: asset.name, format, url: asset.browser_download_url, secondary: secondary === true });
      }
    }
  }
  return found;
}

/// What the main download button says on `system`: the system's name, or, on a phone, that mktext is
/// for a computer. An unknown system is said as Linux, the system the page names without a script.
export function downloadSaid(system) {
  if (system === "phone") return "Get mktext for your computer";
  return `Download free for ${(SYSTEMS[system] ?? SYSTEMS.linux).name}`;
}

/// What the button beside it says: the other systems, with the early ones said so (the macOS and
/// Windows builds are early and not code-signed). A phone is offered every release.
const OTHER_SYSTEMS = {
  linux: "macOS · Windows (early)",
  mac: "Linux · Windows (early)",
  windows: "Linux · macOS (early)",
  phone: "All releases",
};

export function otherSystemsSaid(system) {
  return OTHER_SYSTEMS[system] ?? OTHER_SYSTEMS.linux;
}

/// What the page offers: `main`, the file the button downloads (never a secondary one; null when
/// the release has nothing to install on the system), and `others`, the rest, said after "also".
export function offerFor(system, assets) {
  const found = installersFor(system, assets);
  const main = found.find((one) => !one.secondary) ?? null;
  return { main, others: found.filter((one) => one !== main) };
}
