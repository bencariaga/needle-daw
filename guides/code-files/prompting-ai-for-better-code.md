# Prompting AI for Better Code

If you want your AI tools to write actual production-grade code instead of buggy, low-level snippets, you have to change how you talk to them.

In that video, Dave (an old-school systems engineer who worked on MS-DOS and Windows) nails the core reality of modern AI assistants: **LLMs have an immense amount of knowledge, but very little actual intelligence.** They act like hyper-smart kids who have memorized the entire internet but take every single word you say *completely literally*.

If the code they give you is broken, 90% of the time, it's an operator error. To flip that script and make AI a real partner in your daily workflow, you need a highly strategic, iterative approach to prompting.

## Ditch the Generic Queries (Provide Context and Rules)

When you ask for something simple, like a decimal-to-Roman-numeral conversion, the AI can effortlessly spit out working JavaScript or Rust because it has seen that textbook problem ten thousand times. But when you write real-world applications, broad prompts fall apart.

- **Be hyper-specific about constraints:** Don't just say "Write a prime sieve." Give it the parameters. Tell it how to time the execution, how much memory it's allowed to allocate, what data structures to target, and what specific output statistics you need.
- **Set architectural boundaries:** If you are working on a modern web application, enforce clean code habits upfront. Tell the AI to avoid massive, bloated functions. Explicitly instruct it to use modern syntax features, implement proper guard clauses, separate business logic from the UI layer, and respect SOLID principles.

## Don't Expect Perfection Out of the Box (The Iteration Loop)

When Dave tried to build a high-performance, multi-threaded prime sieve to run across all CPU cores, the AI failed to deliver a working solution on the first try. It messed up statistics, broke thread collection, and introduced subtle concurrency bugs.

**The secret isn't writing the perfect initial prompt; it's knowing how to guide the refinement.**

- **Catch and correct immediate assumptions:** If the AI assumes a variable name that conflicts with a built-in function or framework keyword, call it out instantly.
- **Enforce environmental boundaries:** When the AI gives you code lines that are too wide or syntax that is deprecated for your environment, give it explicit formatting guidelines. Once you establish these rules within a chat session, the model holds that context and applies it to future responses.

## Bridge the Gap Between Architectural Layers

The biggest breakdowns happen when an AI mixes up system layers. For example, when Dave asked for a GPU-accelerated prime sieve using the CUDA API, the AI initially generated code that allocated memory on the GPU but then tried to access it using a CPU loop. That blows up instantly.

- **Define who owns what:** Tell the AI exactly which layer handles allocation and which layer handles execution. For instance, instruct it: *"Have the host environment handle memory allocations and hand off the execution fully to the specialized service/kernel."*
- **Suggest specific strategies:** If you know an optimal technical path, tell the AI to use it. Dave ultimately got a working CUDA solution by explicitly telling the AI to stop using separate memory spaces and switch to Unified Memory management.

## The Iterative Framework

When you sit down to prompt your AI agent for a complex programming task, break your approach down into a clean, procedural workflow:

**1.Define the Environment & Stack**
*Step 1*

Start by telling the AI the exact version of the language, framework, and database you are running. This cuts down on deprecated syntax or incompatible functions immediately.

**2.Establish Constraints & Architecture**
*Step 2*

Set the rules of the road. Explicitly state the architectural pattern to use (e.g., extracting logic into dedicated action/service classes) and demand strict performance practices like targeted database queries instead of loading massive collections into memory.

**3.Describe the Exact Input and Output**
*Step 3*

Tell the AI exactly what data is coming into the function and the precise shape of the data or response it needs to return.

**4.Review, Test, and Refine**
*Step 4*

Paste the framework code into your IDE. When a bug pops up, copy the error or describe the flawed behavior back to the AI. Tell it precisely what it missed about your environment layer so it can refactor cleanly without hallucinating features.

> **The Takeaway:** Think of your AI assistant as a brilliant but literal junior developer. It will gladly do all the heavy lifting, the boilerplate code, and the boring parts of building frameworks—but you are the software architect. You have to steer the ship and hold it to strict standards.

---

Writing solid prompts for AI isn’t about tricking the model or learning secret keywords. It’s about treat­ing the LLM like a highly capable, slightly forgetful junior developer who has read every programming book ever written but has absolutely zero context about *your* codebase.

In the PedroTech video you shared, Pedro highlights some core benefits of using AI for code—like bypass­ing Google's SEO spam to get clean concept explanations, diagnosing weird bugs that stack Overflow has never seen, and generating quick boilerplates (like setting up Tailwind or routes). But he also notes that LLMs can hallucinate or get confused.

To minimize that confusion and get clean, solid code out of your AI chatbots, you need a structured approach.

## The Context-First Prompting Structure

If you just say, *"Write me an Artisan command to check system health,"* you are rolling the dice. You might get a great script, or you might get a massive, deeply nested block of code that doesn't match your architecture.

Instead, frame your prompts with clear boundaries. A great framework follows this order:

- **Role / Persona:** Tell the AI exactly who it is mimicking.
- **Context & Constraints:** Set the technical environment and strict rules.
- **The Problem / Task:** Define exactly what needs to be built.
- **Expected Output:** Specify how the code should be returned.

Here is a template you can keep in your back pocket:

```plaintext
Act as an expert backend developer specializing in clean code and SOLID principles.

We are working in PHP 8.4 and Laravel 13 using PostgreSQL.

Constraints: Avoid deeply nested loops. Use guard clauses early to handle failures. Do not use generic collections when low-level counts or targeted database queries are faster.

Task: Write an Artisan command called `sys:check-health` that checks internet connectivity and verifies the `.env` file structure. Return only the complete, neat code for the file. Do not include markdown summaries or conversational fluff around the code block.
```

## Best Practices for Coding Prompts

### Feed It the Exact Blueprint

If you want the AI to refactor something or build a feature that integrates with your existing codebase, paste the relevant files into the prompt. LLMs do not know your internal helper functions, DTOs, or Service layer structure unless you show them.

- *Bad:* "Refactor my controller to use a service class."
- *Good:* "Here is my current `StudentController.php` and my `OTPService.php`. Refactor the `store` method in the controller to delegate the OTP delivery logic entirely to the service class. Use early returns if validation fails."

### Enforce Code Style Inline

Models love to write long, nested `if/else` chains because it's a common pattern in their training data. If you want readable code, explicitly ban the things you hate and demand the things you love.

- Tell it: *"Use early return statements (guard clauses) to handle validation or edge cases first."*
- Tell it: *"Do not make up fake packages. Stick to standard framework features or vanilla implementations."*

### Tell It to Drop the Explanations

When you are in the zone, reading a three-paragraph essay from an AI about *why* it used an array map is just noise. You can explicitly command the model to skip the chatter.

- Add this to the end of your prompts: *"Provide the updated code file in its complete, neat form. Do not include comments or structural explanations outside of the code block."*

## Iterative Prompting (The "Second Eye" Method)

As Pedro mentioned in the video, the AI is a great "second eye" for code reviews. Don't expect a massive feature to be written perfectly in one single shot. Build it up in layers:

**Layer 1 (The Skeleton):** Ask for the core logic or boilerplate first.
**Layer 2 (The Refinement):** Paste the generated code back and say, *"Optimize this specific method to reduce database queries. Ensure we are using eager loading for relationships to avoid N+1 issues."*
**Layer 3 (The Edge Cases):** Ask, *"What are three edge cases where this specific code block could break, and how do we prevent them?"*

By keeping your prompts highly constrained, providing exact context, and explicitly defining the architectural style you expect, the output will dramatically improve.
