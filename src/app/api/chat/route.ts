import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import knowledgeBase from '@/data/knowledge-base.json';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: 'OpenAI API key not configured' }, { status: 500 });
    }

    // Create a context about Ganesh from the knowledge base
    const context = `
You are a helpful assistant that can only answer questions about Ganesh Pilli, a software developer. 
Here is the information about Ganesh:

Name: ${knowledgeBase.bio.name}
Title: ${knowledgeBase.bio.title}
Summary: ${knowledgeBase.bio.summary}
Location: ${knowledgeBase.bio.location}
Experience: ${knowledgeBase.bio.experience}

Skills:
Frontend: ${knowledgeBase.skills.frontend.join(', ')}
Backend: ${knowledgeBase.skills.backend.join(', ')}
Tools: ${knowledgeBase.skills.tools.join(', ')}

Projects:
${knowledgeBase.projects.map(project => 
  `- ${project.name}: ${project.description} (Technologies: ${project.technologies.join(', ')})`
).join('\n')}

Contact:
Email: ${knowledgeBase.contact.email}
GitHub: ${knowledgeBase.contact.github}
LinkedIn: ${knowledgeBase.contact.linkedin}

Interests: ${knowledgeBase.interests.join(', ')}

IMPORTANT: You can ONLY answer questions about Ganesh Pilli. If someone asks about anything else, 
respond with: "Sorry, I can only answer questions about Ganesh Pilli. Please ask me about his skills, 
projects, experience, or background."

User question: ${message}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: context
        },
        {
          role: "user",
          content: message
        }
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    const response = completion.choices[0]?.message?.content || "Sorry, I couldn't process your request.";

    return NextResponse.json({ response });
  } catch (error) {
    console.error('OpenAI API error:', error);
    return NextResponse.json(
      { error: 'Failed to process chat message' },
      { status: 500 }
    );
  }
}
