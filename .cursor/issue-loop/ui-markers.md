# Stack web UI markers

Browser drive details for the Dashboards, Requests and Plex rows of [feature-map.md](feature-map.md). Each section gives the URL, the stable marker that proves the right app is under test, whether a saved session is needed, and the read-only cross-check. Selectors are role + accessible name only.

## Driving conventions

- First run `bash .cursor/skills/verify-media-server/scripts/verify-media-server.sh doctor` and require `DOCTOR_OK` with `started_by_verify=no`. Never start a second compose project.
- Drive with `bash .cursor/issue-loop/ui-drive.sh <plan.json> <out-dir>`. A plan is `{"url", "marker": {"title"}, "session"?, "steps": [...]}`. Steps: `click`, `fill`+`text`, `press`, `waitFor`, `goto`, `wait`, `screenshot`. See the header of `ui-drive.cjs`.
- Every drive writes `final.png`, `recording.webm`, `aria.yml`, `steps.txt`, `console-errors.txt` and `http-errors.txt`. The discriminating state goes in a named `screenshot` step.
- Login-gated UIs need `"session": "<name>"`. A human creates it once with `bash .cursor/issue-loop/ui-drive.sh --login <url> <name>`. If the session file is missing or the drive lands on a login page, the run is `Blocked`.
- Never submit forms that change library, profile, indexer or download state during a repro unless the report is about that action and the change is reverted in reset.
- Reset between attempts: start a fresh drive (new browser context). The UI driver never keeps cookies beyond the saved session.

## Panelarr (`:8000`)

- Marker: title `Panelarr`. No login.
- Paths: sidebar links `Dashboard`, `Movies`, `Shows`, `Calendar`, `Containers`, `Downloads`, `Settings`. Dashboard cards: `Containers`, `Downloads`, `Disk Usage`, `System`, `Media Library`, `Now Streaming`, `Upcoming`, `Server`, `Download Queue`, `Recent Activity`. Button `Health Report`.
- Cross-check: `docker ps` for the container count, Radarr/Sonarr `/api/v3/queue` for the download queue, `df` for disk usage.
- Known noise: `/api/containers/check-updates` returns 429 when hit repeatedly. Not a bug by itself.

## Homarr (`:7575`)

- Marker: title `Homarr`. Login required (`session: homarr`); without it the drive lands on `/auth/login`.
- Cross-check: target service `/ping` or HTTP status of each tile URL.

## Seerr (`:5055`)

- Marker: title ends `- Seerr`. Login required (`session: seerr`); without it the drive lands on `/login` and `/api/v1/auth/me` returns 401 (expected, not a bug).
- Paths: request a movie or series, request status, Plex library sync.
- Cross-check: Radarr/Sonarr lookup for the requested title, Seerr `/api/v1/request`.

## Radarr (`:7878`) and Sonarr (`:8989`)

- Marker: title `Radarr` / `Sonarr`. No login on LAN.
- Paths: `Movies`/`Series`, `Activity` (queue, history, blocklist), `Wanted`, `Settings` (profiles, media management).
- Cross-check: `/api/v3/movie`, `/api/v3/series`, `/api/v3/queue`, `/api/v3/history` with the API key header (never written to proof).
- Known noise: one `ERR_CONNECTION_REFUSED` console line on first load (SignalR before the socket opens).

## qBittorrent (`:8080`)

- Marker: title starts `qBittorrent` and `WebUI`. LAN without login on this host.
- Cross-check: `/api/v2/torrents/info`. Check nCore seed obligations before any delete.

## Bazarr (`:6767`)

- Marker: title ends `- Bazarr`; lands on `/series`. Long-polls, so never wait for network idle.
- Cross-check: sidecar `.srt` next to the media file, Bazarr `/api/episodes`.

## Tautulli (`:8181`)

- Marker: title starts `Tautulli`. Login required (`session: tautulli`).

## Jackett (`:9117`)

- Marker: title `Jackett`; lands on `/UI/Dashboard`.

## Plex Web (`:32400/web`)

- Marker: title `Plex`. Login goes through app.plex.tv (`session: plex`). Without it, 406s from `:32400` and a 400 from `clients.plex.tv` are expected.
- Playback reports for Xbox or the Samsung TV cannot be reproduced exactly in a browser. Translate them to the browser path (Direct Play vs transcode in the dashboard, `/status/sessions`) and label the result translated evidence.

## Paperless-ngx (`:8010`)

- Marker: title starts `Paperless-ngx`. Login required (`session: paperless`).
