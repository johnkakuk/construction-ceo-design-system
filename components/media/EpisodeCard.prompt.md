The core content unit — an episode as a list row (default) or a feature portrait card.

```jsx
<EpisodeCard
  number="S4 · E12"
  title="The margin is in the schedule"
  guestName="Dana Whitfield" guestRole="CEO, Whitfield Industrial"
  durationSeconds={4380} topics={['Scheduling','Margin','Prefab']}
  playing={playingId === ep.id} onPlay={() => play(ep.id)} onClick={open}
/>

<EpisodeCard layout="feature" number="112" title="…" guestName="Marcus Reyes" photo={img} durationSeconds={3120} />
```

`row` for episode lists, `feature` for grids/heroes. Photos render duotone automatically. Composes the core + media primitives — don't rebuild it.
