# 🤖 CareerForge - AI Agents Documentation

เอกสารนี้อธิบายสถาปัตยกรรม บทบาท และการจัดการ AI (Artificial Intelligence) ภายในแพลตฟอร์ม CareerForge (AI-Powered Candidate Assessment and Development Platform)

## 🏗️ 1. AI Architecture & Fallback Strategy (Anti-SPOF)

เพื่อป้องกันปัญหาระบบล่ม (Single Point of Failure) และรับมือกับข้อจำกัดด้าน Rate Limit ระบบของพวกเราออกแบบสถาปัตยกรรม AI เป็นแบบ **5-Tier Ultimate Fallback (ป้อมปราการเหล็ก 5 ชั้น)** ที่สับเปลี่ยนผู้ให้บริการอัตโนมัติ (Multi-Provider Router):

1. **Primary Agent:** `Gemini API` (Model: `gemini-3.1-flash-lite`) - รับหน้าที่หลักยิงตรงผ่าน Google AI Studio เนื่องจากเสถียร ความเร็วสูง และโควตาใช้งานฟรีที่ค่อนข้างมาก
2. **Fallback 1:** `Groq API` (Model: `qwen-3.8-27b`) - โมเดลที่รันบนชิป LPU ของ Groq เพื่อการประมวลผลความเร็วสูง มี Regex หลังบ้านคอยตัดแท็ก `<think>...</think>` (Reasoning CoT) ทิ้ง เพื่อรักษารูปแบบ JSON ไม่ให้พัง
3. **Fallback 2:** `Groq API` (Model: `gpt-oss-120b`) - โมเดลขนาด 120B ที่ฉลาดลึก รันบน Groq โควตาเยอะ
4. **Fallback 3:** `Groq API` (Model: `groq/compound`) - Groq Compound เป็นโมเดลพิเศษของทาง Groq ที่ออกแบบมาเพื่อการประเมินผลโดยเฉพาะ โดยจะรวบรวมผลลัพธ์จากโมเดลหลายตัวมาวิเคราะห์และสรุปผล
5. **Last Resort:** `Mock Response` - หาก API ทุกค่ายขัดข้องพร้อมกันหมด ระบบจะทำการคืนค่า JSON จำลอง (Graceful Degradation) เพื่อให้หน้าเว็บ UI (Next.js) ทำงานต่อไปได้สวยๆ โดยไม่มีอาการ Crash หรือจอขาว

## 🎭 2. AI Personas & Core Roles

AI ในระบบ CareerForge ถูกแบ่งบทบาทการทำงาน (Agents) ออกเป็น 3 หน้าที่หลัก เพื่อให้สอดคล้องกับ User Journey:

### Agent 1: The Matchmaker (ผู้ช่วยจับคู่งาน)

- **หน้าที่:** วิเคราะห์ทักษะ (Skills) จากเรซูเม่ของผู้ใช้ แล้วนำไปจับคู่กับตำแหน่งงาน 30 อาชีพมาตรฐาน (Master Data) ในฐานข้อมูล
- **Input:** `User Skills (Array)` + `Jobs Master Data`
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

- **Structured Output:** AI ทุกตัวในระบบจะถูก Prompt บังคับให้ส่งผลลัพธ์กลับมาเป็นโครงสร้าง **JSON Format** เท่านั้น
- **Zod Validation:** ก่อนที่ระบบจะนำผลลัพธ์จาก AI ไปบันทึกลงฐานข้อมูล (ฟิลด์ประเภท `JSONB` ใน Supabase) ข้อมูลทั้งหมดจะถูกตรวจทานโครงสร้าง (Validate) ด้วยไลบรารี **Zod** เพื่อให้มั่นใจว่าแอปพลิเคชันจะไม่พังจากโครงสร้างข้อมูลที่ไม่สมบูรณ์

---

_Document updated for CareerForge Multi-Provider Router Setup._
