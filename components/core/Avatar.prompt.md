Guest/host portrait — square editorial crop by default, with initials fallback.

```jsx
<Avatar src={guest.photo} name="Dana Reyes" size={56} />
<Avatar name="Marcus Hale" size={40} shape="circle" />
<Avatar src={guest.photo} name="Dana Reyes" duotone size={64} />
```

Shapes: `square` (default), `rounded`, `circle`. Use `duotone` for the brand ink/ochre treatment on guest photos. Keep square for hero/feature portraits; `circle` for inline bylines.
