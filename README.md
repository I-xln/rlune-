![rlune silver wordmark on black glass](docs/assets/banner.png)

# rlune for Windows 11

Build a desktop around your clock, your photos and the music playing right now. Arrange your widgets, choose how much of the wallpaper comes through the Luma Glass effect and save up to six setups.

**[Try rlune in your browser](https://i-xln.github.io/rlune-/)** · **[Windows downloads and release notes](https://github.com/I-xln/rlune-/releases)** · [Privacy](docs/assets/privacy.txt) · [Report a problem](https://github.com/I-xln/rlune-/issues)

> **Windows 11 x64** · Portable app · English, Nederlands, Français
>
> Look under **Releases → Assets** for the Windows download. If the list is empty, the first build is still in testing. The “Source code” archives contain the project page.

![A glass clock, music, photos and the clock editor on an example Windows desktop](docs/assets/Desktop.webp)

## Make it yours

- **Clock** — Pick a typeface and material, then position the clock.
- **Widgets** — Add photos, a calendar, battery, shortcuts, music or another clock. Right-click a widget to edit it. Use free placement or adjust the grid and spacing.
- **Wallpapers** — Try Obsidian Live, choose another built-in design or bring your own image.
- **Favorites** — Save the current wallpaper, clock and widget layout together. You can change the language or accent without changing your saved setups.

![The Favorites gallery with example layouts](docs/assets/Favorites.webp)

*Images use the app renderer with example layouts and media.*

## First launch

1. Open [Releases](https://github.com/I-xln/rlune-/releases) and choose the file ending in **Windows-x64.zip** under Assets.
2. Check the release and its SHA-256 file. Windows may show a warning. Check the publisher and signature status in the release notes and in the file properties. Stop if the source is unfamiliar, a signature is invalid or the hash is different.
3. Extract the entire ZIP into a permanent local folder you can write to. Keep the Licenses folder with the app. Launch **rlune.exe** as a standard user.
4. Choose a language and accent. Setup asks you to **hide desktop icons** before continuing. This changes their visibility in Windows. Your files stay in the Desktop folder.
5. Choose a wallpaper, clock and widgets. Select **Apply desktop**. Use the moon in the system tray to reopen settings.

**Bring desktop icons back** in rlune Settings, or right-click the Windows desktop and choose **View → Show desktop icons**. The Windows menu also works when rlune is closed.

## Updates

If you use 3.7 or earlier, quit the old copy from the tray and extract the complete 3.8 ZIP once. Disable startup first if you are changing folders. Re-enable it from the new location.

Starting with 3.8, open **Settings → Check for updates**. When a newer compatible release is available, **Update now** downloads and checks it, saves your layout and restarts the app. Keep the name **rlune.exe** and a writable local folder. The ZIP and its checksum come from the same GitHub release. The checksum checks file integrity and provides no independent proof of the publisher’s identity.

## Good to know

Built-in live wallpapers run while rlune is open and desktop icons are hidden. Playback controls depend on the media player. Battery readings require a battery. Favorites refer to the original photos and shortcuts, so keep them in place. External live wallpaper behavior depends on your graphics hardware and configuration. Compatibility with every Wallpaper Engine scene has yet to be verified.

## Remove rlune

Restore the desktop icons and choose a different Windows wallpaper if desired. Disable **Start with Windows**. To delete your local settings and favorites, use **Settings → Reset and erase** and confirm before quitting. Skip that step to keep your setups. Quit from the tray and remove the extracted app folder. See the [privacy notes](docs/assets/privacy.txt) for details about files that can remain in use.

## Get support

[Open an issue](https://github.com/I-xln/rlune-/issues/new) with your rlune version, Windows build, monitor count, steps to reproduce the problem and what happened. For a live wallpaper problem, include the app, wallpaper type and graphics hardware. Reports are public. Leave out personal photos, account details, profile files and private paths.

Third-party notices are in the **Licenses** folder of the Windows package.
