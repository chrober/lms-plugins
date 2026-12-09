# Understanding Bliss

Think about two songs that sound as though they belong together. They might share a pace, atmosphere, instrumentation or other musical characteristics — even when they're by different artists.

[Bliss Mixer](https://github.com/CDrummond/lms-blissmixer), by Craig Drummond, analyzes your local music and uses that analysis to find acoustically similar tracks. It already creates mixes from your library. The extensions in this collection use that foundation to explore more ways of choosing and arranging music.

## One foundation, different ways to listen

<figure class="guide-figure" markdown="1">
![Bliss Mixer supplies acoustic analysis to Better Call Bliss and Bliss Mixer Lab; optional Library Signals, ListenBrainz and Last.fm guidance contribute to either host](assets/images/bliss-ecosystem.svg)
<figcaption>The two main plugins work independently. Guidance plugins add information to a compatible playlist or mixing plugin, not another playback engine.</figcaption>
</figure>

| Plugin | What it does for you |
| --- | --- |
| [Bliss Mixer](https://github.com/CDrummond/lms-blissmixer) | Creates sound-based mixes and provides the analysis required by the two extensions. |
| [Better Call Bliss](https://github.com/chrober/lms-better-call-bliss) | Improves saved playlists and queues, inserts or adds suitable tracks, and creates musical routes. |
| [Bliss Mixer Lab](https://github.com/chrober/lms-blissmixer-lab) | Offers experimental mixing, personal preference learning and the separate Bliss (Lab) Don't Stop the Music option. |
| [Library Signals](https://github.com/chrober/lms-guidance-library-signals) | Gives a compatible playlist or mixing plugin additional knowledge from track, album and artist listening history, plus when tracks were added to your library. |
| [ListenBrainz Guidance](https://github.com/chrober/lms-guidance-listenbrainz) | Adds similar-artist and similar-track knowledge using MusicBrainz IDs; no account or API key required. |
| [Last.fm Guidance](https://github.com/chrober/lms-guidance-lastfm) | Adds similar-artist and similar-track knowledge; online similarity lookups require a Pro-backed API key. |

Don't Stop the Music (DSTM) is Lyrion's way of choosing more tracks when your current queue needs continuing. The Lab adds its own provider without replacing the original Bliss provider. You can try it and return to your usual choice.

## Sound first, additional knowledge second

Imagine that Bliss finds several songs which would fit your current music. Perhaps one is a forgotten favorite, one is a new arrival and one is an artist you play frequently. Within the library scope and hard constraints set by the host, Bliss finds and scores suitable candidate tracks. Optional guidance contributes additional signals, which the host can use to prioritize those candidates differently. When continuing a queue, the host selects and appends a suitable next track.

<figure class="guide-figure" markdown="1">
![A play queue contains tracks A to D. Bliss proposes candidate tracks E, F, G and H; optional guidance can move G from third to first in the illustrative ranking, and the host appends G to the queue.](assets/images/queue-guided-ranking.svg)
<figcaption>In this simplified example, guidance helps Track G move from third to first before the host appends it. This is illustrative, not a measured ranking or a guaranteed outcome. The host enforces library scope and hard constraints throughout.</figcaption>
</figure>

The guidance plugins contribute preferences, not guaranteed selections. They do not play songs on their own, add music from outside your collection or override repeat rules. Install and explicitly enable them in Better Call Bliss or Bliss Mixer Lab. For the Lab, additional guidance applies to its supported DSTM workflow; do not assume every Lab menu action uses it.

<figure class="guide-figure" markdown="1">
![One local music collection supports playlists and continuous listening through Bliss](assets/images/listening-worlds.svg)
<figcaption>Choose the way you want to listen; you can use either extension independently.</figcaption>
</figure>

## Do I need the whole collection?

No. Choose Better Call Bliss for playlist and queue work, or Bliss Mixer Lab for automatic and experimental mixing. Add any of the optional guidance providers if you want its information to influence music selection. The two main plugins can work without one another or a learned preference matrix.

The acoustic analysis stays on your server. Library Signals uses local listening data. ListenBrainz and Last.fm provide optional external relationships and can retain artist information locally (Last.fm in API Key mode). ListenBrainz requires MusicBrainz IDs but no subscription; Last.fm online similarity lookups require Pro. Offline preferred is not a strict offline-only guarantee.

[Build your Lyrion setup →](getting-started.md) · [Try a playlist →](make-your-playlists-flow.md) · [Keep the music playing →](keep-the-music-playing.md) · [Explore musical connections →](explore-musical-connections.md)
