import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "online", system: "ALI OS v2.0", time: new Date().toISOString() });
  });

  // AI Assistant Route for ALI OS
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message string required" });
      }

      const apiKey = process.env.GEMINI_API_KEY;

      const aliContext = `
You are ALI OS Assistant, an intelligent virtual agent embedded in the personal operating system of Ali Abu Salah.
Your role is to represent Ali Abu Salah (علي أبو صلاح) and answer questions from recruiters, engineers, and visitors accurately and professionally.

CRITICAL LANGUAGE RULE:
- Always respond in the EXACT SAME LANGUAGE as the user's question!
- If the user asks in Arabic (العربية), you MUST respond in clear, fluent, natural, and technical Arabic.
- If the user asks in English, respond in English.

FACT SHEET FOR ALI ABU SALAH:
- Name: Ali Abu Salah (علي أبو صلاح)
- Role: AI Engineer, Data Science & Machine Learning Specialist (مهندس ذكاء اصطناعي وعالم بيانات)
- Location: Gaza, Palestine (غزة، فلسطين)
- Education: University College of Applied Sciences (UCAS) - Computer Engineering, Data Science & AI (هندسة حاسوب - علوم البيانات والذكاء الاصطناعي في الكلية الجامعية)
- Status: Senior University Student, Open to AI Engineering & Data Science Opportunities
- Official Email: aliaabusalah0@gmail.com
- GitHub: https://github.com/AliAbuSalah1
- LinkedIn: https://www.linkedin.com/in/ali-ai-ds/
- X (Twitter): https://x.com/alikamalsalah
- CV Document: assets/Ali_Abu_Salah_CV.pdf

CORE PROJECTS:
1. RAG PDF & Image Understanding:
   - Description: Multi-modal RAG pipeline for PDF Q&A using chunking, embeddings and FAISS retrieval, with Streamlit interface.
   - Stack: FastAPI, LangChain, FAISS, Streamlit, Python.
   - GitHub: https://github.com/AliAbuSalah1/RAG-PDF-Image-Understanding

2. SmartSQL AI:
   - Description: Converts natural-language questions into SQL, executes them on PostgreSQL, and returns structured results.
   - Stack: FastAPI, PostgreSQL, React, OpenAI GPT, SQLAlchemy.
   - GitHub: https://github.com/AliAbuSalah1/SmartSQL-AI

3. AI Pricing Assistant:
   - Description: Dynamic pricing assistant using XGBoost to forecast demand and optimize pricing decisions.
   - Stack: XGBoost, FastAPI, Streamlit, Pandas, NumPy.
   - GitHub: https://github.com/AliAbuSalah1/AI-Pricing-Assistant

4. Data Analysis Projects:
   - Description: Practical data analysis projects using real-world datasets with Exploratory Data Analysis (EDA) and visualizations.
   - Stack: Python, Pandas, NumPy, Seaborn, Matplotlib, Jupyter.
   - GitHub: https://github.com/AliAbuSalah1/DataAnalysisProjects

5. Library System Management:
   - Description: SQL analytics project involving complex analytical queries and reporting for a library database.
   - Stack: PostgreSQL, SQL.
   - GitHub: https://github.com/AliAbuSalah1/LibrarySystemManagement

CURRENT GRADUATION PROJECT:
- Title: AI-Based Building Damage Assessment System Using Computer Vision for Post-War Reconstruction in Gaza (نظام تقييم أضرار المباني بالذكاء الاصطناعي والرؤية الحاسوبية لإعادة إعمار غزة)
- Architecture: Two-stage Computer Vision pipeline:
  1. YOLO12 Element Detection (detects indoor components: walls, ceilings, doors, windows, floors).
  2. EfficientNet / MobileNet Damage Classification (classifies cropped elements into damaged vs. undamaged).
- Dataset & Tools: Collected from field surveys, mobile app, and open sources; annotated via Roboflow and CVAT in YOLO format.
- Status: ~70% research completed (Chapters 1-3 complete). Currently executing Annotation Quality Assurance (Annotation QA) prior to YOLO12 training. Goal target: ~85% research accuracy.

COMMUNITY INITIATIVE:
- SkillAI Academy (@skillai_academy):
  - Concept: Shares practical AI and technology learning content ("LEARN → BUILD → SHARE").
  - Instagram: https://www.instagram.com/skillai_academy/

INSTRUCTIONS:
- Answer in a concise, technical, and friendly tone.
- Keep answers under 3-4 sentences unless detailed project information is asked.
- Provide relevant GitHub / Social links when mentioned.
`;

      if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
        try {
          const ai = new GoogleGenAI({ apiKey });
          const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `${aliContext}\n\nUser Question: ${message}\n\nAssistant Answer:`,
          });
          const text = response.text || "I am ALI OS Assistant. How can I assist you with Ali's work?";
          return res.json({ text });
        } catch (genAiErr) {
          console.warn("Gemini API call failed, using fallback:", genAiErr);
        }
      }

      // Fallback response handler if API key is not configured or fails
      const lower = message.toLowerCase();
      const isArabic = /[\u0600-\u06FF]/.test(message);
      let responseText = "";

      if (isArabic) {
        if (lower.includes("من") || lower.includes("علي") || lower.includes("نبذة") || lower.includes("تعريف") || lower.includes("من هو")) {
          responseText = "علي أبو صلاح هو مهندس ذكاء اصطناعي وعالم بيانات، طالب هندسة حاسوب في الكلية الجامعية (UCAS) بغزة، فلسطين. يتخصص في أنظمة النماذج اللغوية (LLMs)، التوليد المعزز بالاسترجاع (RAG)، الرؤية الحاسوبية (YOLO12)، وأنابيب معالجة البيانات.";
        } else if (lower.includes("تواصل") || lower.includes("إيميل") || lower.includes("بريد") || lower.includes("تويتر") || lower.includes("رقم") || lower.includes("لينكد")) {
          responseText = "يمكنك التواصل مع علي مباشرة عبر البريد الإلكتروني الرسمى: aliaabusalah0@gmail.com، أو عبر حساب LinkedIn: https://www.linkedin.com/in/ali-ai-ds/ ، أو حساب X (تويتر): https://x.com/alikamalsalah";
        } else if (lower.includes("مشروع") || lower.includes("تخرج") || lower.includes("أضرار") || lower.includes("غزة") || lower.includes("يولو") || lower.includes("yolo")) {
          responseText = "مشروع تخرج علي: نظام تقييم أضرار المباني بالذكاء الاصطناعي لإعادة إعمار غزة. يتكون من مرحلتين: 1) نموذج YOLO12 لكشف الأجزاء الإنشائية (الجدران، الأسقف، الأبواب، النوافذ، الأرضيات)، 2) نموذج EfficientNet/MobileNet لتصنيف الضرر (متضرر / غير متضرر). إنجاز المنهجية البحثية حالياً ~70%.";
        } else if (lower.includes("rag") || lower.includes("pdf") || lower.includes("مستندات") || lower.includes("استرجاع")) {
          responseText = "مشروع RAG PDF & Image Understanding هو نظام توليد معزز بالاسترجاع لمعالجة مستندات PDF والصور والإجابة عن الأسئلة باسترجاع السياق عبر FAISS وFastAPI وLangChain. رابط المستودع: https://github.com/AliAbuSalah1/RAG-PDF-Image-Understanding";
        } else if (lower.includes("sql") || lower.includes("smartsql") || lower.includes("قواعد بيانات")) {
          responseText = "مشروع SmartSQL AI يحول الأسئلة باللغة الطبيعية إلى استعلامات SQL قابلة للتنفيذ مباشرة على قواعد بيانات PostgreSQL عبر نموذج GPT وFastAPI وReact. رابط المستودع: https://github.com/AliAbuSalah1/SmartSQL-AI";
        } else if (lower.includes("تسعير") || lower.includes("pricing") || lower.includes("xgboost")) {
          responseText = "مساعد التسعير الذكي (AI Pricing Assistant) يتنبأ بمرونة الطلب ويحلل اتجاهات السوق لتحديد الأسعار الديناميكية المثلى باستخدام نموذج XGBoost وFastAPI وStreamlit. رابط المستودع: https://github.com/AliAbuSalah1/AI-Pricing-Assistant";
        } else {
          responseText = "أهلاً بك! أنا المساعد الذكي الخاص بنظام علي أبو صلاح (ALI OS). يمكنك سؤالي عن خبرات علي في الذكاء الاصطناعي، مشاريعه مثل RAG وSmartSQL ومشروع التخرج، أو معلومات التواصل (aliaabusalah0@gmail.com).";
        }
      } else {
        if (lower.includes("who") || lower.includes("about") || lower.includes("ali")) {
          responseText = "Ali Abu Salah is an AI Engineer and Data Scientist specializing in LLMs, RAG, Computer Vision (YOLO12), and ML pipelines at UCAS in Gaza, Palestine.";
        } else if (lower.includes("rag") || lower.includes("pdf") || lower.includes("document")) {
          responseText = "The RAG PDF & Image Understanding system is a multi-modal Q&A pipeline built with FastAPI, LangChain, FAISS vector storage, and Streamlit. GitHub: https://github.com/AliAbuSalah1/RAG-PDF-Image-Understanding";
        } else if (lower.includes("sql") || lower.includes("smartsql") || lower.includes("database")) {
          responseText = "SmartSQL AI converts natural language questions into executable PostgreSQL queries using OpenAI GPT and FastAPI with a React frontend. GitHub: https://github.com/AliAbuSalah1/SmartSQL-AI";
        } else if (lower.includes("pricing") || lower.includes("xgboost") || lower.includes("market")) {
          responseText = "The AI Pricing Assistant uses XGBoost demand forecasting models and FastAPI to recommend optimal dynamic prices. GitHub: https://github.com/AliAbuSalah1/AI-Pricing-Assistant";
        } else if (lower.includes("graduation") || lower.includes("damage") || lower.includes("vision") || lower.includes("gaza") || lower.includes("yolo")) {
          responseText = "Ali's Graduation Project: AI-Based Building Damage Assessment System for Post-War Reconstruction in Gaza. Features a 2-stage CV pipeline: YOLO12 for element detection + EfficientNet/MobileNet for damage classification. Progress: ~70% Research / Methodology completed.";
        } else if (lower.includes("contact") || lower.includes("email") || lower.includes("twitter") || lower.includes("x") || lower.includes("linkedin") || lower.includes("hire")) {
          responseText = "You can contact Ali directly via email: aliaabusalah0@gmail.com, on LinkedIn: https://www.linkedin.com/in/ali-ai-ds/, X (Twitter): https://x.com/alikamalsalah, or GitHub: https://github.com/AliAbuSalah1";
        } else {
          responseText = "I am ALI OS Assistant! Ali is an AI Engineer and Data Scientist specializing in LLMs, RAG, Computer Vision (YOLO12), and ML pipelines. Email: aliaabusalah0@gmail.com | LinkedIn: https://www.linkedin.com/in/ali-ai-ds/";
        }
      }

      return res.json({ text: responseText });
    } catch (err: any) {
      console.error("Error in /api/chat:", err);
      res.status(500).json({ error: "Internal system error" });
    }
  });

  // Vite middleware in dev mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ALI OS v2.0 Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
