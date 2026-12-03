# Explore musical connections

> "I love the sound of this artist. I wonder which related artists I already have in my music collection."

Sound is one way of finding connections between songs. ListenBrainz and Last.fm provide another: relationships between artists and individual recordings. Optional guidance lets Better Call Bliss and Bliss Mixer Lab use that knowledge alongside acoustic similarity.

<figure class="guide-figure" markdown="1">
![A reference song has several musically suitable local candidates; an additional artist or recording relationship can favor one, while a related but ineligible track remains outside the selection.](assets/images/musical-connections.svg)
<figcaption>Illustrative relationships only. Additional knowledge never makes an ineligible track eligible.</figcaption>
</figure>

## Add musical relationships to your mixes

**What you need:** Bliss Mixer with completed analysis, either Bliss Mixer Lab for automatic DSTM or Better Call Bliss for playlist and queue workflows, and at least one of the following optional guidance providers.

### Choose your provider

| Provider | Requirements and benefits |
| --- | --- |
| [Bliss Guidance: ListenBrainz](https://github.com/chrober/lms-guidance-listenbrainz) | **Free similarity lookups**, no account, subscription or API key. MusicBrainz artist and recording IDs (MBIDs) are required for the corresponding lookups and candidate matching. |
| [Bliss Guidance: Last.fm](https://github.com/chrober/lms-guidance-lastfm) | Online similarity lookups require a **Last.fm Pro subscription for the API key owner**, including when using LastMix. Previously stored artist relationships may still be usable without online lookups. |

Since December 1, 2026, Last.fm online similarity access requires Pro. ListenBrainz is a free alternative, not a copy of the same relationship data. The providers may produce different results and can coexist in compatible hosts. Missing IDs or unavailable relationships contribute neutral guidance rather than excluding a track.

### Try ListenBrainz

1. Install **Bliss Guidance: ListenBrainz** through the [plugin feed](getting-started.md#install-the-collection), using a current compatible host release.
2. Open <span class="settings-path"><span class="settings-segment">ListenBrainz Guidance</span></span> and review the artist and recording guidance defaults. Make sure your local music has the relevant MusicBrainz IDs in its library metadata.
3. In <span class="settings-path"><span class="settings-segment">Bliss Mixer Lab</span></span> or <span class="settings-path"><span class="settings-segment">Better Call Bliss</span></span>, explicitly enable ListenBrainz and review any supported overrides.
4. Start a Bliss (Lab) DSTM session, or preview a Better Call Bliss playlist optimization with additions.
5. Compare the results with the provider disabled.

ListenBrainz can guide artist selection using a target share or a per-candidate boost, and can influence recording selection. No account setup is needed for these lookups. See the [provider documentation](https://github.com/chrober/lms-guidance-listenbrainz) for configuration and limitations.

### Use Last.fm instead or alongside ListenBrainz

If you have a Pro-backed API key, install **Bliss Guidance: Last.fm**, open <span class="settings-path"><span class="settings-segment">Last.fm Guidance</span></span> and select a source:

| Source | When to use it |
| --- | --- |
| **LastMix** | Reuse an installed and enabled [LastMix](https://github.com/michaelherger/LastMix) setup with a Pro-backed key. |
| **API Key** | Query Last.fm directly with a Pro-backed key, or prepare a local store of artist relationships for offline-friendly listening. |

In API Key mode, you can enter your own key or reuse a saved custom LastMix API key without enabling LastMix. Enable Last.fm separately in each compatible host where you want to use it. LastMix can also create mixes independently; these guidance providers do not.

Both guidance providers work with the music you already own, following the [sound-first principle](understanding-bliss.md#sound-first-additional-knowledge-second).

## Related music you haven't heard in a while

<figure class="guide-figure" markdown="1">
![Acoustic eligibility comes first, then optional listening-history and artist or recording relationship guidance can jointly influence which suitable song is preferred.](assets/images/combined-guidance.svg)
<figcaption>Combine preferences within the same eligible local pool. No provider operates as an independent mixer.</figcaption>
</figure>

Enable ListenBrainz or Last.fm Guidance together with [Library Signals](rediscover-your-music.md) in a supported mixing or playlist plugin. For example, start with a favorite Miles Davis recording. Relationship guidance might help identify related artists already in your collection, while Library Signals can give a rarely played John Coltrane recording more weight if it is also a suitable musical match. This is an illustrative listening idea, not a predicted recommendation.

You can also favor related artists whose music you haven't heard in a while using Library Signals' artist last-played preference. Keep the influences moderate at first. These preferences can reinforce each other or point toward different candidates. The host still makes the final selection using its supported rules and acoustic checks.

## Bring some artist knowledge with you

Both providers can maintain separate local artist-similarity libraries. With ListenBrainz, use <span class="settings-path"><span class="settings-segment">ListenBrainz Guidance</span><span class="settings-separator" aria-hidden="true">›</span><span class="settings-segment">Update offline ListenBrainz library</span></span>; with Last.fm's API Key source, use <span class="settings-path"><span class="settings-segment">Last.fm Guidance</span><span class="settings-separator" aria-hidden="true">›</span><span class="settings-segment">Update offline Last.fm library</span></span> while connected with a Pro-backed key. Select **Offline preferred** to reuse available stored artist data. Recording or track similarities use separate short-lived caches, not the durable artist stores.

Offline preferred is not strict offline-only. Initial acquisition and later missing-data lookups may use the internet when available. If relationship data is unavailable, the host can continue with partial or neutral guidance. See [prepare your music for travel](your-music-anywhere.md#optional-lastfm-knowledge-without-continuous-connectivity) for practical steps and limitations.

Read more in the [ListenBrainz](https://github.com/chrober/lms-guidance-listenbrainz) and [Last.fm](https://github.com/chrober/lms-guidance-lastfm) provider documentation.
