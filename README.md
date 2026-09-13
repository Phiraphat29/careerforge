# 🚀 CareerForge

**CareerForge** คือแพลตฟอร์มประเมินและพัฒนาศักยภาพผู้สมัครงานด้วยพลังของ AI (AI-Powered Candidate Assessment and Development Platform) ที่ทำหน้าที่เป็นตัวกลางเชื่อมระหว่าง "ผู้สมัครงาน" ที่ต้องการพัฒนาทักษะการสัมภาษณ์ และ "บริษัท/HR" ที่กำลังค้นหาบุคลากรที่มีคุณภาพเข้าทำงาน (Dual-Sided Platform)

ระบบถูกพัฒนาขึ้นด้วยเทคโนโลยี Next.js 16, ฐานข้อมูล Supabase และสถาปัตยกรรม AI แบบ Multi-Provider เพื่อให้ประสบการณ์การใช้งานที่ลื่นไหลและเสถียรที่สุด

---

## 🌟 ฟีเจอร์เด่น (Key Features)

### สำหรับผู้สมัครงาน (Candidate Portal)

- **AI Resume Builder:** ระบบช่วยสรุปประวัติย่อ (Professional Summary) แบบอัตโนมัติจากข้อมูลการศึกษา ทักษะ และประสบการณ์
- **Smart Job Matchmaker:** ระบบวิเคราะห์ทักษะของผู้ใช้ แล้วนำไปจับคู่เพื่อแนะนำตำแหน่งงานที่เหมาะสมที่สุด 3 อันดับแรก
- **AI HR Interviewer:** จำลองการสัมภาษณ์งานเสมือนจริงแบบ Turn-based โดย AI จะรับบทเป็น HR สัมภาษณ์เจาะลึกเฉพาะบุคคล และสามารถตั้งคำถามจี้จุด (Follow-up) จากคำตอบก่อนหน้าได้
- **Comprehensive Evaluation (Report Card):** ออกรายงานผลการสัมภาษณ์ด้วยหลักการ **STAR Method** พร้อมสรุปคะแนน จุดแข็ง จุดอ่อน และคำแนะนำในการพัฒนาตนเอง
- **Privacy Controls:** ระบบสิทธิความเป็นส่วนตัว ผู้สมัครสามารถเลือกเปิด-ปิดการแชร์เรซูเม่และประวัติการสัมภาษณ์ให้บริษัทดูได้ตามต้องการ

### สำหรับบริษัท / HR (Employer Portal)

- **Talent Pool Directory:** หน้ากระดานรวบรวมรายชื่อแคนดิเดตที่เปิดเผยโปรไฟล์เป็นสาธารณะ ค้นหาและดูข้อมูลได้ง่าย
- **Quick Insights:** ดูสรุปทักษะเด่น ประวัติย่อ และที่สำคัญคือ "คะแนนการสัมภาษณ์จาก AI" ได้ทันทีจากหน้าการ์ด
- **Deep Dive:** สามารถกดเข้าไปส่องเรซูเม่ฉบับเต็ม (พร้อมช่องทางติดต่อ) รวมถึงสามารถอ่าน "บันทึกบทสนทนาการสัมภาษณ์" ทั้งหมดที่ผู้สมัครเคยคุยกับ AI เพื่อใช้ประกอบการตัดสินใจก่อนเรียกสัมภาษณ์จริง

---

## 🤖 สถาปัตยกรรม AI (AI Architecture & Multi-Provider Router)

เพื่อป้องกันระบบล่มและรับมือกับข้อจำกัดด้าน API โควตา CareerForge ได้ออกแบบสถาปัตยกรรมแบบ **5-Tier Ultimate Fallback** ดังนี้:

1. **Primary Agent:** `Gemini 3.1 Flash-Lite` (Google AI Studio) - โมเดลหลัก ทำงานรวดเร็ว เสถียร
2. **Fallback 1:** `Groq Qwen-3.8-27b` - รันผ่าน Groq LPU เพื่อความเร็วในการประมวลผลสูงสุด
3. **Fallback 2:** `Groq GPT-OSS-120B` - โมเดลขนาดใหญ่แบบ Open-Source เพื่อความคิดที่ลึกซึ้ง
4. **Fallback 3:** `Groq Compound` - โมเดลที่รวบรวมคำตอบจากหลายตัวเลือกมาประมวลผล
5. **Last Resort:** `Mock JSON Response` - ระบบจำลองข้อมูลสำรอง หาก API ขัดข้องทั้งหมด หน้าเว็บจะไม่พังและทำงานต่อได้

### 4 AI Agents หลักของระบบ

แทนที่จะให้ AI ตัวเดียวทำทุกอย่าง ระบบแบ่งหน้าที่ AI ออกเป็น 4 ส่วนเพื่อประสิทธิภาพสูงสุด:

1. **The Summary:** ผู้เขียนคำโปรย/สรุปประวัติ
2. **The Matchmaker:** ผู้ช่วยวิเคราะห์และจับคู่งาน
3. **The HR Interviewer:** ผู้จำลองการสัมภาษณ์งาน
4. **The Whisperer** ผู้ให้คำใบ้ขณะสัมภาษณ์
5. **The Evaluator:** ผู้ประเมินผลการสัมภาษณ์

---

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4 & HeroUI
- **Database & Auth:** Supabase (PostgreSQL, Row Level Security, Auth)
- **AI SDK:** Vercel AI SDK
- **Validation:** Zod (สำหรับการตรวจสอบ Schema ข้อมูล)
- **Icons:** Lucide React

---

## 🚀 วิธีการติดตั้งและรันโปรเจกต์ (Getting Started)

### สิ่งที่ต้องเตรียม (Prerequisites)

- Node.js (เวอร์ชัน 18 ขึ้นไป)
- โปรเจกต์ใน Supabase (สำหรับ Database และ Auth)
- API Keys ของ Google Gemini และ Groq

### ขั้นตอนการติดตั้ง

1. **Clone repository:**

   ```bash
   git clone https://github.com/your-username/careerforge.git
   cd careerforge
   ```

2. **ติดตั้ง Dependencies:**

   ```bash
   npm install
   ```

3. **ตั้งค่าตัวแปรแวดล้อม (Environment Variables):**
   สร้างไฟล์ `.env.local` ในโฟลเดอร์ root ของโปรเจกต์ และใส่ค่าตามนี้:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   GEMINI_API_KEY=your_gemini_api_key
   GROQ_API_KEY=your_groq_api_key
   ```

4. **รันเซิร์ฟเวอร์:**

   ```bash
   npm run dev
   ```

5. เปิด [http://localhost:3000](http://localhost:3000) บนเบราว์เซอร์เพื่อเริ่มใช้งาน

---

## 🛡️ ความปลอดภัยและความเป็นส่วนตัว (Security & Privacy)

CareerForge ออกแบบภายใต้แนวคิด "Single-Account, Switch Mode" โดยใช้ Supabase Row Level Security (RLS) ทำงานร่วมกับการตั้งค่าความเป็นส่วนตัวในระดับผู้ใช้ (`is_public_profile`, `is_shared_to_recruiters`) ทำให้มั่นใจได้ว่าข้อมูลของผู้สมัครจะถูกปกปิดและปลอดภัย 100% จนกว่าผู้สมัครจะกดยินยอมเปิดเผยให้บริษัทเห็นเท่านั้น

---

_โปรเจกต์นี้เป็นส่วนหนึ่งของโครงงานจบการศึกษา (Graduation Project)_
