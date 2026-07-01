# Refactoring Nested Statements

In the JavaScript and TypeScript world, we talk a lot about clean code. When those brackets start drifting to the right side of your screen like a sinking ship, it’s time to refactor. Here are the most effective ways to kill the arrow anti-pattern and keep your logic clean.

---

## Nested Conditional Statements

### 1. The "Guard Clause" Technique

Instead of wrapping your whole logic inside a big "if this is true" block, check for the **invalid** conditions first and exit early. It's like a VIP list at a club; if you're not on the list, you leave immediately.

```typescript
const store = async (req: Request, res: Response) => {
    if (!req.body.title) {
        return res.status(400).json({ error: 'Title is required' });
    }

    if (req.user?.isBanned) {
        return res.status(403).json({ error: 'Forbidden' });
    }

    await Post.create(req.body);
    return res.redirect('/posts');
};

```

### 2. Use Collections or Arrays (Mapping)

If you have nested `if-else` or `switch` statements to determine a value, use a lookup table. It’s much faster and easier to read—very helpful when you're trying to stay efficient with your studies.

```typescript
const statusColors: Record<string, string> = {
    pending: 'yellow',
    active: 'green',
    disabled: 'red',
    archived: 'gray',
};

const color = statusColors[status] ?? 'black';

```

### 3. Extract to Dedicated Methods

If a condition is complex, don't leave it in the main flow. Move it to a private method or helper function with a descriptive name. This makes your code read like a story, which I know you'd appreciate as a writer!

```typescript
class OrderService {
    public processOrder(order: Order): void {
        if (this.isEligibleForDiscount(order)) {
            order.applyDiscount();
        }
        
        order.save();
    }

    private isEligibleForDiscount(order: Order): boolean {
        return order.total > 100 && order.user.isPremium && !order.hasPromotion;
    }
}

```

### 4. Null Coalescing and Ternaries

For simple assignments, don't waste four lines on an `if-else`. Keep it to a single line.

```typescript
const username = req.body.name ?? 'Anonymous';

const discount = isBirthday ? 0.20 : 0.05;

```

## Nested Iterative Statements

Nested loops are the ultimate "productivity killers" in programming. Not only do they make your code look like a mountain range moving to the right, but they often lead to $O(N^2)$ or $O(N^3)$ time complexity, which you know will make your application crawl once you have real data. In modern JavaScript and TypeScript, we have some beautiful ways to "flatten" these structures. Here is how we handle nested iterations like pros.

---

### 1. Higher-Order Functions: The "Power Tool"

Instead of nesting `forEach` inside `forEach`, use standard array methods. Methods like `flatMap()`, `map()`, or `filter()` can often turn three levels of nesting into one readable chain.

```typescript
const userEmails = departments
    .flatMap(department => department.teams)
    .flatMap(team => team.users)
    .map(user => user.email);

```

### 2. Early Continues (The "Guard Clause" for Loops)

Just like guard clauses in `if` statements, you can use `continue` to skip an iteration early. This prevents the "if-inside-a-loop" nesting.

```typescript
for (const user of users) {
    if (!user.isActive) {
        continue;
    }

    if (user.hasRole('admin')) {
        continue;
    }

    user.sendNotification();
}

```

### 3. Database Joins and Relational Fetching

Nested loops often happen because we fetch "Parents," then loop through them to fetch "Children." In modern JavaScript ORMs (like Prisma or TypeORM), use **Eager Loading** via `include` or relations to let the database do the heavy lifting before the data even hits your runtime environment.

```typescript
const posts = await prisma.post.findMany({
    include: { comments: { include: { author: true } } }
});

for (const post of posts) {
    console.log(post.title);
}

```

### 4. Declarative Rendering in JSX/TSX

When working inside React components, deeply nested loops and conditional statements make components unreadable and tank performance. Instead, map over clean sub-components or use computed values.

```tsx
interface PostProps {
    posts: PostType[];
}

export const PostList = ({ posts }: PostProps) => {
    return (
        <div>
            {posts.map(post => (
                <div key={post.id}>
                    <h2>{post.title}</h2>
                    <CommentSection comments={post.comments} />
                </div>
            ))}
        </div>
    );
};

```

### 5. Decomposition to Private Methods or Dedicated Functions

If you absolutely must have a nested loop (for example, processing a 2D grid or matrix), move the inner loop to its own function. It makes the "story" of your code much easier to follow.

```typescript
public processGrid(grid: string[][]): void {
    for (const row of grid) {
        this.processRow(row);
    }
}

private processRow(row: string[]): void {
    for (const cell of row) {
        // Handle cell logic here
    }
}

```
