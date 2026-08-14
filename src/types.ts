/**
 * AQENIX AI HUB - Types Definition
 */

export type SubscriptionTier = 'FREE' | 'PRO' | 'ENTERPRISE';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'admin' | 'user' | 'editor';
  subscription: SubscriptionTier;
  creditsRemaining: number;
  creditsMax: number;
  createdAt: string;
}

export type AIProviderId = 'gemini' | 'openai' | 'anthropic' | 'stability' | 'mistral';

export interface AIModel {
  id: string;
  name: string;
  provider: AIProviderId;
  description: string;
  category: 'chat' | 'reasoning' | 'image' | 'audio' | 'video' | 'coding';
  badge?: string;
  requiresPaidKey?: boolean;
}

export type NavSection =
  | 'home'
  | 'chat'
  | 'image'
  | 'pdf'
  | 'presentation'
  | 'writer'
  | 'coding'
  | 'research'
  | 'study'
  | 'education'
  | 'business'
  | 'voice'
  | 'video'
  | 'document-analyzer'
  | 'agents'
  | 'workflow'
  | 'canvas'
  | 'arena'
  | 'composer'
  | 'browser'
  | 'developer'
  | 'analytics'
  | 'projects'
  | 'history'
  | 'favorites'
  | 'settings'
  | 'admin';

export interface Collaborator {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'Owner' | 'Editor' | 'Viewer';
  status: 'Online' | 'Away' | 'Viewing Asset' | 'Generating' | 'Offline';
  lastActive: string;
}

export interface CommentReply {
  id: string;
  author: { name: string; avatar: string };
  text: string;
  timestamp: string;
}

export interface CommentReaction {
  emoji: string;
  count: number;
  users: string[];
}

export interface AssetComment {
  id: string;
  projectId: string;
  assetId: string;
  assetType: 'image' | 'presentation' | 'pdf' | 'chat' | 'research' | 'code' | 'study';
  assetTitle: string;
  author: { name: string; avatar: string; email: string; role: string };
  text: string;
  timestamp: string;
  resolved: boolean;
  reactions?: CommentReaction[];
  replies?: CommentReply[];
}

export interface RealtimeProjectActivity {
  id: string;
  projectId: string;
  user: { name: string; avatar: string };
  action: string;
  timestamp: string;
  badgeType: 'comment' | 'share' | 'status' | 'asset' | 'generation';
}

export type ProjectStatus = 'In Progress' | 'Under Review' | 'Approved' | 'Archived';

export interface Project {
  id: string;
  name: string;
  description: string;
  color: string;
  createdAt: string;
  updatedAt?: string;
  lastModified?: string;
  assetCount: number;
  status?: ProjectStatus;
  collaborators?: Collaborator[];
  activities?: RealtimeProjectActivity[];
  comments?: AssetComment[];
}

// Aliases for component convenience
export type AgentConfig = CustomAgent;
export type WorkflowPipeline = WorkflowAutomation;
export type ActivityItem = GlobalHistoryItem;

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  modelUsed?: string;
  groundingSources?: { title: string; url: string }[];
  attachments?: { name: string; type: string; url: string }[];
}

export interface Conversation {
  id: string;
  title: string;
  projectId?: string;
  createdAt: string;
  updatedAt: string;
  model: string;
  messages: ChatMessage[];
  isFavorite?: boolean;
}

export interface ImageGenerationItem {
  id: string;
  prompt: string;
  enhancedPrompt?: string;
  aspectRatio: string;
  imageSize: string;
  imageUrl: string;
  createdAt: string;
  projectId?: string;
  isFavorite?: boolean;
}

export interface Slide {
  id: string;
  slideNumber: number;
  title: string;
  content: string[];
  notes?: string;
  imagePrompt?: string;
  imageUrl?: string;
  layout: 'title' | 'bullet' | 'split' | 'quote' | 'image-focus';
}

export interface PresentationDeck {
  id: string;
  title: string;
  topic: string;
  theme: 'dark-cyber' | 'sleek-slate' | 'obsidian-emerald' | 'tech-light';
  slides: Slide[];
  createdAt: string;
  projectId?: string;
  isFavorite?: boolean;
}

export interface PdfDocument {
  id: string;
  title: string;
  summary: string;
  content: string;
  extractedText?: string;
  createdAt: string;
  pageCount: number;
  projectId?: string;
  isFavorite?: boolean;
}

export interface ResearchReport {
  id: string;
  topic: string;
  summary: string;
  keyFindings: string[];
  sources: { title: string; url: string; snippet: string }[];
  fullReport: string;
  createdAt: string;
  projectId?: string;
  isFavorite?: boolean;
}

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface StudyDeck {
  id: string;
  title: string;
  topic: string;
  notes: string;
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
  createdAt: string;
  projectId?: string;
  isFavorite?: boolean;
}

export interface CustomAgent {
  id: string;
  name: string;
  description?: string;
  role?: string;
  avatar?: string;
  systemInstruction: string;
  model: string;
  tools?: string[];
  enabledTools?: string[];
  knowledgeFiles?: string[];
  permissions?: string[];
  createdAt: string;
  isFavorite?: boolean;
}

export interface WorkflowNode {
  id: string;
  type: 'prompt' | 'research' | 'ai-analysis' | 'writer' | 'image-gen' | 'presentation' | 'pdf-export';
  label: string;
  config: Record<string, any>;
  status?: 'idle' | 'running' | 'completed' | 'failed';
  output?: any;
}

export interface WorkflowLink {
  from: string;
  to: string;
}

export interface WorkflowAutomation {
  id: string;
  name: string;
  description: string;
  nodes: WorkflowNode[];
  links: WorkflowLink[];
  createdAt: string;
  lastRun?: string;
  isFavorite?: boolean;
}

export interface GlobalHistoryItem {
  id: string;
  type: 'chat' | 'image' | 'pdf' | 'presentation' | 'writer' | 'code' | 'research' | 'study' | 'voice' | 'video' | 'workflow' | 'agent' | 'data';
  title: string;
  description: string;
  timestamp: string;
  projectId?: string;
  linkToNav: NavSection;
}

export interface UniversalPromptResult {
  intent: string;
  capabilities: ('Chat' | 'Research' | 'Writer' | 'Presentation' | 'PDF' | 'Image' | 'Code' | 'Study')[];
  pipelineSteps: { step: number; name: string; description: string; status: 'pending' | 'active' | 'done' }[];
  finalOutput?: {
    summary?: string;
    report?: string;
    presentation?: PresentationDeck;
    pdf?: PdfDocument;
    image?: string;
  };
}

export interface SystemAuditLog {
  id: string;
  user: string;
  action: string;
  module: string;
  timestamp: string;
  ip: string;
  status: 'success' | 'warning' | 'error';
}

export interface RecentFileItem {
  id: string;
  title: string;
  type: 'chat' | 'image' | 'pdf' | 'presentation' | 'research' | 'study' | 'writer' | 'code' | 'agent' | 'workflow';
  section: NavSection;
  accessedAt: string;
  subtitle?: string;
  projectId?: string;
}

export interface SearchHistoryItem {
  id: string;
  query: string;
  section: NavSection;
  timestamp: string;
  studioName?: string;
}
