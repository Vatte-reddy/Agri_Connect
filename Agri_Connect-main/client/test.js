const key = "AIzaSyCebibQHSRj74RhcyccvVXIDKTokAD6y4U";

async function test(model) {
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: "Hello" }] }]
      }),
    });
    const json = await res.json();
    console.log(`Model ${model}:`, json);
  } catch (e) {
    console.error(e);
  }
}

test("gemini-1.5-flash");
test("gemini-2.5-flash");
test("gemini-2.0-flash");
