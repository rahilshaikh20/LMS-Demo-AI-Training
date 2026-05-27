# Red Noir UI Examples

## Page section wrapper

```jsx
<section className="relative px-4 pb-20 pt-28 sm:px-6">
  <Container className="max-w-[1400px]">
    <PageHeader label="Module" title="Page Title" description="Muted zinc description." />
    <Card>{/* content */}</Card>
  </Container>
</section>
```

## Hero badge + gradient headline

```jsx
<div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md">
  <span className="relative flex h-2 w-2">
    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
  </span>
  <span className="font-display text-xs text-red-100/90">Status badge copy</span>
</div>
<h1 className="heading-hero">AI Skills 4 You</h1>
```

## Inline link accent

```jsx
<Link to="/sign-in" className="font-bold text-accent no-underline hover:text-red-400">
  Sign In
</Link>
```

## Dark table

```jsx
<Table responsive className="table-dark-noir mb-0 font-body text-sm text-white">
  <thead>
    <tr>
      <th>Name</th>
      <th>Email</th>
    </tr>
  </thead>
  <tbody>{/* rows */}</tbody>
</Table>
```

## KPI card (dashboard)

```jsx
<Card className="!bg-zinc-900/40 text-center">
  <p className="label-upper text-zinc-500">Managed Users</p>
  <p className="font-display text-4xl font-semibold text-white">{count}</p>
</Card>
```

## Section divider with red accent

```jsx
<SectionDivider title="Popular Courses" subtitle="Featured tracks via API" />
// Renders last word in title as text-accent when multi-word
```
