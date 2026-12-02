# Media server feature map

Use the reported action and final state to choose a path. See [AGENTS.md](../../AGENTS.md) for the bootstrap sequence and policy owners. Use the [live verification recipes](../skills/verify-media-server/features/README.md) for applicable read-only checks.

| Operator path | Exercise and final-state check |
| --- | --- |
| Bootstrap, validate, start, or update | Follow the documented Compose commands in a clean checkout. Preserve the command's status and diagnostic. On a disposable host, confirm the expected containers become healthy with `health-check.sh`. |
| Boot and catch-up | On a disposable host, start or reboot with the generated systemd units. Check the media-server unit result, mount ordering, and catch-up selection against a seeded library. Inspect the journal and queue for the reported outcome. |
| Requests, search, downloads, and import | Follow the reported Seerr, Radarr, Sonarr, Jackett, or qBittorrent path using isolated appdata and legal test media. Inspect request status, release selection, download or import state, and hardlink inode and device numbers where relevant. |
| Plex libraries, playback, subtitles, and watched status | Follow the library or playback path from the report. Use Plex on Xbox Series X for client playback claims. Check Direct Play or Quick Sync session state, sidecar SRT selection, or the watched event in Tautulli or SIMKL as applicable. |
| Dashboards | Drive with `ui-drive.sh` using the markers in [ui-markers.md](ui-markers.md). Follow the reported path in Panelarr or Homarr. Confirm the selected integration and the visible widget or action result, then cross-check the corresponding service. |
| Policy sync and scheduled monitoring | Run the documented setup mode, policy sync, or timer on a disposable stack. Compare affected settings before and after, or verify the alert against a test ntfy destination. |
| Backup and restore | Back up disposable appdata with a test restic repository. Restore to a scratch target and verify the restored SQLite snapshots and representative records. |
| Paperless-ngx | Import a disposable document with the reported file type. Check processing status, OCR text, and retrieval in the UI. |
| Host storage and power | For mount, spindown, or idle guard reports, use the documented host action. Capture mount options or the reported power/display state together with playback state when relevant. |
| Optional Jellyfin or Prowlarr profile | Exercise the requested profile on a disposable host. Verify the reported service dependency, request, or playback state using that profile. |
