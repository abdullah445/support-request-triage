import { useState } from "react";

const EXAMPLES = [
  "Our WooCommerce checkout payment is failing with Stripe",
  "The website is down with a critical error",
  "Please migrate my site to a new host",
];

export default function App() {
  const [message, setMessage] = useState(EXAMPLES[0]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      const response = await fetch("/api/triage", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Triage failed");
      setResult(data);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main>
      <h1>Support request triage</h1>
      <p>Turn a messy client request into a category, priority, owner and next steps.</p>
      <form onSubmit={submit}>
        <label htmlFor="message">Support request</label>
        <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} rows={5} />
        <button type="submit">Triage request</button>
      </form>
      <div>{EXAMPLES.map((example) => <button key={example} onClick={() => setMessage(example)}>{example}</button>)}</div>
      {error && <p role="alert">{error}</p>}
      {result && (
        <section aria-live="polite">
          <h2>{result.category} · {result.priority} priority</h2>
          <p>Owner: {result.owner} · Confidence: {Math.round(result.confidence * 100)}%</p>
          <ol>{result.nextSteps.map((step) => <li key={step}>{step}</li>)}</ol>
        </section>
      )}
    </main>
  );
}
