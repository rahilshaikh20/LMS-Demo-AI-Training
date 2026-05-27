# Home Page Examples

## Hero CTA block

```jsx
<Reveal delay={300} className="relative z-10 mt-10 flex flex-col gap-4 sm:flex-row">
  <Link to="/courses">
    <Button size="lg">Explore Courses</Button>
  </Link>
  <Link to="/registration">
    <Button size="lg" variant="secondary">Get Started</Button>
  </Link>
</Reveal>
```

## PRD section wrapper (Popular Courses)

```jsx
<SectionDivider title="Popular Courses" subtitle="Featured tracks C1, C2, C3 via Course API" />

<section className="section-block bg-olive px-4 pb-20 pt-8 sm:px-6 sm:pb-28">
  <div className="mx-auto max-w-[1400px]">
    <PopularCourses />
  </div>
</section>
```

## Fetch featured courses (PopularCourses pattern)

```jsx
useEffect(() => {
  courseApi.getFeatured().then(({ data }) => {
    setCourses(data)
    setLoading(false)
  })
}, [])
```

## Product card with blur-reveal (required hover pattern)

```jsx
<article className="product-card group">
  <div className="product-card-image">
    <div className="product-card-image-inner bg-gradient-to-br from-moss to-forest p-6">
      {/* course visual */}
    </div>
  </div>
  <div className="product-card-overlay">
    <span className="quick-add-btn">Quick Add</span>
  </div>
  {/* title, price, stack tags below */}
</article>
```

## External data via Axios

```jsx
const response = await axios.get('https://jsonplaceholder.typicode.com/posts?_limit=3')
setPosts(response.data)
```

Fallback: `externalApi.fetchPosts()` from `src/services/api.js`.
