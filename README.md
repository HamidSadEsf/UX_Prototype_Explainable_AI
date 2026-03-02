# Case Study: Intelligent UX Prototype for Explainable AI (XAI) in FinTech

**An "AI Copilot" dashboard that mitigates automation bias and captures continuous operator feedback for Anti-Money Laundering (AML) queue reviews.**

---

## 1. The Problem & The Hypothesis

**The Pain Point: Automation Bias in High-Stakes Environments**
In FinTech Operations, L1 support agents review thousands of automatically flagged transactions. When an AI system flags a transaction as fraudulent with a high degree of certainty, human operators tend to fall into "Automation Bias"—blindly accepting the AI's recommendation to optimize their Time-to-Resolution (TTR) without independently verifying the context. 

If the AI produces a "false positive," taking immediate action (like blocking a legitimate business account) leads to severe customer churn and brand damage.

**The Hypothesis:** 
By replacing binary AI directives with **Calibrated Confidence** (probabilistic scores) and introducing **Progressive Disclosure** (mandatory verification guardrails), we can force a cognitive break in the operator's autopilot workflow. This friction will reduce automation bias, increase the accuracy of final decisions, and capture essential human feedback to retrain the underlying model.

---

## 2. Metrics & Impact 

For this product initiative, success is measured by the quality of the human-AI collaboration rather than just raw throughput.

*   **Primary Metric (Quality): Override Capture Rate.** The percentage of times a human operator successfully identifies and overrides a "False Positive" AI flag, accompanied by structured rationale data.
*   **Secondary Metric (Efficiency): Time-to-Resolution (TTR).** While introducing "friction" typically increases TTR initially, the goal is to keep average handling time within 15% of the baseline by providing highly readable Data Traceability.
*   **Guardrail Metric (Risk): Escalation Accuracy.** Reduction in the number of incorrectly escalated tickets sent to L2 review, saving higher-tier engineering hours.

---

## 3. The Solution & UX Architecture

The prototype is a static frontend utilizing Tailwind CSS and Vanilla JS to simulate a fully interactive AML review dashboard.

*   **The Split-Panel Design (Separation of Concerns):** The UI is strictly divided. The Left Panel (Light Mode) represents the objective "Customer Context" (e.g., facts, history, transaction logs). The Right Panel (Dark Mode) represents the subjective "AI Detection Engine" (e.g., probabilistic inferences and confidence scores). This visual dichotomy prevents operators from confusing AI assumptions with hard facts.
*   **Calibrated Confidence:** Instead of a glaring red "Fraud Detected" alert, the AI presents an amber-colored "88% Confidence" badge. This visually cues the operator that the AI is making an *educated guess*, not asserting absolute truth.
*   **Data Traceability:** The AI cites specific reasons for its flag (e.g., "IP Address mismatch"). To make this actionable, these exact data points (Location: Moscow, RU; IP: 192.168.1.104) are injected inline within the factual left panel, allowing the human to visually cross-reference and verify the AI's claim.

### Visual Proof

**1. Data Traceability & AI Analysis UI:**
![Data Traceability & AI Analysis UI](assets/v2_feedback_loop.png)

**2. Interactive Verification Flow (Video Demo):**
![Verification Flow Recording](assets/demo_video.webp)

---

## 4. Risk, Compliance & The AI Feedback Loop

To directly counter Automation Bias and adhere to financial compliance standards, we implemented two critical workflows directly into the interactive DOM logic:

*   **The Progressive Disclosure Guardrail:**
    Action buttons ("Unblock Account", "Confirm & Escalate") are strictly disabled by default. The operator cannot proceed until they check a box confirming: *"I have manually reviewed the transaction logs and evaluate this AI decision contextually."* This micro-interaction serves as a compliance audit trail and breaks the operator's muscle memory.
*   **The Override Context Loop (Closing the AI Learning Gap):**
    If the human overrides the AI's recommendation (by choosing to "Unblock Account" despite an 88% risk score), the system intercepts the click. Before finalizing the action, it surfaces an inline form requiring an override rationale (e.g., "Verified Travel Pattern", "Customer Provided Proof"). This ensures every human override generates cleanly structured, categorized data perfectly suited for retraining the machine learning model.

---

### Technical Implementation

This is a static prototype built for rapid iteration and user testing.
*   **Stack:** HTML5, Tailwind CSS (via CDN), Vanilla JavaScript, Lucide Icons.
*   **Structure:** 
    *   `/src/index.html`: Main responsive dashboard layout.
    *   `/src/js/app.js`: Ingests a mock JSON AI payload, populates the DOM with data traceability elements, and handles the state transitions for the mandatory checkboxes and feedback loop UI.
