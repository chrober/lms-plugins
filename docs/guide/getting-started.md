# Build your Lyrion setup

You don't need a complicated system or every available plugin. Start with a working Lyrion server, a local music collection and Bliss Mixer. Add the extensions that match your listening habits.

## Choose your plugins

| I want to… | Add to Bliss Mixer |
| --- | --- |
| Improve the flow of playlists and queues | Better Call Bliss |
| Enjoy continuous mixes | Bliss Mixer Lab |
| Teach Bliss my musical preferences | Bliss Mixer Lab; optionally Better Call Bliss for supported playlist workflows |
| Rediscover overlooked tracks | Library Signals + **Bliss Mixer Lab** (automatic mixes) or **Better Call Bliss** (playlists and queues) |
| Consider musical relationships without a subscription | ListenBrainz Guidance + **Bliss Mixer Lab** or **Better Call Bliss** (MusicBrainz IDs required) |
| Use Last.fm musical relationships | Last.fm Guidance + **Bliss Mixer Lab** or **Better Call Bliss** (Pro-backed API key for online lookups) |
| Switch a player to a seasonal or mood-specific library | Bliss Mixer Lab + Material Skin; Virtual Library Creator recommended — [see the seasonal listening guide](music-for-every-season.md) |

For the guidance options, install the guidance plugin **and at least one of the two named mixing or playlist plugins**. You can use both if you want guidance in both workflows. Enable the provider separately in each plugin's settings. See [Understanding Bliss](understanding-bliss.md) for the roles of the plugins.

## Required foundation

- [Bliss Mixer](https://github.com/CDrummond/lms-blissmixer) by Craig Drummond. Install and enable it, then complete its analysis of your local music library. Better Call Bliss and Bliss Mixer Lab use that analysis and the existing Bliss installation.
- A working [Lyrion Music Server](https://lyrion.org/) and compatible local library. The collection was developed and tested with **Lyrion 9.1**; older versions may work but have not been tested. Official plugin-feed packages include platform-specific binaries where needed; consult the individual plugin's requirements.

## Install the collection

1. Install and enable Bliss Mixer and complete its library analysis.
2. Open <span class="settings-path"><span class="settings-segment">Lyrion Settings</span><span class="settings-separator" aria-hidden="true">›</span><span class="settings-segment">Plugins</span></span> and add the following URL as an additional plugin repository:

    ```text
    https://raw.githubusercontent.com/chrober/lms-plugins/main/repo.xml
    ```

3. Apply the change, install the plugins you want and restart Lyrion if requested.
4. Follow the individual setup instructions: [Better Call Bliss](https://github.com/chrober/lms-better-call-bliss#installation), [Bliss Mixer Lab](https://github.com/chrober/lms-blissmixer-lab#installation), [Library Signals](https://github.com/chrober/lms-guidance-library-signals#installation), [ListenBrainz Guidance](https://github.com/chrober/lms-guidance-listenbrainz#installation), or [Last.fm Guidance](https://github.com/chrober/lms-guidance-lastfm#installation).
5. If you install a guidance plugin, configure its defaults and **enable it in Better Call Bliss or Bliss Mixer Lab, wherever you want to use it**. Installing a provider alone does not affect a mix.

!!! tip "Try one change at a time"
    Start with a standard Bliss mix or a playlist preview. Then add one extension or guidance preference and compare. It is easier to understand the effect of an individual setting.

<figure class="guide-figure" markdown="1">
![A local Lyrion server, optionally on piCorePlayer, with native or bridged players, Material Skin controllers and an optional dedicated display](assets/images/setup-map.svg)
<figcaption>Your server selects music; native Lyrion players or compatible devices connected through optional bridges play it. Phones and tablets control the server, and a separate display can show what's playing.</figcaption>
</figure>

## Build on the setup you already have

## Your server

Already running Lyrion on a computer or dedicated music server? You can keep using it. If you want a small, dedicated Raspberry Pi music system, [piCorePlayer](https://www.picoreplayer.org/) is an excellent option.

piCorePlayer can run Lyrion Music Server, act as a Squeezelite music player, or combine both roles on the same Raspberry Pi. You can connect local storage or access your music on a NAS. See the [piCorePlayer server installation guide](https://docs.picoreplayer.org/how-to/install_lms/) to get started. It is an optional server platform, not a requirement for these plugins.

## Your players

You don't need to replace all your audio equipment to enjoy Lyrion. Use an original Squeezebox, a Squeezelite-based player (including piCorePlayer), turn your phone or tablet into a player, or connect compatible network audio devices through a bridge.

### Turn your mobile device into a player

| Project | What you can use |
| --- | --- |
| [Squeezelite for Android](https://github.com/CDrummond/squeezelite) by Craig Drummond | Turn an Android phone or tablet into a Lyrion audio player, including playback through connected Bluetooth audio equipment. Combine it with LMS Material App if you also want a dedicated controller interface. |
| [LyrPlay](https://github.com/mtxmiller/LyrPlay) by Eric Miller | Use your iPhone or iPad as a Lyrion audio player, with an integrated Material Skin controller. LyrPlay also offers an Apple TV player; see its documentation for requirements. |

### Bring your existing network audio devices into Lyrion

These optional server-side bridge plugins by Philippe (philippe44) integrate compatible devices into your Lyrion system.

| Project | What you can use |
| --- | --- |
| [Chromecast Bridge (LMS-Cast)](https://github.com/philippe44/LMS-Cast) | Compatible Chromecast / Google Cast audio playback devices. |
| [AirPlay Bridge (LMS-Raop)](https://github.com/philippe44/LMS-Raop) | Compatible AirPlay speakers, receivers and other audio devices. |
| [UPnP/DLNA Bridge (LMS-uPnP)](https://github.com/philippe44/LMS-uPnP) | Compatible UPnP/DLNA network audio renderers, including some hi-fi streamers and receivers. |

Install the appropriate bridge through Lyrion's third-party plugin manager and follow its setup instructions. Supported devices can then appear as players in Lyrion, so you can select music for them using your usual controllers and use the music-selection features described in this guide.

The bridges are not required for native Lyrion players. Device discovery, supported formats, gapless playback, synchronization and offline behavior can vary with the bridge, receiver and configuration; check the linked projects for details. These are playback integrations, not guidance providers or controller apps.

## Recommended interface

[Material Skin](https://github.com/CDrummond/lms-material), also by Craig Drummond, is a modern way to browse music, manage queues and control players. It is not required for the basic Better Call Bliss editor or Lab mixing, but is required for the three **Bliss me there...** shortcuts and Lab's optional Material/player-library synchronization.

## Optional plugins

| Project | Why it is useful |
| --- | --- |
| [Virtual Library Creator](https://github.com/AF-1/lms-virtuallibrarycreator) by AF-1 | Create and manage themed collections, such as Christmas, Summer or Sunday Jazz, in a browser. Particularly useful for creating Lyrion's existing virtual-library views before using Lab's convenient player-library switching. |
| [Alternative Play Count](https://github.com/AF-1/lms-alternativeplaycount) by AF-1 | Alternative source of play counts and last-played information for Library Signals. Native Lyrion listening history is sufficient without it. |
| [LastMix](https://github.com/michaelherger/LastMix) by Michael Herger | Creates Last.fm-based mixes independently and can supply Last.fm relationships to Last.fm Guidance. The guidance plugin also supports direct API Key access; stored offline artist information requires that source. Both sources require a Pro-backed API key for online similarity lookups. |

## Recommended controllers and optional display

| Project | Role |
| --- | --- |
| [LMS Material App](https://github.com/CDrummond/lms-material-app) by Craig Drummond | Android controller using Material Skin: browse, select and manage your music and control existing players. |
| [LyrPlay](https://github.com/mtxmiller/LyrPlay) by Eric Miller | Apple alternative for iPhone/iPad with an integrated Material Skin control interface. It can also serve as a [music player](#turn-your-mobile-device-into-a-player). |
| [Lyrion Display](https://github.com/chrober/lyrion-display) | Optional fullscreen read-only Now Playing companion for compatible Fire TV, Android TV and tablets. |

These apps require a reachable Lyrion server with Material Skin. You can also use Material Skin directly in a web browser. None of the apps is needed for the core Bliss extensions. Consult the app repositories for device compatibility and installation.

## Listen locally

The extensions have been tested by the author on a Raspberry Pi 4 setup. piCorePlayer is one way to build such a compact Lyrion server. A compact server with locally accessible music and completed Bliss analysis is a useful starting point for travel or privacy-conscious home listening; performance depends on your library and hardware.

Local music selection and Library Signals can work without an internet connection. If you want external musical relationships while travelling, prepare an artist library with ListenBrainz or Last.fm (API Key mode, Pro-backed key for online lookups). Previously stored artist information can help later; recording or track relationships use separate short-lived caches. Offline preferred is not strict offline-only. For a firm no-internet setup, isolate the server at the network level, keep music and required assets local, and retain network connectivity between your server and controllers. Other services, metadata providers or devices may still have online features.

## Try your first scenario

[Make your playlists flow](make-your-playlists-flow.md), [keep the music playing](keep-the-music-playing.md), [rediscover your music](rediscover-your-music.md) or [prepare a portable local setup](your-music-anywhere.md).
