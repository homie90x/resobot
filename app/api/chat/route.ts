import { NextResponse } from "next/server";
import { GoogleGenAI, Type, FunctionDeclaration } from "@google/genai";
import {
  DriveProjectUnavailableError,
  searchDriveFiles,
} from "@/lib/googleDrive";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Define the Drive Search Tool Declaration for Gemini
const driveSearchTool: FunctionDeclaration = {
  name: "searchDriveFiles",
  description:
    "Searches Google Drive file names and contents for matching files, templates, flyers, or documents.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      query: {
        type: Type.STRING,
        description: "The search keyword or document name (e.g., 'Flyer Template', 'RA Application', 'Floor Program')",
      },
    },
    required: ["query"],
  },
};

export async function POST(req: Request) {
  try {
    const body: unknown = await req.json();
    if (
      !body ||
      typeof body !== "object" ||
      !("message" in body) ||
      typeof body.message !== "string" ||
      !body.message.trim()
    ) {
      return NextResponse.json({ error: "A message is required." }, { status: 400 });
    }
    const message = body.message.trim();

    const systemInstruction = `You are Udesign, the operational assistant for UMN Morris ResLife. 
    You help officers and marketing interns locate office documents, flyers, and templates. 
    When a user asks to find, search for, locate, or retrieve something in Google Drive, always call searchDriveFiles before answering. Only report files returned by the tool; if no files match, say that no matching files were found.
    When answering design requests, remind interns to use Primary Maroon (#7A0019) and Gold (#FFCC33).`;

    // 1. Initial request to Gemini with tool definitions
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: message,
      config: {
        systemInstruction,
        tools: [{ functionDeclarations: [driveSearchTool] }],
      },
    });

    // 2. Check if Gemini requested to call a tool
    const driveSearchCall = response.functionCalls?.find(
      (call) => call.name === "searchDriveFiles",
    );

    if (driveSearchCall) {
      const query = driveSearchCall.args?.query;
      if (typeof query !== "string" || !query.trim()) {
        throw new Error("Gemini returned an invalid Google Drive search query.");
      }
      const modelParts = response.candidates?.[0]?.content?.parts ?? [];

      // Execute Google Drive search
      const driveResults = await searchDriveFiles(query);

      // 3. Send search results back to Gemini to format the final user response
      const secondResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          { role: "user", parts: [{ text: message }] },
          { role: "model", parts: modelParts },
          {
            role: "user",
            parts: [
              {
                functionResponse: {
                  name: "searchDriveFiles",
                  response: { results: driveResults },
                },
              },
            ],
          },
        ],
        config: { systemInstruction },
      });

      return NextResponse.json({
        reply: secondResponse.text,
        files: driveResults,
      });
    }

    // Standard conversational reply if no tools were called
    return NextResponse.json({
      reply: response.text,
      files: [],
    });
  } catch (error) {
    console.error("Chat API Error:", error);
    if (error instanceof DriveProjectUnavailableError) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }
    return NextResponse.json(
      { error: "Unable to process your request right now. Please try again." },
      { status: 500 },
    );
  }
}