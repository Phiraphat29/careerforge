import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getHintResponse } from "@/services/ai/router";

export async function POST(req: Request) {
  try {
    const { question } = await req.json();

    if (!question) {
      return NextResponse.json({ error: "Missing current question" }, { status: 400 });
    }

    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get User Resume Skills
    const { data: resume } = await supabase
      .from("resumes")
      .select("skills")
      .eq("user_id", user.id)
      .maybeSingle();

    const skillsArray = resume?.skills 
      ? (Array.isArray(resume.skills) ? resume.skills : JSON.parse(resume.skills as string))
      : [];
    const skillsString = skillsArray.join(", ");

    // Call AI (Agent 4: Hint Giver)
    const aiResponse = await getHintResponse(question, skillsString);

    return NextResponse.json({
      success: true,
      hint: aiResponse.hint
    });

  } catch (error) {
    console.error("Interview Hint API failed:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal Server Error" },
      { status: 500 }
    );
  }
}
