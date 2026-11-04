import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getMatchmakerRecommendations } from "@/services/ai/router";

export async function GET() {
  try {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data: resume, error: resumeError } = await supabase
      .from("resumes")
      .select("skills")
      .eq("user_id", user.id)
      .maybeSingle();

    if (resumeError || !resume || !resume.skills) {
      return NextResponse.json(
        { error: "Resume skills not found. Please complete Onboarding first." },
        { status: 404 }
      );
    }

    const userSkills: string[] = Array.isArray(resume.skills) 
      ? resume.skills 
      : JSON.parse((resume.skills as string) || "[]");

    const { data: jobs, error: jobsError } = await supabase
      .from("jobs")
      .select("*")
      .is("user_id", null);

    if (jobsError || !jobs || jobs.length === 0) {
      return NextResponse.json({ error: "Master jobs data not found." }, { status: 500 });
    }

    const object = await getMatchmakerRecommendations(
      userSkills,
      jobs.map(j => ({
        id: j.job_id,
        title: j.title,
        required_skills: j.required_skills
      }))
    );

    const recommendedJobIds = new Set(
      object.recommendations.map((r: any) => r.job_id)
    );

    // Merge database job details with AI generated match metrics
    const enrichedRecommendations = object.recommendations
      .map((rec: any) => {
        const jobDetail = jobs.find((j) => j.job_id === rec.job_id);
        return {
          ...jobDetail,
          id: rec.job_id, // Map job_id to id for the frontend
          match_reason: rec.match_reason,
          match_percentage: rec.match_percentage,
        };
      })
      .sort((a: any, b: any) => b.match_percentage - a.match_percentage);

    // Remaining non-recommended master jobs (the other 27 occupations)
    const otherJobs = jobs
      .filter((j) => !recommendedJobIds.has(j.job_id))
      .map((j) => ({
        id: j.job_id,
        title: j.title,
        description: j.description,
        required_skills: j.required_skills,
      }));

    return NextResponse.json({
      success: true,
      recommendations: enrichedRecommendations,
      otherJobs,
    });

  } catch (error) {
    console.error("Matchmaking API failed:", error);
    return NextResponse.json({ error: error instanceof Error ? error.message : "Internal Server Error", details: String(error) }, { status: 500 });
  }
}
