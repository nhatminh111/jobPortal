import { NextResponse } from "next/server";
import pdf from "pdf-parse";
import Tesseract from "tesseract.js";

type Industry =
  | "Frontend Developer"
  | "Backend Developer"
  | "Fullstack Developer"
  | "DevOps Engineer"
  | "Data Analyst"
  | "Data Scientist"
  | "UI/UX Designer"
  | "Mobile Developer"
  | "AI/ML Engineer"
  | "Khác";

export async function POST(req: Request) {
  try {
    console.log("API route called");
    
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      console.log("No file found");
      return NextResponse.json({ error: "No file found" }, { status: 400 });
    }

    console.log("File received:", file.name, file.type, file.size);

    const buffer = Buffer.from(await file.arrayBuffer());
    const ext = file.name.split(".").pop()?.toLowerCase();

    console.log("File extension:", ext);
    console.log("Buffer size:", buffer.length);

    let text = "";

    if (ext === "pdf") {
      console.log("Processing PDF file");
      try {
        const data = await pdf(buffer);
        text = data.text;
        
        // If pdf-parse returns very little text, it's likely an image-based PDF.
        // In that case, fall back to OCR.
        if (text.trim().length < 100) {
          console.log('PDF text extraction is low quality, trying OCR fallback...')
          const ocrResult = await Tesseract.recognize(buffer, 'eng', {
            logger: (m) => console.log(m),
          })
          text = ocrResult.data.text
        }
        
      } catch (pdfError) {
        console.error("PDF processing error:", pdfError);
        return NextResponse.json(
          { error: "PDF processing failed", details: pdfError instanceof Error ? pdfError.message : "Unknown PDF error" },
          { status: 500 }
        );
      }
    } else if (['jpg', 'jpeg', 'png'].includes(ext || "")) {
      console.log("Processing image file with OCR");
      const ocrResult = await Tesseract.recognize(buffer, "eng", {
        logger: (m) => console.log(m),
      });
      text = ocrResult.data.text;
    } else {
      console.log("Invalid file type:", ext);
      return NextResponse.json(
        { error: "Only PDF, JPG, JPEG, and PNG files are supported." },
        { status: 400 },
      );
    }

    if (!text || text.trim().length === 0) {
      console.log("No text extracted from file");
      return NextResponse.json(
        { error: "No text could be extracted from the file. Please ensure the file contains readable text." },
        { status: 400 }
      );
    }

    console.log("Extracted text length:", text.length);
    console.log("Extracted text preview:", text.substring(0, 200));

    const info = extractInfo(text);
    const industry = guessIndustry(info.skills);
    const suggestedCompanies = suggestCompanies(industry);

    console.log("Skills found:", info.skills);
    console.log("Industry:", industry);
    console.log("Analysis completed successfully");

    return NextResponse.json({ text, info, industry, suggestedCompanies });
  } catch (error) {
    console.error("CV processing error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred";
    return NextResponse.json(
      { error: "Failed to process CV", details: errorMessage },
      { status: 500 },
    );
  }
}

function extractInfo(text: string) {
  const email =
    text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/)?.[0] || "";
  
  // Expanded skill keywords for better detection
  const skillKeywords = [
    // Programming Languages
    "JavaScript", "TypeScript", "React", "Vue", "Angular", "NextJS", "Next.js",
    "Node.js", "Nodejs", "Express", "NestJS", "Python", "Django", "Flask",
    "Java", "Spring Boot", "Spring", "C#", ".NET", "Go", "Rust", "PHP",
    "Ruby", "Swift", "Kotlin", "Scala", "C++", "C", "R", "MATLAB",
    
    // Databases
    "MySQL", "PostgreSQL", "MongoDB", "Redis", "SQL", "NoSQL", "Oracle",
    "SQLite", "Cassandra", "DynamoDB", "Firebase", "Supabase",
    
    // Cloud & DevOps
    "AWS", "Azure", "GCP", "Google Cloud", "Docker", "Kubernetes", "CI/CD",
    "Jenkins", "GitLab", "GitHub Actions", "Terraform", "Ansible",
    
    // Frontend
    "HTML", "CSS", "SASS", "SCSS", "Bootstrap", "Tailwind", "Material-UI",
    "Ant Design", "Redux", "Vuex", "Zustand", "Webpack", "Vite",
    
    // Design & Tools
    "Figma", "Photoshop", "Illustrator", "Sketch", "Adobe XD", "InVision",
    "Tableau", "Power BI", "Excel", "Google Sheets", "Jira", "Confluence",
    
    // Data & AI
    "Pandas", "NumPy", "TensorFlow", "PyTorch", "Scikit-learn", "Keras",
    "Machine Learning", "Deep Learning", "Data Science", "Statistics",
    "Data Analysis", "Business Intelligence", "ETL", "Data Mining",
    
    // Mobile
    "React Native", "Flutter", "Xamarin", "Ionic", "Cordova",
    
    // Other
    "REST API", "GraphQL", "Microservices", "Agile", "Scrum", "Kanban",
    "Project Management", "Leadership", "Team Management"
  ];

  const skills: string[] = [];
  const lowerText = text.toLowerCase();
  
  for (const skill of skillKeywords) {
    if (lowerText.includes(skill.toLowerCase())) {
      skills.push(skill);
    }
  }

  // If no skills found, add some default skills based on common CV patterns
  if (skills.length === 0) {
    if (lowerText.includes("developer") || lowerText.includes("programmer")) {
      skills.push("Software Development");
    }
    if (lowerText.includes("design") || lowerText.includes("ui") || lowerText.includes("ux")) {
      skills.push("UI/UX Design");
    }
    if (lowerText.includes("data") || lowerText.includes("analysis")) {
      skills.push("Data Analysis");
    }
    if (lowerText.includes("project") || lowerText.includes("management")) {
      skills.push("Project Management");
    }
  }

  return { email, skills };
}

function guessIndustry(skills: string[]): Industry {
  // Count frontend and backend skills
  const frontendSkills = skills.filter(s => 
    ['React', 'Vue', 'Angular', 'NextJS', 'Next.js', 'HTML', 'CSS', 'SASS', 'SCSS', 'Bootstrap', 'Tailwind', 'Material-UI', 'Ant Design', 'Redux', 'Vuex', 'Zustand'].includes(s)
  )
  const backendSkills = skills.filter(s => 
    ['Node.js', 'Nodejs', 'Express', 'NestJS', 'Java', 'Spring Boot', 'Spring', 'Python', 'Django', 'Flask', 'C#', '.NET', 'Go', 'Rust', 'PHP', 'Ruby'].includes(s)
  )
  
  // Check for specific roles first
  if (skills.some(s => ['Docker', 'Kubernetes', 'CI/CD', 'AWS', 'Azure', 'GCP', 'Google Cloud', 'Jenkins', 'GitLab', 'GitHub Actions', 'Terraform', 'Ansible'].includes(s))) {
    return 'DevOps Engineer'
  }
  
  if (skills.some(s => ['Pandas', 'NumPy', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Keras', 'Machine Learning', 'Deep Learning', 'Data Science'].includes(s))) {
    return 'AI/ML Engineer'
  }
  
  if (skills.some(s => ['Excel', 'SQL', 'Tableau', 'Power BI', 'Data Analysis', 'Business Intelligence', 'Statistics'].includes(s))) {
    return 'Data Analyst'
  }
  
  if (skills.some(s => ['Figma', 'Photoshop', 'Illustrator', 'Sketch', 'Adobe XD', 'InVision'].includes(s))) {
    return 'UI/UX Designer'
  }
  
  if (skills.some(s => ['Java', 'Kotlin', 'Swift', 'React Native', 'Flutter', 'Xamarin', 'Ionic', 'Cordova'].includes(s))) {
    return 'Mobile Developer'
  }
  
  // Check for fullstack (has both frontend and backend skills)
  if (frontendSkills.length > 0 && backendSkills.length > 0) {
    return 'Fullstack Developer'
  }
  
  // Check for frontend or backend
  if (frontendSkills.length > 0) {
    return 'Frontend Developer'
  }
  
  if (backendSkills.length > 0) {
    return 'Backend Developer'
  }
  
  return 'Khác'
}

function suggestCompanies(industry: Industry): string[] {
  const map: Record<Industry, string[]> = {
    "Frontend Developer": ["Tiki", "Shopee", "VNG", "Zalo", "FPT Software", "Viettel", "MoMo", "Be Group"],
    "Backend Developer": ["FPT Software", "VNPT", "MB Bank", "Techcombank", "MoMo", "VNPay", "Viettel", "VNG"],
    "Fullstack Developer": ["Vingroup", "MoMo", "VNLife", "Be Group", "Tiki", "Shopee", "VNG", "FPT Software"],
    "DevOps Engineer": ["Viettel", "VNPay", "CMC", "FPT Software", "VNG", "VNPT", "MB Bank"],
    "Data Analyst": ["MoMo", "Viettel", "Be Group", "Nielsen", "Tiki", "Shopee", "VNPay", "MB Bank"],
    "Data Scientist": ["VinAI", "Zalo AI", "FPT AI", "Viettel", "MoMo", "VNG", "Tiki"],
    "UI/UX Designer": ["Be Group", "DesignBold", "Antler", "VNG", "Tiki", "Shopee", "MoMo"],
    "Mobile Developer": ["KMS Technology", "NashTech", "Axon Active", "FPT Software", "VNG", "MoMo"],
    "AI/ML Engineer": ["VinAI", "FPT AI", "Zalo AI", "Viettel", "MoMo", "VNG", "Tiki"],
    "Khác": ["AnyMind Group", "FPT Software", "Viettel", "VNG", "MoMo", "Tiki", "Shopee"],
  };
  return map[industry];
} 