# Personalize your mixes

> "Bliss finds songs that sound similar, but some of its choices aren't what I would have picked."

Musical similarity is partly subjective. Perhaps you care more about the atmosphere of a recording than its pace. Bliss Mixer Lab lets you provide examples of what sounds similar to you and learn from your choices.

<figure class="guide-figure" markdown="1">
![A reference song A is compared with two possible matches B and C; your choice contributes to a learned similarity matrix.](assets/images/preference-learning.svg)
<figcaption>A simplified illustration of the learning principle, not the actual survey screen or an example of a measured learned model.</figcaption>
</figure>

## Teach Bliss your musical preferences

**What you need:** Bliss Mixer with a completed analysis and Bliss Mixer Lab.

1. In <span class="settings-path"><span class="settings-segment">Bliss Mixer Lab</span><span class="settings-separator" aria-hidden="true">›</span><span class="settings-segment">Open Similarity Survey</span></span>, open the survey.
2. Listen to the available examples and answer the comparisons according to your own sense of musical similarity.
3. Complete survey answers and choose <span class="settings-path"><span class="settings-segment">Bliss Mixer Lab</span><span class="settings-separator" aria-hidden="true">›</span><span class="settings-segment">Run Learning</span></span> to learn your personal musical preferences.
4. Review <span class="settings-path"><span class="settings-segment">Bliss Mixer Lab</span><span class="settings-separator" aria-hidden="true">›</span><span class="settings-segment">Experimental settings</span><span class="settings-separator" aria-hidden="true">›</span><span class="settings-segment">Learned matrix and track selection</span><span class="settings-separator" aria-hidden="true">›</span><span class="settings-segment">Learned matrix influence</span></span> and use a supported Adaptive mixing strategy.
5. Try **Bliss (Lab)** DSTM or the Lab's **Create bliss mix (Lab)** action. Listen and compare with standard Bliss mixing.

The learned model influences how acoustic similarities are evaluated, rather than acting as a list of favorite songs. You can back up and restore your survey training data. If a training run fails, the previous learned matrix remains active.

## How much influence?

Use <span class="settings-path"><span class="settings-segment">Bliss Mixer Lab</span><span class="settings-separator" aria-hidden="true">›</span><span class="settings-segment">Experimental settings</span><span class="settings-separator" aria-hidden="true">›</span><span class="settings-segment">Learned matrix and track selection</span><span class="settings-separator" aria-hidden="true">›</span><span class="settings-segment">Learned matrix influence</span></span> to decide how strongly your personal preferences affect supported Adaptive mixes based on several starting songs.

??? info "How the learning settings work"
    For multiple seeds, 0% uses the normal variance-based calculation, while 100% uses the learned matrix only. A single seed uses the valid learned matrix directly when applicable. Without a valid learned matrix, the normal fallback applies.

Start with a moderate influence and listen to a few sessions before changing it again. The exact setting is a preference, not a quality score.

## Use your preferences in playlists, too

Better Call Bliss can also use the learned matrix from a compatible, enabled Bliss Mixer Lab installation. In a supported Adaptive playlist workflow, review <span class="settings-path"><span class="settings-segment">Better Call Bliss</span><span class="settings-separator" aria-hidden="true">›</span><span class="settings-segment">Learned-matrix blend (%)</span></span> and compare previews.

Better Call Bliss still works without the Lab or a trained matrix.

??? info "How Better Call Bliss works without learned preferences"
    In supported Adaptive workflows, it uses variance for multi-track contexts and the configured Static weights for a single-track context.

## Combine sound and other preferences

Learned similarity answers a different question from [Library Signals](rediscover-your-music.md), which can favor songs you have rarely played or recently added. [ListenBrainz and Last.fm Guidance](explore-musical-connections.md) add musical relationships. You can combine supported options, but start with one change at a time to hear what each contributes.

The Lab is experimental; training does not guarantee that every future mix matches your taste. See the [Lab documentation](https://github.com/chrober/lms-blissmixer-lab) and [Better Call Bliss's options](https://github.com/chrober/lms-better-call-bliss/blob/main/ALGORITHMS.md) for precise compatibility and behavior.
