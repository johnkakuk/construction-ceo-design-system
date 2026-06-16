Primary action control — squared, structural, copper-ochre; use it for the single most important action in a view.

```jsx
<Button variant="primary" rightIcon={<ArrowIcon/>}>Listen now</Button>
<Button variant="secondary">Show notes</Button>
<Button variant="inverse" leftIcon={<PlayIcon/>}>Play episode</Button>
<Button variant="ghost" size="sm">Share</Button>
```

Variants: `primary` (ochre, default), `secondary` (outlined ink), `ghost` (text-only), `inverse` (light, for dark panels), `danger`. Sizes: `sm` / `md` / `lg`. Pass `leftIcon` / `rightIcon` as SVG nodes (Lucide). Avoid more than one `primary` per visual group.
