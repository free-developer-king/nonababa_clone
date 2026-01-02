import { NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"

const openai = new OpenAI({
  baseURL: process.env.OPENROUTER_BASE_URL || "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001",
    "X-Title": "Nano Banana - AI Image Editor",
  },
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { image, prompt } = body

    if (!image || !prompt) {
      return NextResponse.json(
        { error: "Missing required fields: image and prompt" },
        { status: 400 }
      )
    }

    // Validate image size (base64 string should be reasonable)
    if (image.length > 20 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Image size exceeds 20MB limit" },
        { status: 400 }
      )
    }

    // Call OpenRouter API with Gemini 2.5 Flash Image model
    const completion = await openai.chat.completions.create({
      model: process.env.OPENROUTER_MODEL || "google/gemini-2.5-flash-image",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: prompt,
            },
            {
              type: "image_url",
              image_url: {
                url: image,
              },
            },
          ],
        },
      ],
    })

    // Log the complete response for debugging
    console.log("API Response:", JSON.stringify(completion, null, 2))

    // Extract the generated image or text response
    const message = completion.choices[0].message

    // Check if response contains images in the message.images array
    let imageUrl = null
    if ((message as any).images && Array.isArray((message as any).images)) {
      for (const image of (message as any).images) {
        if (image.type === "image_url" && image.image_url?.url) {
          imageUrl = image.image_url.url
          break
        }
      }
    }

    // Check if the response contains an image or text
    let result = {
      content: message.content || "",
      imageUrl: imageUrl,
      model: completion.model,
      usage: completion.usage,
    }

    console.log("Result being sent to client:", JSON.stringify(result, null, 2))

    return NextResponse.json(result)
  } catch (error: any) {
    console.error("Error generating image:", error)
    return NextResponse.json(
      {
        error: "Failed to generate image",
        details: error.message || "Unknown error",
      },
      { status: 500 }
    )
  }
}
