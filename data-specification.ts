
import { Monitor, Layout, Database, PenTool, Box, Cpu, Globe, Layers, Component } from 'lucide-react';

export interface SpecRoute {
  id: string;
  group: 'Landing / Auth' | 'App (Protégé)' | 'Public';
  name: string;
  path: string;
  description: string;
  layout: string;
}

export interface SpecComponentCategory {
  category: string;
  items: string[];
  icon: any;
}

export interface SpecPageDetail {
  componentName: string;
  function: string;
  details: string[];
}

export interface SpecPage {
  id: string;
  title: string;
  path: string;
  description: string;
  details: SpecPageDetail[];
}

export interface SpecLogic {
  title: string;
  description: string;
  items: string[];
  icon: any;
}

export const SPEC_ROUTES: SpecRoute[] = [
  { id: 'r1', group: 'Landing / Auth', name: 'Login', path: '/app/(auth)/login/page.tsx', description: 'Connexion (Email/Google).', layout: 'AuthLayout' },
  { id: 'r2', group: 'Landing / Auth', name: 'Register', path: '/app/(auth)/register/page.tsx', description: 'Inscription.', layout: 'AuthLayout' },
  { id: 'r3', group: 'App (Protégé)', name: 'Dashboard', path: '/app/dashboard/page.tsx', description: 'Vue d\'ensemble et liste des documents.', layout: 'DashboardLayout' },
  { id: 'r4', group: 'App (Protégé)', name: 'Artifact Editor', path: '/app/dashboard/doc/[id]/page.tsx', description: 'Cœur du produit. Vue Split (Chat + Doc).', layout: 'EditorLayout' },
  { id: 'r5', group: 'App (Protégé)', name: 'Profile', path: '/app/dashboard/settings/page.tsx', description: 'Paramètres utilisateur & signature.', layout: 'DashboardLayout' },
  { id: 'r6', group: 'Public', name: 'Sign Page', path: '/app/sign/[token]/page.tsx', description: 'Page externe pour le client final.', layout: 'PublicLayout' },
];

export const SPEC_UI_COMPONENTS: SpecComponentCategory[] = [
  { category: 'Inputs', items: ['Button', 'Input', 'Textarea', 'Select', 'Switch', 'Slider'], icon: PenTool },
  { category: 'Feedback', items: ['Toast (Sonner)', 'Skeleton (Loading)', 'Badge (Statuts)', 'Progress'], icon: Monitor },
  { category: 'Layout', items: ['Card', 'Sheet (Mobile menu)', 'Dialog (Modales)', 'Resizable (Split view)'], icon: Layout },
  { category: 'Data', items: ['Table (TanStack)', 'DropdownMenu', 'Avatar'], icon: Database },
];

export const SPEC_PAGES: SpecPage[] = [
  {
    id: 'p1',
    title: 'Layout Global Dashboard',
    path: '/dashboard/layout.tsx',
    description: 'Le cadre principal de l\'application une fois connecté.',
    details: [
      { componentName: 'AppSidebar', function: 'Navigation principale', details: ['Rétractable (Collapsible)', 'Items: Documents, Modèles, Paramètres', 'Footer: User Profile'] },
      { componentName: 'TopHeader', function: 'Navigation secondaire', details: ['Fil d\'ariane', 'Mobile Trigger', 'Theme Toggle'] }
    ]
  },
  {
    id: 'p2',
    title: 'Page Dashboard',
    path: '/dashboard/page.tsx',
    description: 'La tour de contrôle.',
    details: [
      { componentName: 'StatCards', function: 'KPIs', details: ['Grid de 3 cartes', 'En attente, Signés, Brouillons'] },
      { componentName: 'DocumentsTable', function: 'Liste principale', details: ['TanStack Table', 'Colonnes: Doc, Destinataire, Statut, Actions', 'Pagination & Tri'] },
      { componentName: 'FiltersToolbar', function: 'Recherche', details: ['Input recherche', 'Filtre statut'] }
    ]
  },
  {
    id: 'p3',
    title: 'Artifact Editor',
    path: '/dashboard/doc/[id]/page.tsx',
    description: 'Vue en écran scindé (Split View). Le cœur du produit.',
    details: [
      { componentName: 'ResizablePanelGroup', function: 'Layout', details: ['Gauche: Chat (30%)', 'Droite: Doc (70%)'] },
      { componentName: 'ChatPanel', function: 'Zone Gauche', details: ['MessageList (User/AI bubbles)', 'Streaming UX', 'PromptInput'] },
      { componentName: 'ArtifactEditor', function: 'Zone Droite', details: ['TiptapCanvas (A4 styling)', 'EditorToolbar (Sticky)', 'BubbleMenu (Contextuel)'] }
    ]
  },
  {
    id: 'p4',
    title: 'Page Analyse / OCR',
    path: '/dashboard/doc/[id]/analyze',
    description: 'Alternative à l\'éditeur pour les PDF uploadés.',
    details: [
      { componentName: 'PDFViewer', function: 'Visualisation', details: ['react-pdf', 'Zoom controls'] },
      { componentName: 'ExtractedDataSidebar', function: 'Validation', details: ['react-hook-form', 'Champs pré-remplis', 'Surlignage des risques'] }
    ]
  },
  {
    id: 'p5',
    title: 'Page Publique Signature',
    path: '/sign/[token]/page.tsx',
    description: 'Accessible sans login.',
    details: [
      { componentName: 'FocusLayout', function: 'Layout', details: ['Minimaliste', 'Logo uniquement'] },
      { componentName: 'SignableDocument', function: 'PDF Read-only', details: ['Scroll obligatoire'] },
      { componentName: 'SignaturePad', function: 'Input', details: ['Dessiner (Canvas)', 'Taper (Font)', 'Validation'] }
    ]
  }
];

export const SPEC_LOGIC: SpecLogic[] = [
  { title: 'State Management', description: 'Zustand Store', items: ['useDocumentStore: contenu, isSaving, isGenerating'], icon: Box },
  { title: 'Streaming IA', description: 'Genkit Hook', items: ['useGenkit: connexion Server Actions, flux texte temps réel'], icon: Cpu },
  { title: 'Notifications', description: 'Sonner', items: ['Succès, Erreur, Info'], icon: Globe },
  { title: 'Drag & Drop', description: 'Global', items: ['Zone upload accessible partout'], icon: Layers }
];
