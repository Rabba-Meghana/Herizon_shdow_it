export async function analyzeInput(userText) {
  const response = await fetch("http://localhost:5050/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ input: userText }),
  });

  return response.json();
}
