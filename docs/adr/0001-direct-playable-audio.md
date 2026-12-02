# Prefer Direct-Playable audio over lossless remuxes

Plex on Xbox Series X plus this Samsung UE65U8092 cannot Direct Play TrueHD or DTS-HD. Plex can bitstream them only to a receiver or soundbar that decodes them, and audio goes to the TV speakers, which do not. We score those TRaSH custom formats −10000 and prefer DD+/AAC so *arr grab 4K WEB the Xbox can Direct Play instead of UHD remuxes that hitch on audio remux or subtitle burn-in.

Evidence (Tautulli, December 2026): 108 of 117 Xbox plays were DD+ with SRT and Direct Played. Joy (2015) UHD remux, played with its English DTS-HD MA track and English PGS subtitles, transcoded both video and audio. A 720p DTS file kept its video but had its audio converted to AAC.

What a remux would add here is lossless audio the TV speakers cannot use. The playback is mostly in English, and UHD remuxes carry English audio as TrueHD or DTS-HD, so every English play would convert audio. The Xbox is on Wi-Fi, where 50 to 80 Mbps remuxes are a risk and 15 to 25 Mbps 4K WEB is not.

Dolby Vision: the TV has no Dolby Vision. DV releases with an HDR10 base layer (profile 8, "DV HDR" in the title) Direct Play on Xbox as HDR10, so only DV without HDR fallback is rejected.

The score floor (`min_format_score`) is 0. No legitimate custom format scores below 0, so a −10000 reject would need +10000 of bonuses to pass. At −9999, DV (−10000) plus DD+ Atmos (+600) cleared it. Only the acquire profile exists in Radarr and Sonarr, so a title added from any client cannot land on a stock profile that allows remuxes.

Revisit when audio goes through a receiver or soundbar that decodes TrueHD and DTS-HD, with Xbox bitstream output on, and the Xbox is wired.
