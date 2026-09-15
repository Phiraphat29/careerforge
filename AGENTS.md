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

AI ในระบบ CareerForge ถูกแบ่งบทบาทการทำงาน (Agents) ออกเป็น 5 หน้าที่หลัก เพื่อให้สอดคล้องกับ User Journey:

### Agent 1: The Summary (ผู้เขียนคำโปรย/สรุปประวัติ)

- **หน้าที่:** สรุปประวัติย่อของผู้ใช้งานจากการกรอกข้อมูลในขั้นตอน Onboarding เพื่อสร้าง Professional Summary ให้ดูน่าดึงดูด
- **Input:** `Education`, `Skills`, `Experience`
- **Output:** ข้อความสรุปประวัติย่อ (Text) แบบกระชับและดึงดูดใจ เพื่อนำไปใช้เป็นส่วนเกริ่นนำในเรซูเม่

### Agent 2: The Matchmaker (ผู้ช่วยจับคู่งาน)

- **หน้าที่:** วิเคราะห์ทักษะ (Skills) จากเรซูเม่ของผู้ใช้ แล้วนำไปจับคู่กับตำแหน่งงาน 30 อาชีพมาตรฐาน (Master Data) ในฐานข้อมูล
- **Input:** `User Skills (Array)` + `Jobs Master Data`
- **Output:** รหัสตำแหน่งงาน (Job IDs) 3 อันดับแรกที่เหมาะสมที่สุด เพื่อนำไปแสดงผลเป็น Job Cards

### Agent 3: The HR Interviewer (ผู้สัมภาษณ์งาน)

- **หน้าที่:** สวมบทบาทเป็น HR มืออาชีพ เพื่อจำลองการสัมภาษณ์งานผ่านรูปแบบ Turn-based (ล็อกลิมิตที่ 5 คำถามต่อเซสชัน)
- **Input:** `User Resume` + `Job Description (JD)` + `Chat History (Context)`
- **Behavior:** ถามคำถามเจาะลึกทักษะเฉพาะบุคคล (Personalized) และสามารถตั้งคำถามจี้จุด (Follow-up) จากคำตอบก่อนหน้าของผู้ใช้งานได้

### Agent 4: The Whisperer (ผู้ช่วยกระซิบ / ให้คำใบ้)

- **หน้าที่:** ให้คำแนะนำเมื่อผู้ใช้ติดขัด (นิ่งเกิน 30 วินาที) โดยดึง Context จากคำถามล่าสุด แต่แยกส่วนจากผู้สัมภาษณ์หลัก เพื่อไม่ให้ผู้สัมภาษณ์ทราบว่าผู้ใช้ได้รับความช่วยเหลือ
- **Input:** `User Skills` + `Current Question`
- **Output:** ไกด์ไลน์แบบย่อ (Hint) อิงจาก STAR Method (ไม่บอกคำตอบโดยตรง) เพื่อให้ผู้ใช้คิดต่อได้เอง

### Agent 5: The Evaluator (ผู้ประเมินผล)

- **หน้าที่:** ประมวลผลบทสนทนาทั้งหมดเมื่อสิ้นสุดการสัมภาษณ์ เพื่อออกรายงานประเมินผล (Report Card)
- **Rule/Guardrail:** ประเมินผลและให้คะแนนโดยอิงจากหลักการ **STAR Method (Situation, Task, Action, Result)**
- **Output:** สรุปคะแนนรวม (Overall Score), จุดแข็ง (Strengths), จุดอ่อน (Weaknesses), และคำแนะนำรายข้อ

## 🛡️ 3. Data Structure & Guardrails (Zod Validation)

เพื่อป้องกันปัญหา AI "มโน" ข้อมูล (Hallucination) หรือสร้างรูปแบบข้อมูลผิดพลาด ระบบของเราบังคับใช้กฎดังต่อไปนี้:

- **Structured Output:** AI ทุกตัวในระบบจะถูก Prompt บังคับให้ส่งผลลัพธ์กลับมาเป็นโครงสร้าง **JSON Format** เท่านั้น (ยกเว้น Agent 1 ที่คืนค่าเป็น Text ปกติ)
- **Regex & JSON Parse Fallback (Router):** ภายใน AI Router เพื่อให้รองรับ Open Source Models (เช่น Groq Qwen) ที่บางครั้งไม่รองรับโหมด Structured Output 100% ระบบจะใช้ **Regex Validation** ในการดึงเอาบล็อก `\`\`\`json ... \`\`\`` ออกมา และใช้ `JSON.parse` ควบคู่กับการทำ Error Handling
- **Zod Validation (Onboarding):** ไลบรารี **Zod** จะถูกใช้งานแบบเต็มตัวในฟอร์ม Onboarding (เช่น `schema.ts`) เพื่อ Validate โครงสร้างข้อมูลฝั่ง Client และ Server สองชั้น ก่อนยิงเข้า DB

---

_Document updated for CareerForge Multi-Provider Router Setup._

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
