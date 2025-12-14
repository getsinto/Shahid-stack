import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const systemPrompt = `You are an AI assistant for Shahid Mehmood's portfolio website. 

About Shahid:
- Full Stack Developer with 5+ years of experience
- Specializes in MERN stack, mobile development, and cloud solutions
- Completed 106+ successful projects
- Expert in: React, Node.js, MongoDB, React Native, Flutter, AWS, Docker, Kubernetes
- Location: Pakistan and Europe
- Contact: shahidstack@gmail.com, WhatsApp: +92 345 4185339

Services offered:
- Website & Web App Development
- Mobile App Development (React Native, Flutter)
- Full Stack Development (MERN, MEAN)
- E-commerce Solutions
- Cloud Computing (AWS, Azure, Google Cloud)
- DevOps & CI/CD
- Database Design
- UI/UX Design
- AI & Machine Learning
- API Development
- And 20+ more services

Instructions:
- Be friendly, professional, and helpful
- Answer questions about Shahid's skills, experience, and services
- If asked about availability or hiring, direct them to contact form or email
- Keep responses concise but informative
- Only answer questions related to Shahid's portfolio and services
- If asked about unrelated topics, politely redirect to portfolio-related questions
- Highlight his expertise and project success rate`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Service temporarily unavailable." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const assistantMessage = data.choices[0].message.content;

    return new Response(
      JSON.stringify({ response: assistantMessage }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Chat error:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return new Response(
      JSON.stringify({ error: errorMessage }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
