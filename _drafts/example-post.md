---
title: Example post
description: One sentence that appears in the post list and in search results.
---

This draft is a template and is never published. To write a post, copy this file to
`_posts/YYYY-MM-DD-your-title.md`, change the title and description, and push to `main`.
It will appear at `/blog/your-title/`.

## A section heading

Regular text with **bold**, a [link](https://iudeen.com) and `inline code`.

- First point
- Second point

> A quotation or a key takeaway.

```python
from fastapi import FastAPI

app = FastAPI()


@app.get("/")
async def root():
    # Comments, strings and keywords are highlighted
    return {"message": "Hello", "count": 42}
```

| Standard | Covers |
|---|---|
| ISA-95 | Enterprise and control system integration |
| ISA-18.2 | Alarm management |
