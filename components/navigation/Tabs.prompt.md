Underline section switcher for episode pages (Overview / Show notes / Transcript).

```jsx
<Tabs items={[{id:'notes',label:'Show notes'},{id:'tx',label:'Transcript',badge:'42m'}]} defaultValue="notes" onChange={...} />
```

`items`: `[{id,label,badge?}]`. Controlled with `value`+`onChange`, or uncontrolled with `defaultValue`.
