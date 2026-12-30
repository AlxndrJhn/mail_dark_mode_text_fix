<!--
  - SPDX-FileCopyrightText: 2026 Alex
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->
# Mail Dark Mode Text Fix

An unofficial add-on for the [Nextcloud Mail](https://github.com/nextcloud/mail) app. Mail shows HTML emails on a white background, even in dark mode. Some emails switch to white text in dark mode and become unreadable. With this app you always see their light version.

| Without this app | With this app |
| --- | --- |
| <img src="docs/before.png" alt="Email in dark mode that looks empty, as its text is white on white" width="420"> | <img src="docs/after.png" alt="The same email with dark text on white" width="420"> |

You no longer need this app once Mail has fixed [nextcloud/mail#14372](https://github.com/nextcloud/mail/issues/14372) (proposed fix: [nextcloud/mail#14404](https://github.com/nextcloud/mail/pull/14404)).

## Install

You need Nextcloud 32 to 35 with the Mail app.

1. Download `mail_dark_mode_text_fix.tar.gz` from the [releases](https://github.com/AlxndrJhn/mail_dark_mode_text_fix/releases).
2. Unpack it into the `custom_apps` (or `apps`) folder of your Nextcloud.
3. Click your profile picture in the top right corner and open **Apps**.

   <img src="docs/apps-menu.png" alt="Profile menu of Nextcloud with the entry Apps highlighted" width="307">

4. Choose **Disabled apps** in the sidebar and click **Enable** next to **Mail Dark Mode Text Fix**.

   <img src="docs/enable.png" alt="Apps page with Disabled apps and the button Enable of Mail Dark Mode Text Fix highlighted" width="700">

Instead of steps 3 and 4 you can run `occ app:enable mail_dark_mode_text_fix`.

Mail's files are not modified, so its updates work as usual.

## Uninstall

1. Open **Apps** as above, choose **Active apps** and click **Disable** next to **Mail Dark Mode Text Fix**.
2. Choose **Disabled apps**, open the **…** menu next to **Mail Dark Mode Text Fix** and click **Remove**.

   <img src="docs/remove.png" alt="Menu of Mail Dark Mode Text Fix on the Apps page with the entry Remove highlighted" width="700">

Instead you can run `occ app:remove mail_dark_mode_text_fix`. Mail then behaves as before. Reload it if it is open.

## How it works

The app loads [one CSS rule](css/main.css) on the Mail page. It gives the frame that shows an email the light color scheme. The browser then applies the light rules of the email.

## Development

```
npm test          # unit tests, no dependencies needed
npm run package   # creates build/mail_dark_mode_text_fix.tar.gz
```

After each new version of Mail, open an email with dark mode styles while your device uses dark mode.
