import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const { imageUrl, department, category } = await request.json()

    if (!imageUrl || !department || !category) {
      return NextResponse.json(
        { error: 'Missing required fields: imageUrl, department, category' },
        { status: 400 }
      )
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured' },
        { status: 500 }
      )
    }

    const prompt = `Analyze this garment image and provide detailed costing information.

Garment Details:
- Department: ${department}
- Category: ${category}

Please analyze the image and provide:
1. Material type identification
2. Complexity assessment
3. Labor requirements
4. Estimated material cost per unit
5. Estimated labor cost per unit
6. Overhead considerations
7. Total cost per unit

Format your response as JSON with the following structure:
{
  "materialType": "identified material",
  "complexity": "low/medium/high",
  "materialCost": number,
  "laborCost": number,
  "overhead": number,
  "totalCost": number,
  "analysis": "detailed explanation of your assessment"
}

Base your estimates on current market rates and the visual complexity of the garment.`

    const response = await openai.chat.completions.create({
      model: "gpt-4-vision-preview",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: prompt
            },
            {
              type: "image_url",
              image_url: {
                url: imageUrl
              }
            }
          ]
        }
      ],
      max_tokens: 1000,
    })

    const content = response.choices[0]?.message?.content
    if (!content) {
      throw new Error('No response from OpenAI')
    }

    // Try to parse JSON from the response
    let parsedResponse
    try {
      // Extract JSON from the response (it might be wrapped in markdown)
      const jsonMatch = content.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        parsedResponse = JSON.parse(jsonMatch[0])
      } else {
        throw new Error('No JSON found in response')
      }
    } catch (parseError) {
      // If parsing fails, return the raw response
      return NextResponse.json({
        success: true,
        rawResponse: content,
        parsed: false
      })
    }

    return NextResponse.json({
      success: true,
      data: parsedResponse,
      parsed: true
    })

  } catch (error) {
    console.error('Error analyzing garment:', error)
    return NextResponse.json(
      { error: 'Failed to analyze garment image' },
      { status: 500 }
    )
  }
}
