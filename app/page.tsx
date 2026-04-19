"use client";
import { useState } from "react";

export default function BodyDysmorphiaPage() {
  const [concern, setConcern] = useState("");
  const [trigger, setTrigger] = useState("");
  const [cardFocus, setCardFocus] = useState("grounding");
  const [cards, setCards] = useState<{ content: string; focus: string }[]>([]);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"generate" | "realityCheck">("generate");

  const callGenerate = async (action: string) => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, concern, trigger, cardFocus }),
      });
      const data = await res.json();
      setResult(data.result || data.error);
    } catch {
      setResult("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  const saveCard = () => {
    if (result) setCards(prev => [...prev, { content: result!, focus: cardFocus }]);
  };

  const RESOURCES = [
    { name: "BDD Foundation", url: "https://bddfoundation.org" },
    { name: "International OCD Foundation BDD", url: "https://iocdf.org/expert-opinions/bdd/" },
    { name: "SAMHSA Helpline", url: "tel:1-800-662-4357" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <div className="text-5xl mb-4">💜</div>
          <h1 className="text-3xl font-bold text-white mb-2">BDD Coping Card Generator</h1>
          <p className="text-gray-400">Evidence-based coping cards for Body Dysmorphic Disorder</p>
        </div>

        {/* Disclaimer */}
        <div className="bg-rose-900/30 border border-rose-700/50 rounded-xl p-4 mb-6">
          <p className="text-rose-200 text-sm">
            <strong>Important:</strong> This tool is not a replacement for professional therapy. If you're in distress, please reach out to a mental health professional. BDD is treatable with CBT and SSRIs.
          </p>
        </div>

        {/* Concern Input */}
        <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-semibold text-rose-300 mb-4">Tell Us About Your Experience</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Your specific appearance concern</label>
              <input
                value={concern}
                onChange={e => setConcern(e.target.value)}
                placeholder="e.g., My nose looks distorted in mirrors, my skin..."
                className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-white placeholder-gray-500"
              />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Trigger</label>
              <input
                value={trigger}
                onChange={e => setTrigger(e.target.value)}
                placeholder="e.g., Looking in mirrors, bright lights, photos..."
                className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-white placeholder-gray-500"
              />
            </div>
          </div>
        </div>

        {/* Mode Selector */}
        <div className="flex gap-3 mb-6">
          {[
            { key: "generate", label: "🃏 Generate Coping Card" },
            { key: "realityCheck", label: "🔍 Reality Check Exercise" },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => { setMode(tab.key as "generate" | "realityCheck"); setResult(null); }}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                mode === tab.key ? "bg-rose-600 text-white" : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {mode === "generate" && (
          <div className="mb-4">
            <label className="text-sm text-gray-400 mb-2 block">Card Focus</label>
            <div className="flex gap-2 mb-4">
              {["grounding", "affirmation", "realityCheck", "selfCompassion"].map(f => (
                <button key={f} onClick={() => setCardFocus(f)}
                  className={`px-3 py-1 rounded-lg text-sm ${cardFocus === f ? "bg-rose-600 text-white" : "bg-gray-700 text-gray-300"}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={() => callGenerate(mode)}
          disabled={loading || (!concern.trim() && mode === "realityCheck")}
          className="bg-rose-600 hover:bg-rose-500 disabled:bg-rose-900 text-white px-8 py-3 rounded-xl font-medium transition-colors mb-4"
        >
          {loading ? "Generating..." : mode === "generate" ? "🃏 Generate Coping Card" : "🔍 Start Reality Check"}
        </button>

        {result && (
          <div className="bg-gray-800/80 border border-rose-500/30 rounded-2xl p-6 mb-6">
            <div className="text-sm text-rose-400 font-semibold mb-3">Your Coping Card</div>
            <div className="text-gray-200 whitespace-pre-wrap leading-relaxed">{result}</div>
            {mode === "generate" && (
              <button onClick={saveCard}
                className="mt-4 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                💾 Save to My Deck
              </button>
            )}
          </div>
        )}

        {/* Saved Cards */}
        {cards.length > 0 && (
          <div className="mb-6">
            <h3 className="text-white font-semibold mb-3">📚 My Coping Card Deck</h3>
            <div className="grid grid-cols-1 gap-3">
              {cards.map((card, i) => (
                <div key={i} className="bg-gray-800/60 border border-gray-700 rounded-xl p-4">
                  <div className="text-xs text-rose-400 mb-1">Focus: {card.focus}</div>
                  <div className="text-gray-300 text-sm whitespace-pre-wrap">{card.content}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Resources */}
        <div className="bg-gray-800/40 border border-gray-700 rounded-xl p-5">
          <h3 className="text-white font-semibold mb-3">🩺 Professional Resources</h3>
          <div className="space-y-2">
            {RESOURCES.map(r => (
              <a key={r.name} href={r.url} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 text-cyan-300 hover:text-white text-sm transition-colors">
                → {r.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
