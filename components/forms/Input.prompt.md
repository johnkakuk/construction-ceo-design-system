Single-line text field. Hairline border, ochre focus ring.

```jsx
<Input label="Work email" placeholder="you@firm.com" leadingIcon={<MailIcon/>} />
<Input placeholder="Search episodes" />
<Input label="Seats" error="Required" />
```

Props: `label`, `hint`, `error` (red state), `leadingIcon`, `trailingSlot`, `size` (`sm|md|lg`). Forwards all native input attributes.
