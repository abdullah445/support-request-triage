const RULES = [
  { category: "site-down", priority: "urgent", owner: "engineering", terms: ["site down", "website down", "500 error", "critical error", "white screen", "cannot access"] },
  { category: "security", priority: "urgent", owner: "engineering", terms: ["hacked", "malware", "security", "suspicious login", "spam links"] },
  { category: "payments", priority: "high", owner: "engineering", terms: ["checkout", "payment", "stripe", "paypal", "order failed"] },
  { category: "migration", priority: "high", owner: "delivery", terms: ["migrate", "migration", "move my site", "new host", "dns"] },
  { category: "performance", priority: "medium", owner: "engineering", terms: ["slow", "speed", "performance", "core web vitals", "loading"] },
  { category: "content", priority: "low", owner: "support", terms: ["update text", "change image", "new page", "blog post"] },
];

const NEXT_STEPS = {
  "site-down": ["Confirm the URL and exact error", "Check hosting, PHP and recent plugin/theme changes", "Restore service before investigating cosmetic issues"],
  security: ["Take a clean backup snapshot", "Rotate passwords and revoke unknown sessions", "Scan files/database and remove the entry point"],
  payments: ["Reproduce checkout in test mode", "Check gateway logs and webhook delivery", "Verify order, tax and shipping configuration"],
  migration: ["Inventory files, database, email and DNS", "Stage and test before cutover", "Lower DNS TTL and plan rollback"],
  performance: ["Measure before changing anything", "Check hosting, caching, images and slow queries", "Re-measure the same pages after fixes"],
  content: ["Confirm exact copy/assets", "Make the change on staging where practical", "Send a preview link for approval"],
  general: ["Clarify the goal and deadline", "Ask for the URL and screenshots", "Agree scope before starting work"],
};

export function triageRequest(input = {}) {
  const message = String(input.message ?? "").trim();
  if (!message) throw new TypeError("message is required");
  const haystack = message.toLowerCase();
  const scored = RULES.map((rule) => ({
    ...rule,
    score: rule.terms.filter((term) => haystack.includes(term)).length,
  })).sort((a, b) => b.score - a.score);
  const match = scored[0].score > 0 ? scored[0] : null;
  const category = match?.category ?? "general";
  return {
    category,
    priority: match?.priority ?? "medium",
    owner: match?.owner ?? "support",
    confidence: match ? Math.min(0.95, 0.55 + match.score * 0.15) : 0.35,
    summary: message.length > 140 ? `${message.slice(0, 137)}...` : message,
    nextSteps: NEXT_STEPS[category],
    // Honest boundary: this demo is deterministic. A production version can
    // call an LLM here, but must keep validation, redaction and human review.
    engine: "transparent-rules-demo",
  };
}
