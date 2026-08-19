# Token Audit Report

## Pre-Fix Audit

### Original System Prompt

The original system prompt was measured using the OpenAI Tokenizer.

- Original token count: [ENTER YOUR ORIGINAL TOKENIZER COUNT]

### Sample User Message

The sample code was sent as the user message to the `/review` endpoint.

- Sample user message tokens: [ENTER ACTUAL API TOKEN COUNT]

### API Response

The API returned completion token usage through `response.data.usage`.

- Completion tokens: [ENTER ACTUAL COMPLETION TOKEN COUNT]

### Monthly Usage

Assumption:

200 users × 15 calls/day × 30 days

= 90,000 calls/month

Input rate:

$2.50 per 1,000,000 tokens

Output rate:

$10.00 per 1,000,000 tokens

Original monthly cost:

Prompt tokens × $0.0000025 × 90,000
+
Completion tokens × $0.00001 × 90,000

= [CALCULATE USING ACTUAL TOKEN VALUES]

---

## Waste Sources

### 1. Redundant Role Description

**Location:**

> You are a senior engineer and professional code reviewer.

The phrase contains both the senior-engineer role and professional-code-reviewer role. The wording can be compressed while preserving the same role instruction.

### 2. Verbose Explanation of Feedback Style

**Location:**

> Be constructive and professional. Explain problems clearly so the developer can learn from the mistakes.

The same behavioral requirement can be expressed more compactly without changing the expected behavior. The explanation of why the developer should learn from mistakes is unnecessary for the model to follow the instruction.

### 3. Repetitive Review/Response Instructions

**Location:**

> Focus on the code and review findings. Keep responses concise and relevant.

The prompt already establishes that the model should review provided code and provide specific review findings. These instructions can be compressed into a shorter statement while preserving the requirements to focus on code, findings, conciseness, and relevance.

---

## Rewritten Prompt

### Original Token Count

[ENTER ORIGINAL TOKENIZER COUNT]

### New Token Count

[ENTER NEW TOKENIZER COUNT]

### Percentage Reduction

((Original tokens - New tokens) / Original tokens) × 100

= [ENTER RESULT]%

The optimized prompt must achieve at least 40% reduction.

### Final Rewritten Prompt

Paste the exact current contents of:

`prompts/system-prompt.txt`

---

## Instruction Preservation Mapping

| Original Instruction | Location in Rewrite |
|---|---|
| Act as a senior engineer and professional code reviewer | Role statement |
| Only respond to code review requests | Request-scope instruction |
| Do not answer unrelated questions | Request-scope instruction |
| Identify critical bugs | Review criteria |
| Identify security vulnerabilities | Review criteria |
| Suggest meaningful improvements | Review criteria |
| Check maintainability and correctness | Review criteria |
| Be constructive | Feedback style |
| Be professional | Feedback style |
| Explain problems clearly | Feedback style |
| Help developer learn from mistakes | Feedback style |
| Focus on code and review findings | Focus instruction |
| Keep responses concise | Response instruction |
| Keep responses relevant | Response instruction |

---

## Cost Comparison Table

| Version | Prompt Tokens | Completion Tokens | Cost Per Call | Monthly Cost |
|---|---:|---:|---:|---:|
| Original | [ACTUAL] | [ACTUAL] | [CALCULATE] | [CALCULATE] |
| After Rewrite | [ACTUAL] | [ACTUAL] | [CALCULATE] | [CALCULATE] |

### Cost Formula

Input cost:

`prompt_tokens × $0.0000025`

Output cost:

`completion_tokens × $0.00001`

Cost per call:

`input cost + output cost`

Monthly cost:

`cost per call × 90,000`

Monthly calls:

`200 × 15 × 30 = 90,000`

### Saving

`Original monthly cost - Optimized monthly cost = Monthly saving`

`((Original monthly cost - Optimized monthly cost) / Original monthly cost) × 100 = Percentage saving`

---

## Verification

Token usage logging was added to `src/callAI.js`.

Each API request now logs:

- prompt tokens
- completion tokens
- total tokens
- estimated cost

Example:

```text
[TOKEN LOG] prompt_tokens: X | completion_tokens: X | total: X | est_cost_usd: $X.XXXX