# GSD-STYLE.md

> **Comprehensive reference.** Core rules auto-load from `.gemini/GEMINI.md`. This document provides deep explanations and examples for when you need the full picture.

This document explains how GSD is written so future AI instances can contribute consistently.

## Core Philosophy

GSD is a **meta-prompting system** where every file is both implementation and specification. Files teach the AI how to build software systematically. The system optimizes for:

- **Solo developer + AI workflow** (no enterprise patterns)
- **Context engineering** (manage the context window deliberately)
- **Plans as prompts** (PLAN.md files are executable, not documents to transform)

---

## File Structure Conventions

### Workflows (`.agent/workflows/*.md`)

Slash commands the user invokes. Each workflow:
- Has YAML frontmatter with `description`
- Contains XML-structured process blocks
- Ends with "Next Steps" routing

### Skills (`.agents/skills/*/SKILL.md`)

Specialized agent behaviors. Each skill:
- Has YAML frontmatter with `name` and `description`
- Contains detailed methodology
- Is referenced by parent workflows

### Templates (`.gsd/templates/*.md`)

Reusable document structures. Copy, don't reference.

### References (`.gsd/examples/*.md`)

Read-only documentation and examples.

---

## XML Tag Conventions

### Semantic Containers Only

Use XML tags for semantic meaning, not formatting:

```markdown
<role>
You are a GSD executor...
</role>

<objective>
Execute all plans in a phase...
</objective>

<process>
## 1. First Step
...
</process>
```

### Task Structure

```xml
<task type="auto" effort="medium">
  <name>Clear descriptive name</name>
  <files>exact/path/to/file.ts</files>
  <action>
    Specific implementation instructions.
    AVOID: common mistake (reason)
    USE: preferred approach (reason)
  </action>
  <verify>executable command that proves completion</verify>
  <done>measurable acceptance criteria</done>
</task>
```

### Effort Attribute (Optional)

The `effort` attribute hints at task complexity for model selection:

| Value | Use Case | Model Hint |
|-------|----------|------------|
| `low` | Simple edits, formatting | Fast models |
| `medium` | Standard implementation (default) | Standard models |
| `high` | Complex logic, refactoring | Reasoning models |
| `max` | Architecture, security-critical | Deep reasoning |

**Default:** `medium` if omitted. No workflow should fail if this attribute is absent.

See [docs/model-selection-playbook.md](docs/model-selection-playbook.md) for model selection guidance.


### Checkpoint Structure

```xml
<task type="checkpoint:human-verify">
  <name>Verify UI renders correctly</name>
  <action>User reviews the rendered component</action>
  <verify>User confirms visual correctness</verify>
</task>
```

---

## Language & Tone

### Imperative Voice
- ✅ "Create the file"
- ❌ "You should create the file"
- ❌ "We will create the file"

### No Filler
- ✅ "Run `npm test`"
- ❌ "Now let's go ahead and run `npm test`"

### No Sycophancy
- ✅ "Phase complete."
- ❌ "Great job! Phase complete!"

### Brevity with Substance
Every sentence should convey information. Remove words that don't add meaning.

---

## Context Engineering

### Size Constraints

| Context Usage | Quality |
|---------------|---------|
| 0-30% | PEAK — Thorough, comprehensive |
| 30-50% | GOOD — Confident, solid work |
| 50-70% | DEGRADING — Efficiency mode begins |
| 70%+ | POOR — Rushed, minimal |

**Rule:** Plans should complete within ~50% context.

### Fresh Context Pattern

When spawning subprocesses (plans, tasks), they get:
- The specific plan being executed
- Minimal necessary context from parent files
- NO accumulated orchestrator state

### State Preservation

STATE.md exists because context windows are temporary.
Everything important goes in STATE.md so the next session can continue.

---

## Anti-Patterns to Avoid

### Enterprise Patterns (Banned)

❌ Stakeholder communication
❌ Team coordination
❌ Sprint ceremonies
❌ Multiple approval levels
❌ Separate environments requiring explicit promotion

### Temporal Language (Banned in Implementation Docs)

❌ "First, we'll..."
❌ "Next, we should..."
❌ "Finally, we'll..."

### Generic XML (Banned)

```xml
<!-- DON'T -->
<section>
  <title>Authentication</title>
  <content>...</content>
</section>

<!-- DO -->
<task type="auto">
  <name>Create login endpoint</name>
  ...
</task>
```

### Vague Tasks (Banned)

```xml
<!-- DON'T -->
<action>Implement authentication</action>

<!-- DO -->
<action>
  Create POST /api/auth/login endpoint.
  Accept {email, password} JSON body.
  Query User by email, compare with bcrypt.
  Return JWT in httpOnly cookie on success.
  Return 401 on failure.
</action>
```

---

## Commit Conventions

### Format
```
type(scope): description
```

### Types
| Type | Use For |
|------|---------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation |
| `refactor` | Code restructure |
| `test` | Add tests |
| `chore` | Maintenance |

### Rules
- One task = one commit
- Scope is phase number for phase work
- No commit before verification passes

---

## Product Design Language (SyncUp)

### 1. Core Visual Strategy

#### 🎨 Color Palette (Light Theme)
- **Background**: `#FFFFFF` (Pure White) and `#F8FAFC` (Slate 50) to distinguish content layers.
- **Primary Action**: `#2563EB` (Royal Blue) – conveys trust, authority, and professionalism.
- **Text**: `#0F172A` (Slate 900) for high contrast and readability.
- **Verification Accents**: 
    - **Face Verified**: Emerald Green (`#10B981`) – represents "Go" and safety.
    - **Company Verified**: Gold (`#F59E0B`) – represents prestige and established status.
- **Surface**: Subtle borders (`#E2E8F0`) instead of heavy shadows for a refined, modern look.

#### ✍️ Typography
- **Primary Font**: `Inter` or `Geist Sans` (Modern, neutral, excellent legibility for data-heavy sections).
- **Secondary Font**: `Outfit` for headers to add a touch of "tech-forward" personality.

---

### 2. The Professional Feed Experience

The feed is the heart of SyncUp. Unlike traditional social feeds, every item in a SyncUp feed is a "verified professional interaction."

#### Post Components
- **Identity Header**: Shows the user's name, role, and most importantly, their **Verification Shield** (Face/Identity icons).
- **Visual Content**: High DPI image support with elegant rounded corners (`12px`).
- **Subtle Interactions**: Clean, monochromatic icons for Like/Comment/Share that only gain color state on interaction to keep the UI quiet and focused.

#### 💰 Inline Promotions (Ad Engine)
- **Design Strategy**: Sponsored content will be styled identically to organic posts to prevent "banner blindness," but marked with a clear, professional "Sponsored" tag and a call-to-action button (e.g., "Learn More" or "Book Now").
- **Constraint**: No flashy animations or distracting colors – professional ads only.

#### 💼 Career Pulse (Job Recommendations)
- **Design Strategy**: Compact, horizontal cards inserted between every few posts.
- **Focus**: Targeted at *experienced* professionals – showing salary ranges and mission statements rather than just job titles.

---

### 3. Trusted Verification Layer

The UI explicitly highlights "Trust Signals" across the platform to solve the impersonation and fraud issues.

- **Personal Verification**: A distinct checkmark next to names that, when hovered, explains the verification level (Liveness Check, Identity Document).
- **Company Legitimacy**: Company pages feature a "Business Registry Verified" badge, linking to official records where applicable.
- **Event Escrow**: Paid events show an "Escrow Protected" badge, reassuring users that funds are held until event completion.

---

### 4. B2B & Opportunity Discovery

A dedicated layout for non-social interactions:
- **Project Boards**: A clean, list-based view for company-to-company project bidding.
- **Investment Hub**: Founders see an AI-curated list of verified investors, and vice versa, with direct, gated communication channels.

---

### 5. UI Mockup Previews (Implementation Idea)

- **Navigation**: Top-bar centric for accessibility, with a secondary "Quick Actions" sidebar for AI suggestions and Referral tracking.
- **Dashboard**: A "Mission Control" feel when managing ads or events – using data visualizations (clean line charts/bar graphs) to show reach and engagement.

---

## UX Patterns

### Banners

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 GSD ► STATUS MESSAGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

### "Next Up" Format

```
───────────────────────────────────────────────────────

▶ NEXT

/command — description

───────────────────────────────────────────────────────
```

### Decision Gates

When user input needed:
```
⚠️ DECISION REQUIRED

Option A: {description}
Option B: {description}

Which do you prefer?
```

---

## Summary: Core Meta-Patterns

1. **Plans are prompts** — PLAN.md is read and executed directly
2. **Fresh context for execution** — Each plan runs in clean context
3. **STATE.md is memory** — Everything important persists there
4. **Verify before done** — No "trust me, it works"
5. **Aggressive atomicity** — Small tasks, atomic commits
6. **No enterprise theater** — Solo dev + AI workflow only
