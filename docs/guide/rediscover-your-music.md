# Rediscover the music you own

> "I've collected music for years, yet I feel like I'm always listening to the same small part of it."

There may be a song that brings back a memory, an album you've hardly played, or a new release you've added but not yet heard. **Library Signals** can help compatible Bliss plugins give these songs more opportunities to appear.

<figure class="guide-figure" markdown="1">
![Three listening-history perspectives: a track not heard for a long time, a rarely played track and a recently added track](assets/images/rediscovery-signals.svg)
<figcaption>Three ways to look at your own collection. The examples are illustrative, not measurements from a real library.</figcaption>
</figure>

## Three different ways to rediscover music

| If you feel like… | Configure Library Signals to prefer… |
| --- | --- |
| Hearing forgotten favorites | Tracks whose last-played date is further in the past |
| Giving hidden gems a chance | Tracks with a lower play count |
| Exploring the albums you've just added | Recently added tracks |

You can also prefer frequently or recently played tracks, or older library additions. Choose a direction that suits your listening goal.

### Rediscover more than individual songs

Perhaps it's not just individual songs you've overlooked, but entire albums or artists. You can give suitable tracks from neglected albums more opportunities to appear, revisit artists you haven't listened to in years, or favor familiar songs by rarely heard artists.

Play-count and last-played preferences can be set independently for tracks, albums and artists. For example, try a negative value for <span class="settings-path"><span class="settings-segment">Library Signals</span><span class="settings-separator" aria-hidden="true">›</span><span class="settings-segment">Album play-count influence</span></span> for less-played albums, or a negative value for <span class="settings-path"><span class="settings-segment">Library Signals</span><span class="settings-separator" aria-hidden="true">›</span><span class="settings-segment">Artist last-played influence</span></span> for artists you haven't heard in a while. Positive values favor the opposite; zero leaves that preference inactive. Date-added preferences remain track-based.

??? info "How album and artist listening history is counted"
    Play counts are sums of individual track plays, not counts of complete album sessions. Last played is the most recent known play of an associated track. Artist grouping follows <span class="settings-path"><span class="settings-segment">Library Signals</span><span class="settings-separator" aria-hidden="true">›</span><span class="settings-segment">Artist identity for listening history</span></span>, with options for shared credited artists or primary artists and, when available, following Lab's artist identity. Exact Bliss-credit artist aggregation is unavailable in Lab's time-limited real-time selection; track and album guidance remain available. Missing history is not treated as a confirmed zero.

## What you need

- Bliss Mixer with completed library analysis.
- [Bliss Mixer Lab](https://github.com/chrober/lms-blissmixer-lab) for Don't Stop the Music mixes, or [Better Call Bliss](https://github.com/chrober/lms-better-call-bliss) for supported playlist and queue workflows.
- [Bliss Guidance: Library Signals](https://github.com/chrober/lms-guidance-library-signals), enabled separately in the playlist or mixing plugin you use. For album and artist preferences, use Library Signals 0.3.9 or later together with Better Call Bliss 0.22.19 or later, or Bliss Mixer Lab 0.11.3 or later.

Library Signals reads native Lyrion listening data by default. If you use [Alternative Play Count](https://github.com/AF-1/lms-alternativeplaycount), you can select its history as an alternative for play counts and last-played dates; library age still comes from Lyrion. No additional online service is needed. Missing data is treated neutrally, not as evidence that a track was never played.

## Try a rediscovery session

1. [Install the plugins](getting-started.md#install-the-collection).
2. Set <span class="settings-path"><span class="settings-segment">Library Signals</span><span class="settings-separator" aria-hidden="true">›</span><span class="settings-segment">Track last-played influence</span></span> to a negative value to favor music you haven't heard in a long time.
3. Open <span class="settings-path"><span class="settings-segment">Bliss Mixer Lab</span></span>, enable Library Signals and review any host-specific overrides.
4. Select **Bliss (Lab)** as the Don't Stop the Music provider and start with a song you feel like hearing.
5. Let the session continue, then compare it with a session without the provider enabled.

Try the other signals in the same way. For a hidden-gems session, favor lower play counts; for an evening of new albums, favor more recent library additions. For a nostalgic mix, favor earlier last-played dates. Start with one preference rather than changing everything at once.

## What changes — and what doesn't?

<figure class="guide-figure" markdown="1">
![Four suitable tracks are ranked before and after optional last-played guidance; Track G was last played 18 months ago and moves from rank three to rank one.](assets/images/bliss-first.svg)
<figcaption>Illustrative last-played preferences within the eligible candidate pool. Library Signals favors suitable choices; it does not force a particular track to appear.</figcaption>
</figure>

Library Signals gives overlooked songs a better chance whenever they fit the music. See [how Bliss and guidance work together](understanding-bliss.md#sound-first-additional-knowledge-second).

## Try it with playlists, too

Enable Library Signals in Better Call Bliss and preview a playlist or queue optimization. For example, extend a familiar playlist with suitable tracks that you rarely play. Where supported, host or job settings can override the provider's defaults.

[Make your playlists flow →](make-your-playlists-flow.md)

## More than just listening

Seeing the album cover, artist name or forgotten song title can make rediscovery even more enjoyable. [Lyrion Display](https://github.com/chrober/lyrion-display) is an optional dedicated fullscreen Now Playing display for compatible Android and Fire TV devices. It uses Material Skin and works independently of the music-selection extensions. Control your player with your usual controller; the display is read-only.

You can also [combine listening history with musical relationships](explore-musical-connections.md#related-music-you-havent-heard-in-a-while) or [prepare your local music for travelling](your-music-anywhere.md).

Read more about [Library Signals](https://github.com/chrober/lms-guidance-library-signals) and [the Bliss-first principle](understanding-bliss.md#sound-first-additional-knowledge-second).
