import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { selectedRating, businessName } = await request.json();

    // The key is fetched safely on the server side — no 'NEXT_PUBLIC_' needed
   const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: "API key missing" }, { status: 500 });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `For a business named "${businessName}" with a rating of ${selectedRating}/5 stars, generate exactly 5 distinct, natural client reviews. Keep each review between 20 to 30 words. Each must be fully unique.`
                }
              ]
            }
          ],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 1.0, 
            responseSchema: {
              type: "OBJECT",
              properties: {
                r1: { type: "STRING" },
                r2: { type: "STRING" },
                r3: { type: "STRING" },
                r4: { type: "STRING" },
                r5: { type: "STRING" }
              },
              required: ["r1", "r2", "r3", "r4", "r5"]
            }
          }
        })
      }
    );

    if (!response.ok) {
      return NextResponse.json({ error: "Gemini failed" }, { status: response.status });
    }

    const data = await response.json();
    let contentText = data.candidates[0].content.parts[0].text.trim();

    if (contentText.startsWith("```")) {
      contentText = contentText.replace(/^```json\s*/i, "").replace(/```$/, "").trim();
    }

    const parsedData = JSON.parse(contentText);
    return NextResponse.json(parsedData);

  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}