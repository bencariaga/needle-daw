# Algorithms, CPU & Systems

## Summary

This guide covers algorithm design, dynamic programming, Timsort complexity, Win32 Task Manager low-level systems engineering, CPU cache line alignment, and reverse engineering GTA V loading bottlenecks.

---

## Use Memoization If Some Code May Be Doing Too Much Work

What if I give you this 5x5 grid and I ask you to figure out how to get from the bottom left to the top right by way of the optimal path? Sounds simple, right? Just take the diagonal. Sure. But let's make it more interesting. What if each square has a different cost? And I want you to take the lowest cost route. All of a sudden, I have dozens of possible paths to check. Make the grid 10 x 10. Now there are tens of thousands of paths to check. And make it 20 by 20 and there are literally billions of options. An algorithm that checks every single one is going to be way too slow for any practical use case. Enter dynamic programming. It's an approach to writing algorithms that avoids wasting work. And to use it on a problem, that problem needs to have two things. One, overlapping subproblems. And two, an optimal substructure. I'll explain. Going back to our grid, say I calculate the cost of this path going straight up to the top, then all the way over to the right. And its total cost, summing the numbers, is 37. Then say I go calculate the cost of this other path goes straight up, then to the right a little earlier, then up one tile. Its total cost is 33. But in both paths, I actually summed part of the route. 2 + 9 + 0 + 8 twice. I did a bunch of addition again. That's an overlapping subproblem. Both paths share that partial computation. So to save time, I can actually reuse that result instead of recalculating it from scratch. Dynamic programming algorithms keep track of the results of the overlapping subproblems, then use the optimal solutions to those overlapping subproblems to solve the larger problem. And there are two basic approaches when it comes to actually writing a dynamic programming algorithm. One, memoization or topdown. Memoization basically means caching. We write the algorithm as usual, but instead of recalculating the cost or the results of every subproblem every time, we store the result in some sort of cache. For example, a simple nested dictionary in the case of our grid. And then number two, tabulation or bottom up approach. Instead of solving the problem recursively with a cache, we build a table of known results iteratively, we actually build out every single result to all of the overlapping subproblems, filling in every result as we go. Now, if all the overlapping subproblems in a larger problem need to be solved to get the right solution, tabulation is usually more efficient because we can pre-allocate memory and fill out all the answers to all the overlapping subproblems as we go. But if only some of the overlapping subproblems need to be solved to solve the overall problem, memoization is usually better because we only need to store what we actually need in a sort of lazy loaded fashion.

---

---

## Timsort Algorithm

Merge sort is faster than insertion sort with this array, but insertion sort is faster with this one. So, which one should you use? Merge sort works by splitting a list apart, then merging everything back in order. It's great with large messy data, but not the most efficient with nearly sorted data. Insertion sort takes one number at a time and slides it into the right position. On small or nearly sorted lists, it's really fast, but on large random data, it starts to fall apart. Each algorithm has a weakness. So what if used the best of both? Well, that's exactly what Timsort does. First, it scans the array looking for sections that are already in order and cleans them up using insertion sort. Then those sections get merged together using merge sort. Its power is choosing the right algorithm for the right time.

**Timsort** is a hybrid, stable sorting algorithm, derived from merge sort and insertion sort, designed to perform well on many kinds of real-world data. It was implemented by Tim Peters in 2002 for use in the Python programming language.

The algorithm finds subsequences of the data that are already ordered (runs) and uses them to sort the remainder more efficiently. This is done by merging runs until certain criteria are fulfilled.

### Key Specifications

| Metric                | Complexity / Value                                |
| --------------------- | ------------------------------------------------- |
| **Class**             | Sorting algorithm                                 |
| **Data Structure**    | Array                                             |
| **Best-case Time**    | $O(n)$                                            |
| **Average-case Time** | $O(n \log n)$                                     |
| **Worst-case Time**   | $O(n \log n)$                                     |
| **Worst-case Space**  | $O(n)$ auxiliary                                  |
| **Optimal**           | No (Powersort and Peeksort are closer to optimal) |

### Language Adoption and History

Timsort was Python's standard sorting algorithm from version 2.3 until it was replaced in 3.11 by **Powersort**, a derived algorithm with a more robust merge policy. Timsort is also widely used across the software ecosystem to sort arrays of non-primitive types:

- **Java SE 7** (via `java.util.Arrays.sort`)
- **Android platform**
- **GNU Octave**
- **V8 JavaScript engine**
- **Swift**
- **Rust** (used a custom version until May 2024)

The "galloping" technique used within the algorithm derives from Carlsson, Levcopoulos, and O. Petersson's 1990 paper *"Sublinear merging and natural merge sort"* and Peter McIlroy's 1993 paper *"Optimistic Sorting and Information Theoretic Complexity"*.

### Operation

Timsort takes advantage of *natural runs*—consecutive ordered elements that already exist in most real-world data. It iterates over the data collecting elements into runs while simultaneously tracking those runs on a stack. Whenever the runs on the top of the stack match a defined merge criterion, they are merged. This continues until all data is traversed, at which point all remaining runs are merged two at a time until only one sorted run remains.

The advantage of merging ordered runs instead of fixed-size sub-lists (like traditional mergesort) is that it drastically decreases the total number of comparisons needed.

Each run has a minimum size (*minrun*), which is calculated based on the size of the input at the start of the algorithm. If a natural run is smaller than this minimum size, **insertion sort** is used to manually add subsequent elements to the run until the minimum size is met.

#### Merge Criteria

To preserve sorting stability (ensuring elements with identical keys retain their original relative order), only consecutive runs on the stack are merged. Merging non-consecutive runs could inadvertently change the order of equal keys.

To ensure merges stay roughly balanced, Timsort looks at the top three runs on the stack—conventionally labeled **X**, **Y**, and **Z** (where Z is the deepest and X is at the top)—and maintains two strict invariants:

1. $|Z| \gt |Y| + |X|$
2. $|Y| \gt |X|$

If either invariant is violated, **Y** is merged with the smaller of **X** or **Z**, and the invariants are checked again. This keeps merges balanced while exploiting fresh runs sitting in the CPU cache.

#### Merge Space Overhead

The traditional merge sort algorithm is not an "in-place" sort; it requires a temporary space overhead equal to the size of the entire data array ($N$). While completely in-place merge sorts exist, they introduce severe time overhead. Timsort strikes a middle ground: it runs fast but uses significantly less temporary memory than $N$.

1. **Shrinking the Scope:** Timsort uses a binary search to find exactly where the first element of the second run should go in the first run. It does the same for the last element of the first run inside the second run.
2. **Isolating the Work:** Elements outside these boundary boundaries are already in their correct final positions and are ignored.
3. **Copying the Smaller Run:** Timsort identifies the smaller of the two shrunk runs, copies it into temporary memory, and merges it with the larger run into the newly freed spaces. If the left run is smaller, it merges left-to-right; if the right is smaller, it merges right-to-left.

> **Example:** If you are merging `[1, 2, 3, 6, 10]` and `[4, 5, 7, 9, 12, 14, 17]`, elements `[1, 2, 3]` and `[12, 14, 17]` are already where they belong. The algorithm isolates the remaining sections, `[6, 10]` and `[4, 5, 7, 9]`, reducing the needed temporary buffer size from 4 down to just 2.

#### Galloping Mode During Merge

During a standard one-by-one merge, Timsort tracks how many consecutive elements are selected from the exact same run. If this number hits a specific threshold called `min_gallop`, Timsort assumes that the remaining data in that run is likely smaller or larger than the element it's comparing against, and it triggers **Galloping Mode**.

In this mode, the algorithm searches for the insertion spot using a two-stage process:

- **Exponential Search (Galloping):** It checks indexes exponentially ($2^0, 2^1, 2^2, \dots$) until it finds a region of uncertainty where the element belongs.
- **Binary Search:** It performs a narrow binary search within that specific region to pin down the exact location.

Galloping isn't always efficient on random data. If it ends up requiring more comparisons than a regular linear search, Timsort will exit galloping mode. The algorithm dynamically adjusts `min_gallop` based on success: if galloping pays off, `min_gallop` is decremented to trigger it easier next time; if it fails, the threshold is increased.

#### Descending Runs

To leverage data that arrives sorted in reverse, Timsort looks for strictly descending runs. When it finds one, it reverses the elements in place before adding the run to the stack. Because it only reverses *strictly* descending sequences (excluding equal elements), the stability of the sort is perfectly preserved.

#### Minimum Run Size (Minrun)

Merging is most efficient when the total number of runs is equal to, or slightly less than, a power of two. Timsort deliberately chooses a `minrun` size from the range of 32 to 64 inclusive to hit this sweet spot.

The algorithm evaluates the six most significant bits of the array's size and adds one if any of the remaining bits are set. For small arrays under 64 elements, this calculation sets `minrun` equal to the array size itself, effectively turning Timsort into a highly optimized insertion sort.

### Complexity Analysis

- **Worst-case Time Complexity:** $O(n \log n)$ comparisons.
- **Best-case Time Complexity:** $O(n)$ linear time when the input data is already fully sorted, making it a highly effective **adaptive sort**.
- **Run-length Performance:** For an input containing $r$ sorted runs, the running time is $O(n \log r)$. Expressed more formally, the time is $O(n + n\Eta)$, where $\Eta$ represents the run-length entropy of the input run sizes:

$$
\Eta=-\sum_{i=1}^r \frac{n_i}{n}\log_2 \frac{n_i}{n}
$$

When galloping is factored in, the number of value comparisons is bounded by $O(n + n\Eta^{*})$, where $\Eta^{*}$ tracks the dual-run entropy based on how often galloping routines are interrupted.

### Formal Verification and the 2015 Bug

In 2015, German and Dutch researchers operating under the EU FP7 ENVISAGE project applied the **KeY tool** for formal software verification and discovered a structural bug in the standard implementation of Timsort.

The implementation had historically preallocated a fixed stack size assumed to be safely large enough to handle up to $2^{64}$ bytes of input without tracking overflow bounds. However, while the safety proofs required the stack invariants to hold across *every* consecutive trio of runs deep in the stack, the code only checked the top three elements during merges.

Under specific, highly rare input layouts, invariants deeper down could fail, causing the stack to grow beyond its allocated size. In Java and Android, this threw an unexpected `ArrayIndexOutOfBoundsException` on inputs of size 67,108,864 ($2^{26}$) or larger.

Following the discovery, the preallocated stack sizes were safely updated and rewritten in Python, Java, and Android to check the **four** topmost runs instead of three. Python maintained this layout until migrating to Powersort in 2022.

---

---

## The Original Microsoft Windows Task Manager

Did you know that the original Windows Task Manager was so lightweight it could run on a computer with only 80 kilobytes of free memory? This legendary utility was built by a veteran Microsoft engineer, David Plummer, in his spare time, and he recently shared the secret sauce that made it a masterpiece of systems engineering.

Basically, in the mid-'90s, when a system was crashing, you couldn't afford a heavy monitoring tool like Better Stack. So, David wrote the core in optimized C, keeping the footprint tiny to ensure it would always load even if your RAM was completely fragmented.

But his most clever trick solved a classic distributed systems problem: *How do you know if another instance is already running?* Instead of using a file on disk, which might be locked, or a complex global mutex, Task Manager looked for itself in the process list. However, there was a race condition—if two instances started at the exact same millisecond, they would both see nothing and launch. His solution was brilliant: when Task Manager starts, it creates a unique named pipe or a global atom in the system's memory. If the creation fails because the name already exists, the new instance knows that a "brother" is already alive. It then sends a message to the existing window to bring it to the foreground and immediately kills itself. This ensured the Task Manager remained a singleton without adding overhead.

It also used a smart refresh technique. It only updated the specific lines of text that changed on the screen rather than redrawing the whole window. This saved precious CPU cycles when the processor was already at 100% load. This is truly a masterclass of defensive programming. David's philosophy was that the tool used to fix the system shouldn't become part of the problem.

---

### Inside Dave's Garage: The Design Philosophy of Task Manager

Hey, I'm Dave. Welcome to my shop. I want to tell you a slightly embarrassing truth about the original Task Manager.

It was written by a younger version of me who was just smart enough to be dangerous, just insecure enough to way over-optimize things, and still only a couple of years removed from writing games for a 1 MHz Commodore 64. That last part matters because once you spend your formative years on a machine where every instruction has to justify its existence like it's applying for a loan, you never fully recover from that. You stop seeing software as this soft, fluffy thing made out of abstractions and start seeing it as having weight, mass, drag, and friction. Every line has a cost. Every allocation leaves footprints. Every dependency is a roommate that eats your food and never pays rent.

And so, when I ended up writing Task Manager, I didn't approach it like a modern utility where you start with a framework, add nine layers of comfort, six layers of future-proofing, and then act surprised when the thing needs 800 megabytes and a motivational speech to display just a few numbers. I approached it like a guy who had been recently living on a 6502 diet of scarcity and consequences. Task Manager on Windows today is about 4 megabytes, but my original version came in at under 80k. Not because I was trying to win some ascetic monk contest, and certainly not because I foresaw somebody needing a good YouTube story, but because in that time and place, small was fast, and fast mattered.

Task Manager is the sort of program that you invoke when things are already going wrong. If the system feels sick, if an app is hung, if the machine is gasping, Task Manager does not get to arrive fashionably late, staggering in under the weight of its own dependencies. It has to be there now, and it has to feel crisp. It has to look calm even when the rest of the system is not. Task Manager has to show up like The Wolf, always wearing its best tuxedo: *"Task Manager, I solve problems."*

#### Paranoid Singleton Logic

One of my favorite little bits of paranoia is right up there at startup. Most people imagine that when you hit the hotkey, the system just checks whether there's already a Task Manager running and, if so, activates it. But that's not quite enough because the existing instance itself could be hung, wedged, or in some other way "out to lunch." That would be a pretty awkward quality in a program whose job is diagnosing hung things.

So, the new copy doesn't just assume the old one is alive simply because a window exists. It actually interrogates it with some private messages and waits for a sane reply before deciding to hand over focus and then exit. In other words, the first thing the Task Manager does is refuse to be fooled by appearances. And that, in a funny way, is the whole philosophy of the program in miniature: **Don't do the obvious thing. Do the thing that still works when the obvious thing is broken.**

#### Going CRT-Free for Instant Launch

Now, that obsession with startup speed also explains one of the more unhinged things I did in the code, which is that Task Manager is basically CRT-free. For the normal people out there, the C Runtime (CRT) is the baggage handler that gets your C program dressed, fed, and out the door in the morning. But young Dave looked at that startup baggage and decided, in effect, *"I'm going to carry my own baggage."* So, there's a custom module entry, a manual walk of the CRT initializer tables, and a general attitude of deep suspicion towards any byte that wasn't absolutely earning its keep. It's the sort of thing you do when you're young enough to think that manually replacing the runtime startup code is a reasonable afternoon activity. But it did buy a smaller binary and a faster launch. And at that point in my career, a faster launch was the whole deal.

That same suspicion of baggage shows up everywhere in the support code. I didn't drag in any heavy framework machinery where a tiny, purpose-built structure would do just fine. There's a homegrown pointer array that grows with simple heap heuristics instead of hauling in larger collection libraries. Strings that are used constantly are loaded once into globals instead of fetched over and over.

Rare functionality, though, only gets loaded if and when it's actually needed. If there's some obscure feature like ejecting a docked PC, I don't want the startup path paying for `configmanager32` just because that code might, under a blue moon, get called sometime. There's a wonderful old engineering principle buried in all of this: **Rare code should be rare not just in usage, but in cost.** If there's a function that's only needed rarely, I dynamically link to it so it's not part of the base code for everybody.

---

### Architectural Choices and Kernel Efficiency

I'm not here to say that modern engineers are just dumb, because they're not. Their world is vastly more complicated now. Security is harder, accessibility is more mature, internationalization matters, and threat models are uglier. But what we often do now is pay every cost upfront, all the time, for every user, whether or not they benefit. Old code like Task Manager had the opposite bias: nothing got to live in the hot path without a fight.

#### Single-Trip Kernel Queries

Take the processes page. One of the reasons it could refresh so cheaply and fast is that it doesn't reconstruct process state by wandering around the system making local API calls and asking questions one process at a time. That's the software equivalent of trying to do the census by knocking on every door separately and then asking each house three different follow-up questions.

Instead, Task Manager asks the kernel for the entire process table in one shot. If the buffer is too small, it grows the buffer and retries until it works. That means only one trip across the user-kernel boundary, a more coherent snapshot, and dramatically less churn when refreshing the list. It's one of those optimizations that sounds pedestrian until you remember that doing things the slow, expensive way was exactly how you got a UI that felt sticky and hesitant on a modest machine.

#### Consistent Mathematics

Once I had that process table, I still didn't want to waste any work. CPU percentages are computed in two passes:

1. Task Manager walks the process data to sum the total time delta across all processes.
2. In a second pass, each process computes its percentage against that same shared denominator.

That may sound like a tiny detail, but it matters for two reasons. First, it avoids recalculating the denominator over and over for every row, which saves work. Second, it keeps the percentages internally consistent. Row 1 isn't being measured against a slightly different universe than row 87. Everybody gets judged against the exact same clock. Numbers that feel jumpy, inconsistent, or suspicious are exactly how trust in a utility quietly dies.

---

### UI Optimization: The War on Flicker

Every process row has a packed dirty bit union of 32 bits for exactly which columns changed. Not *did anything change in this row*, but *exactly what changed*. Did the CPU change? Then mark the CPU bit. Did the working set change? Mark the memory bit. Is the handle count unchanged? Then leave it alone.

That sounds pretty fussy until you remember that repainting a list view was not free. On '90s hardware, flicker wasn't just cosmetic; flicker was evidence that you were doing dumb work on the UI thread somewhere. So, Task Manager diffed fields one by one and refused to wake up the display unless it actually had something specific to say for that individual cell.

The modern, lazy way to synchronize report views would be to just bulldoze it—clear everything, rebuild it, repaint the world, and hope the machine is fast enough that nobody notices. Task Manager does the opposite:

- It turns all redraws off.
- It matches rows by a stable object pointer.
- It updates only changed rows and only the cells within them.
- It only inserts or deletes at the tail when needed.

It synchronizes incrementally instead of rebuilding theatrically. It is not so much "recompute the list" as "update it and make it current." I almost want to tattoo this on some product teams: **Synchronize, don't trash. Update, don't recreate. Respect continuity.** The machine likes it, and the user's eyeballs will like it, too.

Even the text you see in those columns is lazier than it looks, and I mean that as a compliment. The sub-item strings aren't all pre-formatted and sitting around waiting to be admired. They're generated lazily only when the list explicitly asks for them through `LVN_GETDISPINFO`. That means if a row is offscreen, or if a given sub-item never needs to be painted, no one burns cycles formatting it just on principle. For stable, permanent fields, Task Manager even lets the control cache them with `LVIF_DI_SETITEM`. Don't manufacture strings that nobody requested. It's like catering a dinner party where you don't plate every meal at 8 a.m. just in case somebody orders it later.

#### Advanced Region Clipping

As a young game programmer, I had some very strong opinions about flicker. In the '90s, flicker was one of those sins that instantly made a program feel cheap. You could have all the right numbers, all the right features, and all the right menus, but if the window repainted like a carnival mirror every couple of seconds, the user would conclude that the thing was janky—and they would be right.

So, there's a bunch of custom anti-flicker work in Task Manager that was, frankly, a bit ridiculous, but it seemed like a good investment at the time. The list views are subclassed so the background erase only happens in areas not occupied by the items themselves. Think about it like painting a room where you only paint what people can see: if the couch is sitting there, don't repaint the hidden wall behind the couch.

The normal erase-and-repaint behavior was wasteful and caused visible flashing. To fix this, Task Manager computes the visible regions occupied by the list items, subtracts them from the whole client area, and erases *only* what needs erasing.

The little graph containers got similar treatment. There's a custom group box called `DavesFrameWnd` that is just there to keep the parent from repainting and stomping over the child graphs. Clip the siblings, clip the children, don't blast the background out from under active controls, and in general, stop behaving like a drunk house painter with a roller and no supervision. This is the sort of code that makes younger developers look at you funny because it seems like an absurd amount of work just to stop some flashing. But on old hardware, it was absolutely worth it—and honestly, it still is. Smoothness is never frivolous; it's latency made visible.

---

### Defensive Engineering and Low-Memory Operations

The performance graphs themselves are double-buffered, meaning they are drawn offscreen into memory and then copied onto the display in one clean move. The history is stored in compact byte arrays, not some grandiose object graph. On each timer tick, Task Manager just updates the history and validates only the graph controls, not the whole page. And if the window is minimized, it skips the repaint work entirely, because there's no prize for beautifully drawing pixels that no human can see.

That may be the most timeless optimization in the whole program: **Don't do work when the user doesn't benefit from it.** It sounds obvious, but entire classes of modern software appear to have misplaced that idea somewhere around the seventh telemetry pipeline.

Beyond painting, Task Manager also features a dedicated low-memory mode. You won't see it much these days, but if the machine were starved enough, it would instantiate only the first two tabs. None of the bells, none of the charts, none of the nice-to-haves—just the core stuff you likely needed to help you get the machine sorted out and working again. This is such an unfashionable idea today that it almost sounds radical: *maybe software should scale its ambitions to match the machine that it's running on.* Not every system deserves a full Broadway production. Sometimes what it needs is two tabs, a working process list, and a prayer.

I have a real soft spot for that design choice because it captures the overall mood of the code. The best feature of Task Manager might not be any single visible thing; it might be that, over and over, the code declines to be self-important. It declines to do work just because it could. It declines to load things just because they exist. It declines to repaint, reformat, re-query, re-layout, or recompute unless there's a clear, immediate benefit to the person sitting in front of the machine.

That's the real contrast with a lot of modern utilities. It isn't just that they're big; plenty of modern software has legitimate reasons to be bigger than old desktop utilities. It's often that they lack this instinct for refusal. They don't ask, *"Does the user benefit from this work right now?"* They ask, *"Can the hardware do it?"* And those are not the same question. One is respectful; the other is opportunistic.

---

### The Value of Craftsmanship

I don't want to over-romanticize this code. There are definitely parts of the old Task Manager where I can see a younger Dave strutting around the office thinking he's a lot more clever than he really is. Some of it is gloriously practical, some of it is just gloriously weird, and some of it is the kind of thing you only do when you haven't yet been humbled by enough production incidents. But even in the parts that make me chuckle a bit now, there's still a discipline that I admire. The code is trying very hard not to waste your machine, and that's a value I wish more software still treated as sacred.

Hardware abundance was supposed to buy us luxury. It was supposed to buy us instant response, richer interfaces, safer systems, more graceful fallbacks, and more polish. Instead, way too often, it just brought us complacency. We took the extra headroom and spent it on layers we never costed, services we never justified, and constant background activity that would have gotten us laughed out of the room in the '90s. And that's not progress; that's just bloat in better shoes.

Task Manager came from a very different mindset. It came from a world where a page fault was something you felt, where low memory conditions had a weird smell, and where if you made the wrong thing redraw too often, you could practically hear the guys in the other offices moaning. And while I would absolutely not want to go back to that old hardware, I do wish we had carried forward more of that taste. Not the suffering—the taste. The instinct to batch work, to cache the right things, to skip invisible work, to diff before repainting, to ask the kernel once instead of a hundred times, to load rare data rarely, and to be suspicious of convenience when convenience sends a bill to the user.

Part of what keeps me honest is that I still do a lot of coding on the PDP-11, which is about the speed of the original IBM PC. You only get 64K to work with at any one time, and the disks operate on a geological time scale. Recompiles are best done over lunch. That skill set has remained relevant even if the hardware has not.

If there's a lesson somewhere in all of this that still matters to modern teams, it's not *"write everything in raw Win32 and manually walk the CRT tables like a madman."* Please don't take that as the lesson. The lesson is simpler and much more useful:

- Measure where the time and the bytes actually go.
- Respect startup.
- Respect idle.
- Respect the UI thread.
- Treat repainting as real work, formatting as work, allocation as work, and abstraction as work—because it is.

The hardware may be faster now, but that doesn't make waste noble. It just makes it harder to notice until it's piled up into one of those utilities that needs an update service, a GPU compositor, and an emotional support framework just to tell you that a process is using 12% of the CPU.

Maybe that's why Task Manager still feels pretty good even all these years later. Not because it was ever perfect—heaven knows it wasn't—but because it had the manners to get in, say what it needed to say, and then get out of the way. It did the job with a kind of stern little efficiency that came less from genius than necessity. I wasn't trying to build a monument; I was trying not to get caught wasting cycles by a machine too slow to hide my mistakes. And honestly, that's not a bad way to learn to write software.

---

---

## Stop Fighting the Central Processing Unit

Two loops, same math, but one is significantly slower. Why? It comes down to how your CPU sees a 2D grid. In your RAM, a matrix isn't a square, but a long continuous line of data. In C, Python, and most general-purpose languages, it is stored in row-major order, meaning all the items in row zero are placed first, then row one, and so on. When you loop through the rows first, you are walking in a straight line through memory. Your CPU loves this. It fetches a cache line—a block of neighboring data—and puts it in the high-speed cache. When your loop moves to the next item, it's already in the cache. This is a cache hit. But when you swap the loops to go column first, to get the next item in a column, the CPU has to jump forward by thousands of addresses to reach the next row. This jumping misses the cache entirely. The CPU has to stop and wait for the much slower RAM to find that distant address. This is called a cache miss, and it's one of the biggest performance killers in modern software. To write fast code, you have to think about the layout of your data in memory. Follow for more coding tips.

---

---

## Shortening the Loading Times in Grand Theft Auto V

### The 7-Year Loading Screen

When Grand Theft Auto V came out in 2013, people fell in love with the game basically instantly. But when it comes to Grand Theft Auto Online, well, it took them forever to just get into the game.

After logging in seven years later, the programmer t0st realized it was just as slow as it was on release date. So, doing what any normal gamer would do, they took matters into their own hands.

Gamers are always finding ways to break things—they even made it a competition. Some gamers were able to buy the game to avoid the initial game logos and Rockstar logos, but even though that helped, that wasn't the part that bothered me the most. It was almost always the dreaded screen where you had to be booted into GTA Online after the story mode.

t0st timed six minutes to boot up GTA Online. You could get a degree by the time that booted up! This was very common, too, as most players were waiting between 3 to 15 minutes. If I knew I had to wait that long, I would start cleaning my house.

We can attribute a lot of things to this type of load time, like computer hardware, networking, how much swag your GTA character has—if your computer is a toaster, let's be real, it's gonna take time to load up intense things. However, t0st was noticing it took six times longer to load up online versus the story mode. Of course, this raised some red flags. GTA Online uses almost all of the assets from the story mode, which is already loaded in anyway. What would cause it to be six times longer to load?

---

### Investigating with the Task Manager

Now, if only there was some sort of insanely scientific computing platform where you could see when all of these events were triggered... Oh, the Task Manager! Who would have thought?

Opening up the CPU panel, t0st ran Grand Theft Auto V and monitored the results. What they noticed was that during the first minute, it was easy to see what was being used to load in the story mode stuff. However, after that, it was four minutes of mashing out a single core and doing nothing else. It's like the CPU was on fire! Since the graphics card, disk, and network usage were basically zero, this was setting off some massive red flags—the kind of red flags that go off when there's bad code in the area. I get the same feeling whenever I look at some of my code.

It's worth noting that when you load up a game, a lot of different things are happening. First, your computer could be using your graphics card to render the items easily. Since this is an online game, it could be making lots of network requests to Rockstar's servers to get your awesome collectibles. Not every loading screen is the same, but you know something is loading correctly if most of the computer's assets are being used in synchronization. At this stage, it's safe to say that there was a bad bug lurking around some dark side of the code.

---

### Reverse Engineering A Closed-Source Game

For programmers, especially in the world of game development or computer science, CPU profiling is software that shows the programmer what functions are consuming the most and least percentage of CPU time. Programmers use this to better optimize their code; if they see something that's slowing down, they'll go to that specific function and see what they can do in order to fix it up or make it faster. In almost all code editors or IDEs, the CPU profiler exists in one way or another, helping programmers squash those pesky little bugs.

There is one major issue, though: CPU profilers work when you are working with source code, so it can direct you to the point that is taking so long. What happens if you don't have the source code, however? t0st didn't have the source code or a perfected stack error. It was just four minutes of CPU burning and a dream.

In comes another form of software detective skills: stack sampling (or CPU sampling). This is really the only option for closed-source applications. What you do is take snapshots of what is running at a set time and then create a calling tree so that you can see how long something takes, as well as its following functions.

The author of the blog that I'm basing this video after used one called Luke Stackwalker, which is really old software. Everything about this software fits the old-school programmer aesthetic—the strictly HTML website, the utility-only purpose—it just looks fantastic. Since it was closed-source, you aren't automatically able to tell what each function is, but they have roughly the same function address. As we can see, there were two bottlenecks: one at 55% and the other at 45%.

When a video game, business software, or anything usually comes to you, it comes in a compiled version so that you can't access the source code. A disassembler takes this machine code and converts it into Assembly language. Assembly language is still pretty hard to read, but for the case of reverse engineering, it's the perfect tool to dig into the source code. A disassembler is the perfect tool for modders, hackers, or debuggers.

After popping open the disassembled code, it was purposely messed up to stop reverse engineering from happening. Oh, DRM—when are companies going to learn? You know what, not this video. Fun fact: while t0st was completely reverse engineering this game, GTA Online was still loading!

To avoid this process, `Process Dump` was used, which is a command-line tool for Windows that dumps memory to the disk for you to analyze. What t0st needed to do was dump the memory while it was being used. After putting the machine code from memory into the disassembler, we finally had some answers.

---

### The Two Bottlenecks

#### Problem Number One: The `sscanf` Nightmare

Looking at the disassembled code, we're able to see that at some point, it is using the `sscanf` function. `sscanf` in the C programming language library reads input that you give it. It seems fairly simple, but it actually had some issues in the past. It turns out it was scanning a 10-megabyte JSON file. If you don't know what JSON is, think of it like a big data file similar to an Excel spreadsheet. This 10-megabyte file contained mostly metadata about your Rockstar account when entering the lobby.

However, with the implementation of how `sscanf` was inserted, it was doing something even more crazy. Imagine 10 megabytes worth of data in memory. Then it moves to the next value. It then counts every single character in the 10-megabyte string for every single read of data it goes by, and then it returns the scanned value—just one of them.

Now, this isn't 100% accurate, but a 10-megabyte file is nothing for a computer. 10 megabytes is 5 million words. But imagine this: let's imagine 5 million different values. If you were to read the first value, scan it, and then count every single character in the 10-megabyte string just to return the scanned value, it would seem like sort of a waste, right? Well, this was happening recursively with each individual value. Good to know.

#### Problem Number Two: The O(N²) Array Check

t0st found problem two right next to number one. Here's how it works: after parsing the item, it stores it into an array. It stores it with an unsigned integer and the item itself. Here's the issue, though: before it stores the item, it checks the entire array one by one to see if the item is in the list already or not.

This doesn't sound bad in hindsight, but it's 63,000 entries long, and it adds up pretty quick. With some quick math, you get close to 2 billion checks!

t0st made a little interesting discovery here: each of these items had a unique hash of some sort, so it would have been easier to use a hash map. Think of it like this: with an array, in order for you to compare the items, you have to go from the beginning to the end to see if it's there. I think we understand already how this can make things complicated. With a hash map, imagine if it was instead stored in a bucket that had unique attributes affiliated with it to be easier to find. For example, if I was trying to search for "Lewis", it would be easier to look in the 'L' drawer instead of a gigantic stack of unordered names.

But the truly funny thing is that each individual item that was being stored in the array was already unique. It didn't even have to check the existing array to see if it was unique! So they essentially were just scanning this gigantic array for nothing.

---

### Implementing the Solution

t0st found the problem and even found a way to fix it, but now he needed to work on implementing the final solution. The JSON file is something that clearly can't go away, as it is sending information required to make the game function. So instead of stopping that gigantic file from coming, t0st would wait for an extremely long string and cache the start and length of it. If it was called again within the string's range, it would instead just return the cached value. For the second problem, they just removed the checks entirely, since all the values were unique anyway.

So, a little throwback:

- **6 minutes** is how long it took before.
- When removing the duplication check, it took **4 minutes and 30 seconds**.
- When it was just the JSON parser patch, it took **2 minutes and 50 seconds**.
- With both combined, it dropped to **1 minute and 50 seconds**.

That's a 70% load time improvement. Absolutely insane.

The article that t0st wrote was published in 2021 and went viral across tech communities online—so much so that Rockstar actually found the post and implemented a patch that fixed it in their official system. When tested, similar results were found. Incredible! Even better, t0st was awarded $10,000 for finding this bug. Wow, well deserved.

---

### Takeaways

So, what could we learn from this example? Well, simple little things can make massive performance improvements. I don't know Rockstar's early intentions, but there probably was a time where they weren't expecting to pipe in 10 megabytes worth of data.

Something to note, too, is how companies like Rockstar are operated as a whole. Rockstar would have for sure understood that this issue was happening, but in order to continue growth, financial incentives, or whatever for GTA Online, they were required to fulfill other things that they deemed a priority. The Grand Theft Auto brand is so strong that waiting 6 to 15 minutes for GTA Online wasn't stopping growth, clearly.

The `sscanf` function also calls the `strlen` function, which is something that even t0st didn't see at first—a clear oversight that was not intentional whatsoever. The fact that a passionate programmer was able to discover this bug using disassembling and inserting hooks is incredible. It inspires me to reverse engineer other things.

I highly recommend you check out the full article that t0st wrote; I've linked it in the description below. Also, consider donating some money to him as well—if you played GTA Online, you probably owe it to him anyway for a seriously massive performance improvement. Oh look, we're in now!

Thank you so much for watching today's video. What video game do you want me to talk about next? If you like this type of video where I go behind the scenes of all your favorite software and games, I have videos on Discord and how they store millions and billions of messages, how Instagram stores billions of videos, and much more. I also have a newsletter where I send this directly to your inbox called *The Better Dev*. Make sure you go subscribe. Make sure to like, comment, and subscribe to be a better dev. Peace out, coders!

---

## How I Cut GTA Online Loading Times By 70%?

**t0st** — *February 28, 2021*

GTA Online. Infamous for its slow loading times. Having picked up the game again to finish some of the newer heists I was shocked (`/s`) to discover that it still loads just as slow as the day it was released 7 years ago. It was time. Time to get to the bottom of this.

### Recon

First I wanted to check if someone had already solved this problem. Most of the results I found pointed towards anecdata about how the game is so sophisticated that it needs to load so long, stories on how the p2p network architecture is rubbish (not saying that it isn’t), some elaborate ways of loading into story mode and a solo session after that and a couple of mods that allowed skipping the startup R* logo video. Some more reading told me we could save a whopping 10-30 seconds with these combined! Meanwhile on my PC…

### Benchmark

```text
Story mode load time:  ~1m 10s
Online mode load time: ~6m flat
```

*Startup menu disabled, time from R* logo until in-game (social club login time isn't counted).*

- **Old but decent CPU:** AMD FX-8350
- **Cheap-o SSD:** KINGSTON SA400S37120G
- **We have to have RAM:** 2x Kingston 8192 MB (DDR3-1337) 99U5471
- **Good-ish GPU:** NVIDIA GeForce GTX 1070

I know my setup is dated but what on earth could take 6x longer to load into online mode? I couldn’t measure any difference using the story-to-online loading technique as others have found before me. Even if it did work the results would be down in the noise.

### I Am (Not) Alone

If this poll is to be trusted then the issue is widespread enough to mildly annoy more than 80% of the player base. It’s been 7 years R*! Looking around a bit to find who are the lucky ~20% that get sub 3 minute load times I came across a few benchmarks with high-end gaming PCs and an online mode load time of about 2 minutes. I would ~~kill~~ hack for a 2 minute load time! It does seem to be hardware-dependent but something doesn’t add up here. How come their story mode still takes near a minute to load? (The M.2 one didn’t count the startup logos btw.) Also, loading story to online takes them only a minute more while I’m getting about five more. I know that their hardware specs are a lot better but surely not 5x better.

### Highly Accurate Measurements

Armed with such powerful tools as the Task Manager I began to investigate what resources could be the bottleneck. After taking a minute to load the common resources used for both story and online modes (which is near on par with high-end PCs) GTA decides to max out a single core on my machine for four minutes and do nothing else. Disk usage? None! Network usage? There’s a bit, but it drops basically to zero after a few seconds (apart from loading the rotating info banners). GPU usage? Zero. Memory usage? Completely flat. What, is it mining crypto or something? I smell code. Really bad code.

## Single Thread-Bound

While my old AMD CPU has 8 cores and it does pack a punch, it was made in the olden days. Back when AMD’s single-thread performance was way behind Intel’s. This might not explain all of the load time differences but it should explain most of it. What’s odd is that it’s using up just the CPU. I was expecting vast amounts of disk reads loading up resources or loads of network requests trying to negotiate a session in the p2p network. But this? This is probably a bug.

## Profiling

Profilers are a great way of finding CPU bottlenecks. There’s only one problem - most of them rely on instrumenting the source code to get a perfect picture of what’s happening in the process. And I don’t have the source code. Nor do I need microsecond-perfect readings - I have 4 minutes’ worth of a bottleneck. Enter stack sampling: for closed source applications there’s only one option. Dump the running process’ stack and current instruction pointer’s location to build a calling tree in set intervals. Then add them up to get statistics on what’s going on. There’s only one profiler that I know of (might be ignorant here) that can do this on Windows. And it hasn’t been updated in over 10 years. It’s Luke Stackwalker! Someone, please give this project some love :). Normally Luke would group the same functions together but since I don’t have debugging symbols I had to eyeball nearby addresses to guess if it’s the same place. And what do we see? Not one bottleneck but two of them!

## Down The Rabbit Hole

Having borrowed my friend’s completely legitimate copy of the industry-standard disassembler (no, I really can’t afford the thing… gonna learn to ghidra one of these days) I went to take GTA V apart. That doesn’t look right at all. Most high-profile games come with built-in protection against reverse engineering to keep away pirates, cheaters, and modders. Not that it has ever stopped them. There seems to be some sort of an obfuscation/encryption at play here that has replaced most instructions with gibberish. Not to worry, we simply need to dump the game’s memory while it’s executing the part we want to look at. The instructions have to be de-obfuscated before running one way or another. I had Process Dump lying around, so I used that, but there are plenty of other tools available to do this sort of thing.

### Problem 1: It's `strlen`?

Disassembling the now-less-obfuscated dump reveals that one of the addresses has a label pulled out of somewhere! It’s `strlen`? Going down the call stack the next one is labeled `vscan_fn` and after that the labels end, tho I’m fairly confident it’s `sscanf`. It’s parsing something. Parsing what? Untangling the disassembly would take forever so I decided to dump some samples from the running process using x64dbg. Some debug-stepping later it turns out it’s… JSON! They’re parsing JSON. A whopping 10 megabytes worth of JSON with some 63k item entries.

```json
{
    "key": "WP_WCT_TINT_21_t2_v9_n2",
    "price": 45000,
    "statName": "CHAR_KIT_FM_PURCHASE20",
    "storageType": "BITFIELD",
    "bitShift": 7,
    "bitSize": 1,
    "category": ["CATEGORY_WEAPON_MOD"]
},
```

What is it? It appears to be data for a “net shop catalog” according to some references. I assume it contains a list of all the possible items and upgrades you can buy in GTA Online. But 10 megs? That’s nothing! And using `sscanf` may not be optimal but surely it’s not that bad? Well yeah, that’s gonna take a while… To be fair I had no idea most `sscanf` implementations called `strlen` so I can’t blame the developer who wrote this. I would assume it just scanned byte by byte and could stop on a NULL.

### Problem 2: Let’s Use A Hash Array?

Turns out the second offender is called right next to the first one. They’re both even called in the same if statement as seen in this ugly decompilation. All labels are mine, no idea what the functions/parameters are actually called. The second problem? Right after parsing an item, it’s stored in an array (or an inlined C++ list? not sure). Each entry looks something like this:

```c
struct {
    uint64_t *hash;
    item_t   *item;
} entry;
```

But before it’s stored? It checks the entire array, one by one, comparing the hash of the item to see if it’s in the list or not. With ~63k entries that’s $(n^2+n)/2 = (63000^2+63000)/2 = 1,984,531,500$ checks if my math is right. Most of them useless. You have unique hashes why not use a hash map. I named it `hashmap` while reversing but it’s clearly `not_a_hashmap`. And it gets even better. The hash-array-list-thing is empty before loading the JSON. And all of the items in the JSON are unique! They don’t even need to check if it’s in the list or not! They even have a function to directly insert the items! Just use that! Seriously, what!?

## PoC (Proof of Concept)

Now that’s nice and all, but no one is going to take me seriously unless I test this so I can write a clickbait title for the post. The plan? Write a `.dll`, inject it in GTA, hook some functions, ???, profit. The JSON problem is hairy, I can’t realistically replace their parser. Replacing `sscanf` with one that doesn’t depend on `strlen` would be more realistic. But there’s an even easier way:

1. Hook `strlen`
2. Wait for a long string
3. “Cache” the start and length of it
4. If it’s called again within the string’s range, return cached value

Something like:

```c
size_t strlen_cacher(char* str)
{
    static char* start;
    static char* end;
    size_t len;
    const size_t cap = 20000;

    if (start && str >= start && str <= end) {
        len = end - str;

        if (len < cap / 2)
            MH_DisableHook((LPVOID)strlen_addr);

        return len;
    }

    len = builtin_strlen(str);

    if (len > cap) {
        start = str;
        end = str + len;
    }

    return len;
}
```

And as for the hash-array problem, it’s more straightforward - just skip the duplicate checks entirely and insert the items directly since we know the values are unique.

```c
char __fastcall netcat_insert_dedupe_hooked(uint64_t catalog, uint64_t* key, uint64_t* item)
{
    uint64_t not_a_hashmap = catalog + 88;

    if (!(*(uint8_t(__fastcall**)(uint64_t*))(*item + 48))(item))
        return 0;

    netcat_insert_direct(not_a_hashmap, key, &item);

    if (*key == 0x7FFFD6BE) {
        MH_DisableHook((LPVOID)netcat_insert_dedupe_addr);
        unload();
    }

    return 1;
}
```

## Results

Well, did it work then?

```text
Original online mode load time:        ~6m flat
Time with only duplication check patch: 4m 30s
Time with only JSON parser patch:       2m 50s
Time with both issues patched:          1m 50s
```

$$(6 \times 60 - (1 \times 60 + 50)) / (6 \times 60) = 69.4\%\text{ load time improvement (nice!)}$$

Hell yes, it did! :))

Most likely, this won’t solve everyone’s load times - there might be other bottlenecks on different systems, but it’s such a gaping hole that I have no idea how R* has missed it all these years.

### tl;dr (Too Long; Didn't Read)

- There’s a single thread CPU bottleneck while starting up GTA Online
- It turns out GTA struggles to parse a 10MB JSON file
- The JSON parser itself is poorly built / naive and
- After parsing there’s a slow item de-duplication routine
- R* please fix

If this somehow reaches Rockstar: the problems shouldn’t take more than a day for a single dev to solve. Please do something about it :<. You could either switch to a hashmap for the de-duplication or completely skip it on startup as a faster fix. For the JSON parser - just swap out the library for a more performant one. I don’t think there’s any easier way out. Thank you <3!

### Small Update

I was expecting to get some attention but nowhere near this much! After reaching the top of HN this post has spread like wildfire! Thank you for the overwhelming response :)! I’ll do more writing if something interesting comes along, but don’t expect anything of this scale soon - there was a lot of luck involved. A few people suggested spamming this post to Rockstar’s support - please don’t! I’m sure they’ve seen this by now. Continuing would only bog down support tickets for everyone else. Social media is fair game in my book though. Several HN comments suggested I add a donate button, as they would like to buy me a beer (thank you!) so I’m placing a link in the footer. Thank you for reading and all the support :)

---

- March 15, 2021: Official Fix Confirmed and Bounty Awarded
- Got confirmation from R* that this is getting a fix soon.
- Just got awarded $10k through their H1 in-game bounty as an exception :)) (usually only for security issues).
- Trying to figure out what’s a W8 and how to fill it (lol).
- I did try asking for more technical details but they couldn’t say anything.
- Will do another benchmark on my same old setup as soon as the update is out, I’m sure their engineers won’t disappoint :)
- March 16, 2021: Update released and fully fixed `R*` released the update! Downloaded it and got my first run results - same hardware, same measurement - from `R*` logo to fully online.

Fully fixed! t0st approves! Thanks again for all the coffees, and thanks to R* for taking the time to look into this and the generous bounty!

---
