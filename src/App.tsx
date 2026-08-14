import React, { useState, useRef, useEffect } from "react";
import { Sidebar } from "./components/Sidebar";
import { Navbar } from "./components/Navbar";
import { CommandPalette } from "./components/CommandPalette";
import { QuickActionsFloating } from "./components/QuickActionsFloating";
import { LastSavedIndicator } from "./components/LastSavedIndicator";
import { StarfieldBackground } from "./components/StarfieldBackground";
import { FixWithAiModal } from "./components/FixWithAiModal";
import { ProviderStatusModal } from "./components/ProviderStatusModal";
import { getCachedWorkspaceData, cacheWorkspaceDataLocally } from "./lib/offlineService";

import { HomeView } from "./components/views/HomeView";
import { ChatView } from "./components/views/ChatView";
import { ImageStudioView } from "./components/views/ImageStudioView";
import { PdfStudioView } from "./components/views/PdfStudioView";
import { PresentationStudioView } from "./components/views/PresentationStudioView";
import { WriterView } from "./components/views/WriterView";
import { CodingStudioView } from "./components/views/CodingStudioView";
import { ResearchView } from "./components/views/ResearchView";
import { StudyView } from "./components/views/StudyView";
import { VoiceStudioView } from "./components/views/VoiceStudioView";
import { VideoStudioView } from "./components/views/VideoStudioView";
import { DocumentAnalyzerView } from "./components/views/DocumentAnalyzerView";
import { AgentsView } from "./components/views/AgentsView";
import { WorkflowView } from "./components/views/WorkflowView";
import { CanvasView } from "./components/views/CanvasView";
import { ModelArenaView } from "./components/views/ModelArenaView";
import { ToolComposerView } from "./components/views/ToolComposerView";
import { BrowserToolsView } from "./components/views/BrowserToolsView";
import { DeveloperPlatformView } from "./components/views/DeveloperPlatformView";
import { AnalyticsMemoryView } from "./components/views/AnalyticsMemoryView";
import { EducationView } from "./components/views/EducationView";
import { BusinessView } from "./components/views/BusinessView";
import { ProjectsView } from "./components/views/ProjectsView";
import { HistoryView } from "./components/views/HistoryView";
import { FavoritesView } from "./components/views/FavoritesView";
import { SettingsView } from "./components/views/SettingsView";
import { AdminDashboardView } from "./components/views/AdminDashboardView";

import {
  NavSection,
  UserProfile,
  Project,
  Conversation,
  ImageGenerationItem,
  PdfDocument,
  PresentationDeck,
  ResearchReport,
  StudyDeck,
  AgentConfig,
  WorkflowPipeline,
  ActivityItem
} from "./types";

import { db } from "./lib/mockDatabase";

export function App() {
  const [activeSection, setActiveSection] = useState<NavSection>("home");
  const [activeProjectId, setActiveProjectId] = useState<string | undefined>(undefined);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const mainScrollRef = useRef<HTMLDivElement>(null);

  // Core Data Stores
  const [user, setUser] = useState<UserProfile>(db.user);
  const [projects] = useState<Project[]>(db.projects);
  const [conversations] = useState<Conversation[]>(db.conversations);
  const [images] = useState<ImageGenerationItem[]>(db.images);
  const [pdfDocs] = useState<PdfDocument[]>(db.documents);
  const [presentations] = useState<PresentationDeck[]>(db.presentations);
  const [reports] = useState<ResearchReport[]>(db.researchReports);
  const [studyDecks] = useState<StudyDeck[]>(db.studyDecks);
  const [agents] = useState<any[]>(db.agents);
  const [workflows] = useState<any[]>(db.workflows);
  const [activities] = useState<any[]>(db.history);

  // Automatically sync workspace to Service Worker & Local Cache
  useEffect(() => {
    cacheWorkspaceDataLocally({
      conversations,
      images,
      pdfDocs,
      presentations,
      reports,
      studyDecks,
      projects,
    });
  }, [conversations, images, pdfDocs, presentations, reports, studyDecks, projects]);

  const activeProject = projects.find((p) => p.id === activeProjectId);

  const renderCurrentView = () => {
    switch (activeSection) {
      case "home":
        return (
          <HomeView
            user={user}
            projects={projects}
            onSelectSection={setActiveSection}
            onSelectProject={setActiveProjectId}
          />
        );
      case "chat":
        return <ChatView conversations={conversations} activeProjectId={activeProjectId} />;
      case "image":
        return <ImageStudioView images={images} activeProjectId={activeProjectId} />;
      case "pdf":
        return <PdfStudioView documents={pdfDocs} activeProjectId={activeProjectId} />;
      case "presentation":
        return <PresentationStudioView presentations={presentations} activeProjectId={activeProjectId} />;
      case "writer":
        return <WriterView />;
      case "coding":
        return <CodingStudioView />;
      case "research":
        return <ResearchView reports={reports} activeProjectId={activeProjectId} />;
      case "study":
        return <StudyView studyDecks={studyDecks} activeProjectId={activeProjectId} />;
      case "voice":
        return <VoiceStudioView />;
      case "video":
        return <VideoStudioView />;
      case "document-analyzer":
        return <DocumentAnalyzerView />;
      case "agents":
        return <AgentsView agents={agents} />;
      case "workflow":
        return <WorkflowView workflows={workflows} />;
      case "canvas":
        return <CanvasView />;
      case "arena":
        return <ModelArenaView />;
      case "composer":
        return <ToolComposerView />;
      case "browser":
        return <BrowserToolsView />;
      case "developer":
        return <DeveloperPlatformView />;
      case "analytics":
        return <AnalyticsMemoryView />;
      case "education":
        return <EducationView />;
      case "business":
        return <BusinessView />;
      case "projects":
        return (
          <ProjectsView
            projects={projects}
            activeProjectId={activeProjectId}
            onSelectProject={setActiveProjectId}
          />
        );
      case "history":
        return <HistoryView activities={activities} />;
      case "favorites":
        return <FavoritesView />;
      case "settings":
        return <SettingsView user={user} />;
      case "admin":
        return <AdminDashboardView currentUser={user} />;
      default:
        return (
          <HomeView
            user={user}
            projects={projects}
            onSelectSection={setActiveSection}
            onSelectProject={setActiveProjectId}
          />
        );
    }
  };

  return (
    <div className="flex h-screen w-screen bg-black text-slate-100 overflow-hidden font-sans relative">
      {/* Deep Space Animated Starfield Canvas & Red Particle Glows */}
      <StarfieldBackground />

      {/* Ambient Red Atmospheric Glow Spot */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[20%] w-[50%] h-[40%] bg-red-600/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[50%] bg-red-950/20 rounded-full blur-[180px]" />
      </div>

      {/* Primary Sidebar Navigation */}
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        user={user}
        projects={projects}
        activeProjectId={activeProjectId}
        onSelectProject={setActiveProjectId}
        onNewProjectClick={() => setActiveSection("projects")}
      />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col h-full overflow-hidden z-10 relative">
        {/* Top Navbar */}
        <Navbar
          activeSection={activeSection}
          user={user}
          activeProject={activeProject}
          allWorkspaceData={{
            conversations,
            images,
            pdfDocs,
            presentations,
            reports,
            studyDecks,
            projects,
          }}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
          onSelectSection={setActiveSection}
          onClearProject={() => setActiveProjectId(undefined)}
        />

        {/* Dynamic Studio Stage */}
        <main ref={mainScrollRef} className="flex-1 overflow-y-auto bg-transparent relative custom-scrollbar">
          {renderCurrentView()}
        </main>
      </div>

      {/* Floating Quick Actions Speed Dial */}
      <QuickActionsFloating
        onSelectSection={setActiveSection}
        onNewProjectClick={() => setActiveSection("projects")}
        mainScrollRef={mainScrollRef}
      />

      {/* Service Worker Last Saved Timestamp Badge */}
      <LastSavedIndicator />

      {/* Global Command Palette Modal */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectSection={setActiveSection}
      />

      {/* Global Universal Fix & Before/After Diff Modal */}
      <FixWithAiModal />

      {/* Global AI Provider Gateway & System Health Modal */}
      <ProviderStatusModal />
    </div>
  );
}

export default App;
