import {
  UserProfile,
  Project,
  Conversation,
  ImageGenerationItem,
  PresentationDeck,
  PdfDocument,
  ResearchReport,
  StudyDeck,
  CustomAgent,
  WorkflowAutomation,
  GlobalHistoryItem,
  SystemAuditLog,
} from "../types";

export interface DatabaseStore {
  user: UserProfile;
  projects: Project[];
  conversations: Conversation[];
  images: ImageGenerationItem[];
  presentations: PresentationDeck[];
  documents: PdfDocument[];
  researchReports: ResearchReport[];
  studyDecks: StudyDeck[];
  agents: CustomAgent[];
  workflows: WorkflowAutomation[];
  history: GlobalHistoryItem[];
  favorites: string[]; // asset IDs
  auditLogs: SystemAuditLog[];
  featureFlags: Record<string, boolean>;
}

// Initial default state
export const db: DatabaseStore = {
  user: {
    id: "usr_001",
    name: "Alex Vance",
    email: "alex.vance@aqenix.ai",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
    role: "admin",
    subscription: "PRO",
    creditsRemaining: 4850,
    creditsMax: 5000,
    createdAt: "2026-01-15T08:00:00Z",
  },
  projects: [
    {
      id: "prj_space",
      name: "Space Exploration Missions",
      description: "Research report, presentation deck, and media assets on global space programs.",
      color: "#6366f1",
      createdAt: "2026-08-10T10:30:00Z",
      updatedAt: "2026-08-12T02:45:00Z",
      lastModified: "2026-08-12T02:45:00Z",
      assetCount: 6,
      status: "In Progress",
      collaborators: [
        {
          id: "col_1",
          name: "Alex Vance",
          email: "alex.vance@aqenix.ai",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
          role: "Owner",
          status: "Online",
          lastActive: "Just now"
        },
        {
          id: "col_2",
          name: "Sarah Chen",
          email: "sarah.chen@aqenix.ai",
          avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80",
          role: "Editor",
          status: "Viewing Asset",
          lastActive: "2 mins ago"
        },
        {
          id: "col_3",
          name: "David Miller",
          email: "david.m@aqenix.ai",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80",
          role: "Viewer",
          status: "Online",
          lastActive: "5 mins ago"
        }
      ],
      activities: [
        {
          id: "act_1",
          projectId: "prj_space",
          user: { name: "Sarah Chen", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80" },
          action: "left a review comment on 'Global Space Missions 2026' presentation slide deck",
          timestamp: "10 mins ago",
          badgeType: "comment"
        },
        {
          id: "act_2",
          projectId: "prj_space",
          user: { name: "Alex Vance", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80" },
          action: "generated 16:9 8K Space Station artwork asset",
          timestamp: "25 mins ago",
          badgeType: "generation"
        },
        {
          id: "act_3",
          projectId: "prj_space",
          user: { name: "Alex Vance", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80" },
          action: "invited David Miller as project Viewer",
          timestamp: "1 hour ago",
          badgeType: "share"
        }
      ],
      comments: [
        {
          id: "cmt_1",
          projectId: "prj_space",
          assetId: "pres_01",
          assetType: "presentation",
          assetTitle: "Global Space Missions 2026",
          author: {
            name: "Sarah Chen",
            avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80",
            email: "sarah.chen@aqenix.ai",
            role: "Editor"
          },
          text: "Slide 2 looks great! Can we highlight the Gaganyaan human crew safety milestones in a callout box?",
          timestamp: "10 mins ago",
          resolved: false,
          reactions: [
            { emoji: "👍", count: 2, users: ["Alex Vance", "David Miller"] },
            { emoji: "🔥", count: 1, users: ["Alex Vance"] }
          ],
          replies: [
            {
              id: "rep_1",
              author: { name: "Alex Vance", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80" },
              text: "On it! Updating the slide theme to include bullet points for crew safety.",
              timestamp: "5 mins ago"
            }
          ]
        },
        {
          id: "cmt_2",
          projectId: "prj_space",
          assetId: "img_01",
          assetType: "image",
          assetTitle: "Futuristic Space Station",
          author: {
            name: "David Miller",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80",
            email: "david.m@aqenix.ai",
            role: "Viewer"
          },
          text: "The volumetric lighting in this render is stunning! Ready for executive presentation inclusion.",
          timestamp: "40 mins ago",
          resolved: true,
          reactions: [
            { emoji: "❤️", count: 3, users: ["Alex Vance", "Sarah Chen", "David Miller"] }
          ]
        }
      ]
    },
    {
      id: "prj_saaS",
      name: "AQENIX Launch Marketing",
      description: "Copywriting, social posts, code snippets, and promotional graphics.",
      color: "#ec4899",
      createdAt: "2026-08-11T14:15:00Z",
      updatedAt: "2026-08-12T03:05:00Z",
      lastModified: "2026-08-12T03:05:00Z",
      assetCount: 4,
      status: "Under Review",
      collaborators: [
        {
          id: "col_1",
          name: "Alex Vance",
          email: "alex.vance@aqenix.ai",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
          role: "Owner",
          status: "Online",
          lastActive: "Just now"
        },
        {
          id: "col_4",
          name: "Elena Rostova",
          email: "elena.r@aqenix.ai",
          avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80",
          role: "Editor",
          status: "Online",
          lastActive: "1 min ago"
        }
      ],
      activities: [
        {
          id: "act_4",
          projectId: "prj_saaS",
          user: { name: "Elena Rostova", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80" },
          action: "changed project status from 'In Progress' to 'Under Review'",
          timestamp: "15 mins ago",
          badgeType: "status"
        }
      ],
      comments: [
        {
          id: "cmt_3",
          projectId: "prj_saaS",
          assetId: "conv_01",
          assetType: "chat",
          assetTitle: "AI Gateway Architecture Setup",
          author: {
            name: "Elena Rostova",
            avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80",
            email: "elena.r@aqenix.ai",
            role: "Editor"
          },
          text: "Verified the gateway failover logic. Ready to deploy to Cloud Run production container.",
          timestamp: "18 mins ago",
          resolved: false,
          reactions: [{ emoji: "💡", count: 1, users: ["Alex Vance"] }]
        }
      ]
    },
    {
      id: "prj_study",
      name: "Quantum Computing Prep",
      description: "Study flashcards, concept notes, and practice MCQs for quantum theory.",
      color: "#10b981",
      createdAt: "2026-08-12T01:00:00Z",
      updatedAt: "2026-08-12T03:18:00Z",
      lastModified: "2026-08-12T03:18:00Z",
      assetCount: 3,
      status: "Approved",
      collaborators: [
        {
          id: "col_1",
          name: "Alex Vance",
          email: "alex.vance@aqenix.ai",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
          role: "Owner",
          status: "Online",
          lastActive: "Just now"
        }
      ],
      activities: [],
      comments: []
    },
  ],
  conversations: [
    {
      id: "conv_01",
      title: "AI Gateway Architecture Setup",
      projectId: "prj_saaS",
      createdAt: "2026-08-12T02:00:00Z",
      updatedAt: "2026-08-12T02:15:00Z",
      model: "gemini-3.1-pro-preview",
      messages: [
        {
          id: "msg_1",
          role: "user",
          content: "How should we design a secure model-router backend for multi-provider AI access?",
          timestamp: "2026-08-12T02:00:00Z",
        },
        {
          id: "msg_2",
          role: "assistant",
          content: "To build a robust model-router backend:\n\n1. **Provider Abstraction**: Create a unified API endpoint (`/api/ai/gateway`) that receives requests and routes them to provider-specific service handlers.\n2. **Server-Side API Key Storage**: Never pass API keys to the browser; store them securely in server environment variables.\n3. **Fallback & Resiliency**: Implement automatic failover if a primary model is throttled or offline.\n4. **Telemetry & Audit**: Log usage, credit deduction, and latency metrics for each generation.",
          timestamp: "2026-08-12T02:01:00Z",
          modelUsed: "gemini-3.1-pro-preview",
        },
      ],
      isFavorite: true,
    },
  ],
  images: [
    {
      id: "img_01",
      prompt: "Futuristic space station hovering over glowing vibrant blue earth, cinematic volumetric lighting, 8k render",
      enhancedPrompt: "Ultra-detailed futuristic space station orbital ring above Earth, hyper-realistic glassmorphism panels, indigo and cyan luminescent glow, octane render 8k resolution.",
      aspectRatio: "16:9",
      imageSize: "1K",
      imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
      createdAt: "2026-08-11T16:20:00Z",
      projectId: "prj_space",
      isFavorite: true,
    },
    {
      id: "img_02",
      prompt: "Cyberpunk AI developer working at a glowing glass terminal with multiple floating holographic screens",
      aspectRatio: "1:1",
      imageSize: "1K",
      imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
      createdAt: "2026-08-12T00:10:00Z",
      projectId: "prj_saaS",
    },
  ],
  presentations: [
    {
      id: "pres_01",
      title: "Global Space Missions 2026",
      topic: "India and Global Lunar & Mars Exploration Progress",
      theme: "dark-cyber",
      createdAt: "2026-08-11T18:00:00Z",
      projectId: "prj_space",
      isFavorite: true,
      slides: [
        {
          id: "sld_1",
          slideNumber: 1,
          title: "India's Space Odyssey & Beyond",
          content: ["Chandrayaan & Gaganyaan mission trajectory", "Cost-effective aerospace engineering benchmarks", "Commercial satellite launch dominance"],
          layout: "title",
          notes: "Welcome stakeholders and outline key achievements.",
        },
        {
          id: "sld_2",
          slideNumber: 2,
          title: "Key Technological Breakthroughs",
          content: ["Indigenous cryogenic rocket engine systems", "Autonomous docking & rover telemetry", "Deep space optical communications"],
          layout: "split",
          notes: "Emphasize high ROI and precision technology.",
        },
        {
          id: "sld_3",
          slideNumber: 3,
          title: "Next Horizon: 2026-2030 Roadmap",
          content: ["Bharatiya Antariksha Station establishment", "Interplanetary probe deployments", "Global satellite constellation partnerships"],
          layout: "bullet",
          notes: "Highlight long-term strategic vision.",
        },
      ],
    },
  ],
  documents: [
    {
      id: "doc_01",
      title: "Space Mission Technical Report.pdf",
      summary: "Comprehensive report detailing recent orbital trajectory achievements, telemetry insights, and mission budget efficiency.",
      content: "This technical document analyzes the orbital milestones of recent planetary probes. Key highlights include 99.4% fuel efficiency during lunar orbital injection, flawless autonomous landing software deployment, and high-resolution spectral mapping of polar ice regions.",
      createdAt: "2026-08-11T18:30:00Z",
      pageCount: 12,
      projectId: "prj_space",
      isFavorite: true,
    },
  ],
  researchReports: [
    {
      id: "res_01",
      topic: "India's Space Missions & Commercial Aerospace Growth",
      summary: "In-depth research on ISRO achievements, commercial launch capability, and global satellite market share.",
      keyFindings: [
        "ISRO's mission cost efficiency is over 60% lower than traditional global space agencies.",
        "Commercial payload launch capacity has doubled over the past 36 months.",
        "Upcoming Gaganyaan human spaceflight mission marks a historic paradigm shift."
      ],
      fullReport: "# Research Report: India's Space Program 2026\n\n## Executive Summary\nIndia's space ecosystem has evolved into a global powerhouse characterized by frugal innovation, high reliability, and rapid commercial expansion.\n\n## Key Strategic Pillars\n1. **Deep Space Probes**: Successful lunar south pole landings and solar observation missions.\n2. **Human Spaceflight**: Rigorous crew module safety testing and astronaut training.\n3. **Private Aerospace Integration**: Growth of satellite startups and private launch pads.",
      sources: [
        { title: "ISRO Official Mission Telemetry 2026", url: "https://isro.gov.in", snippet: "Official mission reports and launch manifests." },
        { title: "SpaceNews Global Aerospace Analysis", url: "https://spacenews.com", snippet: "Commercial payload evaluation report." }
      ],
      createdAt: "2026-08-11T17:45:00Z",
      projectId: "prj_space",
    },
  ],
  studyDecks: [
    {
      id: "st_01",
      title: "Quantum Computing Principles",
      topic: "Qubits, Superposition & Entanglement",
      notes: "Quantum computing leverages quantum mechanical phenomena such as superposition and entanglement to solve complex mathematical problems exponentially faster than classical computers.",
      flashcards: [
        { id: "fc_1", question: "What is a Qubit?", answer: "The basic unit of quantum information, capable of representing 0, 1, or both simultaneously via superposition.", category: "Core Concept" },
        { id: "fc_2", question: "Explain Quantum Entanglement.", answer: "A phenomenon where quantum particles become inextricably connected such that the state of one instantaneously influences another.", category: "Physics" },
        { id: "fc_3", question: "What is Shor's Algorithm?", answer: "A quantum algorithm for integer factorization that runs in polynomial time, posing challenges to RSA encryption.", category: "Algorithms" },
      ],
      quiz: [
        {
          id: "qz_1",
          question: "Which quantum property allows a qubit to be in multiple states at once?",
          options: ["Interference", "Superposition", "Decoherence", "Tunneling"],
          correctAnswer: 1,
          explanation: "Superposition allows qubits to hold linear combinations of |0> and |1> states simultaneously.",
        },
      ],
      createdAt: "2026-08-12T01:15:00Z",
      projectId: "prj_study",
      isFavorite: true,
    },
  ],
  agents: [
    {
      id: "agt_code",
      name: "Architect AI",
      description: "Senior Full-Stack Code Reviewer & Systems Architect",
      avatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80",
      systemInstruction: "You are Architect AI, a senior software engineer. Analyze code for security, memory leaks, scalability, and adherence to clean architecture patterns.",
      model: "gemini-3.1-pro-preview",
      enabledTools: ["Web Search", "Code Execution", "File Analyzer"],
      knowledgeFiles: ["architecture_guidelines.md", "security_checklist.pdf"],
      permissions: ["read", "write", "execute"],
      createdAt: "2026-08-10T12:00:00Z",
      isFavorite: true,
    },
    {
      id: "agt_research",
      name: "Research Scout",
      description: "Automated Web Intelligence & Fact Verification Agent",
      avatar: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=200&q=80",
      systemInstruction: "You are Research Scout. Synthesize complex web information, verify citations, and construct clear bulleted executive briefings.",
      model: "gemini-3.6-flash",
      enabledTools: ["Google Search", "PDF Extractor"],
      knowledgeFiles: ["fact_checking_framework.pdf"],
      permissions: ["read"],
      createdAt: "2026-08-11T09:30:00Z",
    },
  ],
  workflows: [
    {
      id: "wf_01",
      name: "Universal Market Report & Deck Pipeline",
      description: "Automated pipeline: Prompt -> Web Research -> AI Analysis -> Article Writer -> Presentation Deck -> PDF Export",
      createdAt: "2026-08-11T15:00:00Z",
      lastRun: "2026-08-12T02:10:00Z",
      isFavorite: true,
      nodes: [
        { id: "n1", type: "prompt", label: "Topic Prompt Input", config: { prompt: "Research space exploration trends" }, status: "completed" },
        { id: "n2", type: "research", label: "Google Web Grounding Search", config: { depth: "deep" }, status: "completed" },
        { id: "n3", type: "ai-analysis", label: "AI Key Insight Extraction", config: { model: "gemini-3.6-flash" }, status: "completed" },
        { id: "n4", type: "writer", label: "Executive Summary Generation", config: { style: "formal" }, status: "completed" },
        { id: "n5", type: "presentation", label: "Slide Deck Builder", config: { theme: "dark-cyber" }, status: "completed" },
        { id: "n6", type: "pdf-export", label: "PDF Report Packaging", config: { pages: "multi" }, status: "completed" },
      ],
      links: [
        { from: "n1", to: "n2" },
        { from: "n2", to: "n3" },
        { from: "n3", to: "n4" },
        { from: "n4", to: "n5" },
        { from: "n5", to: "n6" },
      ],
    },
  ],
  history: [
    {
      id: "hist_1",
      type: "chat",
      title: "AI Gateway Architecture Setup",
      description: "Discussed model-router backend security and provider abstraction.",
      timestamp: "2026-08-12T02:15:00Z",
      projectId: "prj_saaS",
      linkToNav: "chat",
    },
    {
      id: "hist_2",
      type: "presentation",
      title: "Global Space Missions 2026",
      description: "Generated 3-slide dark cyber presentation deck.",
      timestamp: "2026-08-11T18:00:00Z",
      projectId: "prj_space",
      linkToNav: "presentation",
    },
    {
      id: "hist_3",
      type: "image",
      title: "Futuristic Space Station",
      description: "Rendered 16:9 ultra-detailed orbital ring artwork.",
      timestamp: "2026-08-11T16:20:00Z",
      projectId: "prj_space",
      linkToNav: "image",
    },
  ],
  favorites: ["conv_01", "img_01", "pres_01", "doc_01", "st_01", "agt_code", "wf_01"],
  auditLogs: [
    {
      id: "log_101",
      user: "Alex Vance (usr_001)",
      action: "Executed Universal Prompt Workflow",
      module: "Universal Router",
      timestamp: "2026-08-12T02:30:11Z",
      ip: "10.0.4.18",
      status: "success",
    },
    {
      id: "log_102",
      user: "Alex Vance (usr_001)",
      action: "Created Image Studio Asset",
      module: "Image Gateway",
      timestamp: "2026-08-12T02:22:04Z",
      ip: "10.0.4.18",
      status: "success",
    },
    {
      id: "log_103",
      user: "System Security",
      action: "Verified API Key Encryption & RBAC Session",
      module: "Auth Gateway",
      timestamp: "2026-08-12T02:00:00Z",
      ip: "127.0.0.1",
      status: "success",
    },
  ],
  featureFlags: {
    enableSearchGrounding: true,
    enableVeoVideoGeneration: true,
    enableMultiAgentSwarm: true,
    enableCustomWorkflows: true,
    strictCreditRateLimiting: false,
  },
};
