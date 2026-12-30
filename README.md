<!--
  - SPDX-FileCopyrightText: 2026 Alex
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->
# Mail Dark Mode Text Fix

An unofficial add-on for the [Nextcloud Mail](https://github.com/nextcloud/mail) app. Mail shows HTML emails on a white background, even in dark mode. Some emails switch to white text in dark mode and become unreadable. With this app you always see their light version.

You no longer need this app once Mail has fixed [nextcloud/mail#14372](https://github.com/nextcloud/mail/issues/14372) (proposed fix: [nextcloud/mail#14404](https://github.com/nextcloud/mail/pull/14404)).

## Install

You need Nextcloud 32 to 35 with the Mail app.

1. Download `mail_dark_mode_text_fix.tar.gz` from the [releases](https://github.com/AlxndrJhn/mail_dark_mode_text_fix/releases).
2. Unpack it into the `custom_apps` (or `apps`) folder of your Nextcloud.
3. Enable **Mail Dark Mode Text Fix** in the app settings, or run `occ app:enable mail_dark_mode_text_fix`.

Mail's files are not modified, so its updates work as usual. Disable the app to go back to Mail's own behaviour.

## How it works

The app loads [one CSS rule](css/main.css) on the Mail page. It gives the frame that shows an email the light color scheme. The browser then applies the light rules of the email.

## Development

```
npm test          # unit tests, no dependencies needed
npm run package   # creates build/mail_dark_mode_text_fix.tar.gz
```

After each new version of Mail, open an email with dark mode styles while your device uses dark mode.
