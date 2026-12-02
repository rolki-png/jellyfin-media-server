# Media server issue loop

Read [configuration.yaml](configuration.yaml), then follow the trusted-issue-loop skill with the [stack feature map](feature-map.md). The current chat is the intake and operations surface. A linked GitHub issue is evidence and can already have an assigned owner or a fix in flight. Inspect both before making changes.

Use the actual entry point from the report. For a browser report, drive the real UI and capture the path and final state. The [verify-media-server harness](../skills/verify-media-server/SKILL.md) identifies the running stack and provides read-only cross-checks. For a command-line or boot report, run the documented command or unit in a disposable environment. Keep the command, exit status, relevant redacted output, and a state check. A successful configuration parse alone cannot prove that a service starts.

Observe the reported failure twice with independent starting state. Repeat the same path twice on the proposed fix or existing PR. Keep the revisions and relevant environment inputs with the evidence. Use the same command, fixture or disposable state, and final-state check on both revisions.

Use independent clean checkouts for baseline and candidate. For operations that write data, start containers, touch systemd, or use Plex credentials, use a disposable host or VM with separate disks, ports, appdata, and credentials. If the reported path cannot be exercised there, record the missing capability and stop at the evidence you have. Leave the live host available for read-only observation. Run harness cleanup after harness drives and remove disposable state created for the run.

Store artifacts outside the checkout. Redact tokens, credentials, private URLs, and library or document names before sharing evidence. End a confirmed fix with a draft PR. Production updates follow the operator's procedure in the [project README](../../README.md).

The loop runs in supervised chat. Enabling unattended intake requires an identified automation account and a successful supervised test of intake, reproduction, and evidence capture.
