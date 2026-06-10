// import OpenAI from "openai";

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY!,
// });

// export async function POST(req: Request) {
//   try {
//     const { input } = await req.json();

//     const response = await client.chat.completions.create({
//       model: "gpt-4o-mini",
//       messages: [
//         {
//           role: "system",
//           content: `
// You are a jazz piano exercise generator.

// Return ONLY valid JSON in this format:

// {
//   "title": string,
//   "notes": string,
//   "abcNotation": string
// }

// Rules:
// - abcNotation must be valid ABCJS notation
// - Focus on playable jazz piano voicings
// - Keep it concise and practical
// - No markdown, no explanation outside JSON
//           `,
//         },
//         {
//           role: "user",
//           content: input,
//         },
//       ],
//       temperature: 0.7,
//     });

//     const text = response.choices[0].message.content;

//     return Response.json(JSON.parse(text || "{}"));
//   } catch (err: any) {
//     return Response.json(
//       { error: "Generation failed", details: err.message },
//       { status: 500 }
//     );
//   }
// }

// import OpenAI from "openai";

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// export async function POST(req: Request) {
//   try {
//     const { input } = await req.json();

//     if (!process.env.OPENAI_API_KEY) {
//       throw new Error("Missing OPENAI_API_KEY in .env.local");
//     }

//     const response = await client.chat.completions.create({
//       model: "gpt-4o-mini",
//       messages: [
//         {
//           role: "system",
//           content: `
// You are a jazz piano exercise generator.

// Return ONLY valid JSON in this format:
// {
//   "title": string,
//   "notes": string,
//   "abcNotation": string
// }

// No markdown. No explanation. Only JSON.
//           `,
//         },
//         {
//           role: "user",
//           content: input || "Create a simple jazz exercise",
//         },
//       ],
//       temperature: 0.7,
//     });

//     const text = response.choices[0]?.message?.content;

//     if (!text) {
//       throw new Error("Empty response from OpenAI");
//     }

//     console.log("RAW OPENAI OUTPUT:", text); // 🔍 important debug

//     let parsed;
//     try {
//       parsed = JSON.parse(text);
//     } catch (e) {
//       console.error("JSON PARSE FAILED:", text);
//       throw new Error("Model did not return valid JSON");
//     }

//     return Response.json(parsed);
//   } catch (err: any) {
//     console.error("API ERROR:", err);

//     return Response.json(
//       {
//         error: err.message || "Unknown error",
//       },
//       { status: 500 }
//     );
//   }
// }

// export async function POST(req: Request) {
//   const { input } = await req.json();

//   return Response.json({
//     title: "Mock ii-V-I Exercise in C Major",
//     notes: "Practice rootless voicings with smooth voice leading.",
//     abcNotation: "C D E F | G A B c |"
//   });
// }

import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { input } = await req.json();

    if (!process.env.GROQ_API_KEY) {
      throw new Error("Missing GROQ_API_KEY in .env.local");
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: `
You are a jazz piano practice generator.

Return ONLY valid JSON:

{
  "title": string,
  "notes": string,
  "abcNotation": string
}

Rules:
- abcNotation must be valid ABC notation (ABCJS compatible)
- Keep it practical for piano practice
- No markdown, no explanation, ONLY JSON
          `,
        },
        {
          role: "user",
          content: input || "Create a simple jazz exercise in C major",
        },
      ],
      temperature: 0.7,
    });

    const text = completion.choices[0]?.message?.content;

    if (!text) {
      throw new Error("Empty response from Groq");
    }

    console.log("RAW GROQ OUTPUT:", text);

    let parsed;

    try {
      parsed = JSON.parse(text);
    } catch (e) {
      console.error("JSON PARSE FAILED:", text);
      throw new Error("Groq did not return valid JSON");
    }

    return Response.json(parsed);
  } catch (err: any) {
    console.error("API ERROR:", err);

    return Response.json(
      {
        error: err.message || "Unknown error",
      },
      { status: 500 }
    );
  }
}