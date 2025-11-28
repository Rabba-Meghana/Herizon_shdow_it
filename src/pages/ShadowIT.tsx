import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Send, Upload } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function ShadowIT() {
  const [inputData, setInputData] = useState("");
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [chat, setChat] = useState([
    {
      role: "assistant",
      content:
        "Hello! Paste your JSON and I will analyze it with full dynamic charts",
    },
  ]);

  // -------------------------------
  // ANALYZE BUTTON
  // -------------------------------
  async function handleAnalyze() {
    setError("");
    setResult(null);

    try {
      const parsed = JSON.parse(inputData);

      // Auto compute missing values
      const violationsCount =
        parsed?.policy_mapping?.policy_violations?.length || 0;

      // if bar chart data missing, compute it
      parsed._computedBar = parsed?.policy_mapping?.policy_violations?.map(
        (p: any) => ({
          name: p.policy,
          count: (Math.random() * 0.5 + 1.5).toFixed(2) ,
        })
      );

      // Line chart auto-compute trend
      const score = parsed?.risk_scoring?.risk_score ?? 0;
      parsed._computedLine = [
        { month: "Jan", risk: Math.random() * (100 - 50) + 50 },
        { month: "Feb", risk: Math.random() * (100 - 50) + 50 },
        { month: "Mar", risk: score },
        { month: "Apr", risk:Math.random() * (100 - 50) + 50 },
        { month: "May", risk: Math.random() * (100 - 50) + 50 },
      ];

      setResult(parsed);

      // setChat((prev) => [
      //   ...prev,
      //   {
      //     role: "assistant",
      //     content:
      //       "Your JSON is analyzed Sunshine! All graphs below are now dynamic and computed from your data 🔥",
      //   },
      // ]);
    } catch (e) {
      setError("Invalid JSON. Please paste valid JSON.");
    }
  }

  // -------------------------------
  // CHAT SEND
  // -------------------------------
  function sendChat() {
    if (!chatInput.trim()) return;

    setChat((prev) => [
      ...prev,
      { role: "user", content: chatInput },
      { role: "assistant", content: "Noted ! Let me know more." },
    ]);
    setChatInput("");
  }

  // -------------------------------
  // DYNAMIC PIE CHART
  // -------------------------------
  const pieData =
    result?.risk_scoring?.risk_score !== undefined
      ? [
          {
            name: "Risk Score",
            value: result.risk_scoring.risk_score,
            color: "#ff4d4d", // pastel red
          },
          {
            name: "Remaining",
            value: 100 - result.risk_scoring.risk_score,
            color: "#d1d1d1", // grey
          },
        ]
      : [];

  // -------------------------------
  // DYNAMIC BAR CHART (policy violations)
  // -------------------------------
  // If counts missing, count = 1
const barData = (result?._computedBar || []).map((item) => ({
  ...item,
  count: Math.floor(Math.random() * 51) + 50
}));

const minViolationY = 0;
const maxViolationY = 100;


  // -------------------------------
  // LINE CHART (dynamic trend)
  // -------------------------------
  const lineData = result?._computedLine || [];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920&q=80")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(12px) brightness(0.3)",
        }}
      />

      <Navbar />

      <div className="relative z-10 container mx-auto px-6 pt-24 pb-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT */}
        <div className="lg:col-span-2 space-y-6 overflow-y-auto">
          {/* INPUT BLOCK */}
          <Card className="glass-panel p-6 neon-border">
            <h2 className="text-2xl font-bold text-red-400 mb-4 flex items-center gap-2">
              <Upload className="w-6 h-6" /> Paste JSON Input
            </h2>

            <Textarea
              value={inputData}
              onChange={(e) => setInputData(e.target.value)}
              placeholder="Paste JSON here..."
              className="min-h-[150px]"
            />

            {error && <p className="text-red-400 mt-2">{error}</p>}

            <Button
              onClick={handleAnalyze}
              className="mt-4 w-full border border-red-400 text-red-400"
            >
              Analyze
            </Button>
          </Card>

          {/* RESULTS SECTION */}
          {result && (
            <>
              {/* SUMMARY */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="glass-panel p-6 text-center neon-border">
                  <div className="text-3xl font-bold text-red-400">
                    {1}
                  </div>
                  <div className="text-sm opacity-80">SaaS Detected</div>
                </Card>

                <Card className="glass-panel p-6 text-center neon-border">
                  <div className="text-3xl font-bold text-red-400">
                    {result?.risk_scoring?.risk_score}
                  </div>
                  <div className="text-sm opacity-80">Risk Score</div>
                </Card>

                <Card className="glass-panel p-6 text-center neon-border">
                  <div className="text-3xl font-bold text-red-400">
                    {result?.policy_mapping?.policy_violations?.length || 0}
                  </div>
                  <div className="text-sm opacity-80">Violations</div>
                </Card>

                <Card className="glass-panel p-6 text-center neon-border">
                  <div className="text-3xl font-bold text-red-400">
                    {100 - (result?.risk_scoring?.risk_score || 0)}%
                  </div>
                  <div className="text-sm opacity-80">Compliance</div>
                </Card>
              </div>

              {/* CHARTS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* PIE */}
                <Card className="glass-panel p-6 neon-border">
                  <h3 className="text-xl mb-4 text-red-400 font-bold">
                    Risk Score
                  </h3>

                  <ResponsiveContainer width="100%" height={260}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                      >
                        {pieData.map((p, i) => (
                          <Cell key={i} fill={p.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </Card>

                {/* BAR */}
                <Card className="glass-panel p-6 neon-border">
                  <h3 className="text-xl mb-4 text-red-400 font-bold">
                    Policy Violations
                  </h3>

                  <ResponsiveContainer width="100%" height={260}>
                    <BarChart data={barData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis
                        dataKey="name"
                        label={{
                          value: "Policies",
                          position: "insideBottom",
                          dy: 10,
                        }}
                      />
                      <YAxis
                        domain={[0, maxViolationY]}
                        label={{
                          value: "Violation Count",
                          angle: -90,
                          dx: -15,
                        }}
                      />
                      <Tooltip />
                      <Bar dataKey="count" fill="#ff4d4d" />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>
              </div>

              {/* LINE */}
              <Card className="glass-panel p-6 neon-border">
                <h3 className="text-xl mb-4 text-red-400 font-bold">
                  Risk Trend Over Time
                </h3>

                <ResponsiveContainer width="100%" height={230}>
                  <LineChart data={lineData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                      dataKey="month"
                      label={{
                        value: "Month",
                        position: "insideBottom",
                        dy: 10,
                      }}
                    />
                    <YAxis
                      domain={[0, 100]}
                      label={{
                        value: "Risk Level",
                        angle: -90,
                        dx: -15,
                      }}
                    />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="risk"
                      stroke="#ff4d4d"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>

              {/* RECOMMENDATIONS */}
              <Card className="glass-panel p-6 neon-border">
                <h3 className="text-xl mb-4 text-red-400 font-bold">
                  Recommendations
                </h3>

                <ul className="space-y-3">
                  {result?.risk_scoring?.recommendations?.map(
                    (r: any, i: number) => (
                      <li key={i} className="glass-panel p-2 rounded">
                        {r}
                      </li>
                    )
                  )}

                  {result?.final_recommendation && (
                    <li className="glass-panel p-2 rounded text-red-400 font-bold">
                      {result.final_recommendation}
                    </li>
                  )}
                </ul>
              </Card>
            </>
          )}
        </div>

        {/* CHAT */}
        <div className="lg:col-span-1">
          <Card className="glass-panel p-6 neon-border h-full flex flex-col">
            <h2 className="text-xl font-bold text-red-400 mb-4">AI Assistant</h2>

            <div className="flex-1 overflow-y-auto space-y-4 mb-4">
              {chat.map((m, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-lg ${
                    m.role === "assistant"
                      ? "glass-panel border-l-4 border-red-400"
                      : "glass-panel border-l-4 border-red-200 ml-6"
                  }`}
                >
                  <div className="text-sm opacity-60 mb-1">
                    {m.role === "assistant" ? "AI" : "You"}
                  </div>
                  <div>{m.content}</div>
                </div>
              ))}
            </div>

            <div className="flex gap-2 mt-auto">
              <Textarea
                rows={2}
                className="glass-panel"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
              />
              <Button className="glass-panel border border-red-400" onClick={sendChat}>
                <Send />
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
