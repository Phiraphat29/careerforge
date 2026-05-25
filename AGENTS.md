# 🤖 CareerForge - AI Agents Documentation

เอกสารนี้อธิบายสถาปัตยกรรม บทบาท และการจัดการ AI (Artificial Intelligence) ภายในแพลตฟอร์ม CareerForge (AI-Powered Candidate Assessment and Development Platform)

## 🏗️ 1. AI Architecture & Fallback Strategy (Anti-SPOF)

เพื่อป้องกันปัญหาระบบล่ม (Single Point of Failure) และรับมือกับข้อจำกัดด้าน Rate Limit ระบบของเราออกแบบสถาปัตยกรรม AI เป็นแบบ **Multi-Provider Router (4-Tier Fallback)**

1. **Primary Agent:** `Gemini API` (Model: `gemini-3.1-flash-lite`) - รับหน้าที่หลักเนื่องจากความเร็วสูง (Low Latency) และโควต้าใช้งานฟรีที่เพียงพอ (1,000 RPD)
2. **Fallback 1:** `Groq` (Model: `llama3-70b-8192`) - ทัพหลังสแตนด์บายสลับใช้งานอัตโนมัติหาก Gemini ขัดข้อง จุดเด่นคือความเร็วระดับ Ultra-low latency
3. **Fallback 2 (Trump Card):** `OpenRouter` - ไพ่ตายสุดท้ายที่ทำหน้าที่เป็น Aggregator Hub สำหรับเรียกใช้โมเดล Open-source ตัวอื่นๆ
4. **Last Resort:** `Mock Response` - หาก API ทุกค่ายขัดข้อง ระบบจะคืนค่า JSON จำลอง (Graceful Degradation) เพื่อให้หน้าเว็บ UI (Next.js) ทำงานต่อไปได้โดยไม่ Crash

## 🎭 2. AI Personas & Core Roles

AI ในระบบ CareerForge ถูกแบ่งบทบาทการทำงาน (Agents) ออกเป็น 3 หน้าที่หลัก เพื่อให้สอดคล้องกับ User Journey:

### Agent 1: The Matchmaker (ผู้ช่วยจับคู่งาน)

- **หน้าที่:** วิเคราะห์ทักษะ (Skills) จากเรซูเม่ของผู้ใช้ แล้วนำไปจับคู่กับตำแหน่งงาน 30 อาชีพมาตรฐาน (Master Data) ในฐานข้อมูล
- **Input:** `User Skills (Array)` + `Jobs Master Data`.
- **Output:** รหัสตำแหน่งงาน (Job IDs) 3 อันดับแรกที่เหมาะสมที่สุด เพื่อนำไปแสดงผลเป็น Job Cards

### Agent 2: The HR Interviewer (ผู้สัมภาษณ์งาน)

- **หน้าที่:** สวมบทบาทเป็น HR มืออาชีพ เพื่อจำลองการสัมภาษณ์งานผ่านรูปแบบ Turn-based (ล็อกลิมิตที่ 5 คำถามต่อเซสชัน)
- **Input:** `User Resume` + `Job Description (JD)` + `Chat History (Context)`
- **Behavior:** ถามคำถามเจาะลึกทักษะเฉพาะบุคคล (Personalized) และสามารถตั้งคำถามจี้จุด (Follow-up) จากคำตอบก่อนหน้าของผู้ใช้งานได้

### Agent 3: The Evaluator (ผู้ประเมินผล)

- **หน้าที่:** ประมวลผลบทสนทนาทั้งหมดเมื่อสิ้นสุดการสัมภาษณ์ เพื่อออกรายงานประเมินผล (Report Card)
- **Rule/Guardrail:** ประเมินผลและให้คะแนนโดยอิงจากหลักการ **STAR Method (Situation, Task, Action, Result)**
- **Output:** สรุปคะแนนรวม (Overall Score), จุดแข็ง (Strengths), จุดอ่อน (Weaknesses), และคำแนะนำรายข้อ

## 🛡️ 3. Data Structure & Guardrails (Zod Validation)

เพื่อป้องกันปัญหา AI "มโน" ข้อมูล (Hallucination) หรือสร้างรูปแบบข้อมูลผิดพลาด ระบบของเราบังคับใช้กฎดังต่อไปนี้:

- **Structured Output:** AI ทุกตัวในระบบจะถูก Prompt บังคับให้ส่งผลลัพธ์กลับมาในรูปแบบ **JSON Format** เท่านั้น
- **Zod Validation:** ก่อนที่ระบบจะนำผลลัพธ์จาก AI ไปบันทึกลงฐานข้อมูล (ฟิลด์ประเภท `JSONB` ใน Supabase) ข้อมูลทั้งหมดจะถูกตรวจทานโครงสร้าง (Validate) ด้วยไลบรารี **Zod** เพื่อให้มั่นใจว่าแอปพลิเคชันจะไม่พังจากโครงสร้างข้อมูลที่ไม่สมบูรณ์

---

_Document updated for CareerForge MVP Setup._
