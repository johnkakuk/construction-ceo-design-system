Topic/category chip — pill, sentence-case, subtle border.

```jsx
<Tag>Preconstruction</Tag>
<Tag active onClick={toggle}>All</Tag>
<Tag onClick={filter}>Risk management</Tag>
<Tag removable onRemove={remove}>Megaprojects</Tag>
```

Pass `onClick` for filter behaviour; `active` fills ochre. `removable` adds a × that calls `onRemove`. For status pills use `Badge` instead.
