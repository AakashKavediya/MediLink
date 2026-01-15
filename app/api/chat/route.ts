import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required and must be a string' },
        { status: 400 }
      );
    }

    const API_KEY = process.env.GEMINI_API_KEY;
    
    if (!API_KEY) {
      console.error('GEMINI_API_KEY is not configured in environment variables');
      return NextResponse.json(
        { 
          error: 'Server configuration error',
          fallback: "I apologize, but I'm having trouble connecting to the AI service right now. Please contact a medical professional directly for assistance."
        },
        { status: 500 }
      );
    }

    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `You are MedLink AI, an emergency medical assistant. Your role is to provide accurate, helpful medical guidance while emphasizing when to seek professional help.

Context: Medical emergency guidance system
User query: "${message}"

Please provide a helpful response with these guidelines:
1. Be clear and concise
2. Prioritize safety
3. Mention when professional medical help is needed
4. Provide actionable steps
5. Keep response under 150 words
6. Format with bullet points when helpful
7. Always end with a safety reminder about consulting professionals

Medical guidelines:`
                }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.2,
            topK: 40,
            topP: 0.8,
            maxOutputTokens: 500,
          },
          safetySettings: [
            {
              category: "HARM_CATEGORY_HARASSMENT",
              threshold: "BLOCK_NONE"
            },
            {
              category: "HARM_CATEGORY_HATE_SPEECH",
              threshold: "BLOCK_NONE"
            },
            {
              category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
              threshold: "BLOCK_NONE"
            },
            {
              category: "HARM_CATEGORY_DANGEROUS_CONTENT",
              threshold: "BLOCK_NONE"
            }
          ]
        })
      }
    );

    if (!geminiResponse.ok) {
      const errorText = await geminiResponse.text();
      console.error('Gemini API error:', geminiResponse.status, errorText);
      
      let fallbackMessage = "I apologize, but I'm having trouble connecting to the AI service right now. ";
      
      if (message.toLowerCase().includes('emergency') || message.toLowerCase().includes('help')) {
        fallbackMessage += "For immediate medical emergencies, please call emergency services at 112 or 102 for ambulance. Describe your location clearly and stay on the line.";
      } else if (message.toLowerCase().includes('hospital') || message.toLowerCase().includes('doctor')) {
        fallbackMessage += "To find the nearest hospital, you can use Google Maps or contact local health services. In case of serious symptoms, please seek immediate medical attention.";
      } else {
        fallbackMessage += "Please try again or contact a medical professional directly for assistance.";
      }
      
      return NextResponse.json({
        success: false,
        text: fallbackMessage,
        isFallback: true
      });
    }

    const data = await geminiResponse.json();
    
    if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
      return NextResponse.json({
        success: true,
        text: data.candidates[0].content.parts[0].text
      });
    } else {
      throw new Error('Invalid response structure from Gemini API');
    }

  } catch (error: any) {
    console.error('API route error:', error);
    
    return NextResponse.json({
      success: false,
      text: "I apologize, but I'm experiencing technical difficulties. For urgent medical concerns, please call emergency services directly. You can try again in a moment.",
      isFallback: true
    }, { status: 500 });
  }
}