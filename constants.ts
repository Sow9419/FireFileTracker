
import { Phase, TaskType } from './types';

export const FRONTEND_PHASES: Phase[] = [
  {
    id: 1,
    title: "Phase 1 : Fondations & Authentification",
    objective: "Mettre en place le squelette de l'application, le design system et la sécurité utilisateur.",
    tasks: [
      {
        id: "F1.1",
        title: "Setup Initial",
        type: TaskType.CONFIG,
        details: "Init Next.js 15 (create-next-app), Install Tailwind, Install shadcn/ui (init). Config polices (Inter/Geist).",
        backendDep: "-",
        isCompleted: false
      },
      {
        id: "F1.2",
        title: "Design System",
        type: TaskType.UI,
        details: "Installation composants Shadcn : Button, Input, Label, Card, Avatar, DropdownMenu, Toaster (Sonner).",
        backendDep: "-",
        isCompleted: false
      },
      {
        id: "F1.3",
        title: "Auth Pages",
        type: TaskType.PAGE,
        details: "Création /app/(auth)/login/page.tsx et /register. Formulaire avec Zod validation.",
        backendDep: "Config Supabase Auth",
        isCompleted: false
      },
      {
        id: "F1.4",
        title: "Supabase Client",
        type: TaskType.LOGIC,
        details: "Création lib/supabase/client.ts (Browser) et server.ts (Middleware).",
        backendDep: "Clés API Supabase",
        isCompleted: false
      },
      {
        id: "F1.5",
        title: "App Layout",
        type: TaskType.LAYOUT,
        details: "DashboardLayout. Composant AppSidebar (Nav gauche) et Header (User menu + Breadcrumbs).",
        backendDep: "-",
        isCompleted: false
      },
      {
        id: "F1.6",
        title: "Auth Guard",
        type: TaskType.LOGIC,
        details: "Middleware Next.js pour rediriger les users non connectés vers /login.",
        backendDep: "-",
        isCompleted: false
      }
    ]
  },
  {
    id: 2,
    title: "Phase 2 : Dashboard & Gestion Documentaire",
    objective: "Permettre à l'utilisateur de voir, trier et organiser ses fichiers.",
    tasks: [
      {
        id: "F2.1",
        title: "Data Table",
        type: TaskType.UI,
        details: "Implémentation TanStack Table. Colonnes : Nom, Statut, Date, Actions.",
        backendDep: "Table documents",
        isCompleted: false
      },
      {
        id: "F2.2",
        title: "Upload Zone",
        type: TaskType.COMPONENT,
        details: "FileUploader.tsx avec react-dropzone. Design 'Dotted border'. États (Idle, Uploading, Success).",
        backendDep: "Bucket Storage",
        isCompleted: false
      },
      {
        id: "F2.3",
        title: "Page Dashboard",
        type: TaskType.PAGE,
        details: "Assemblage /app/dashboard/page.tsx. Server Actions pour fetcher les documents.",
        backendDep: "Action getDocuments",
        isCompleted: false
      },
      {
        id: "F2.4",
        title: "Filtres & Recherche",
        type: TaskType.UI,
        details: "Barre de recherche (debounce) + Selecteur statut. Update URL params.",
        backendDep: "-",
        isCompleted: false
      },
      {
        id: "F2.5",
        title: "Menu Actions",
        type: TaskType.UI,
        details: "Dropdown par ligne : Ouvrir, Renommer, Supprimer. Modale confirmation.",
        backendDep: "Action deleteDocument",
        isCompleted: false
      }
    ]
  },
  {
    id: 3,
    title: "Phase 3 : L'Artefact Editor (Cœur du Produit)",
    objective: "L'interface 'Split View' (Chat + Document) complexe.",
    tasks: [
      {
        id: "F3.1",
        title: "Split Layout",
        type: TaskType.LAYOUT,
        details: "react-resizable-panels pour zones (Chat Gauche / Doc Droite).",
        backendDep: "-",
        isCompleted: false
      },
      {
        id: "F3.2",
        title: "Tiptap Setup",
        type: TaskType.COMPONENT,
        details: "Editor.tsx avec Tiptap. Ext: StarterKit, Placeholder, Image, Typography. Tailwind prose.",
        backendDep: "-",
        isCompleted: false
      },
      {
        id: "F3.3",
        title: "Chat Interface",
        type: TaskType.COMPONENT,
        details: "ChatPanel.tsx. Liste messages. ChatInput (Textarea auto-grow).",
        backendDep: "Table chats",
        isCompleted: false
      },
      {
        id: "F3.4",
        title: "Genkit Hook",
        type: TaskType.LOGIC,
        details: "useGenkitGeneration. Gestion Streaming pour Chat et Éditeur.",
        backendDep: "Genkit Actions",
        isCompleted: false
      },
      {
        id: "F3.5",
        title: "Streaming UI",
        type: TaskType.UI,
        details: "Effet 'Machine à écrire' Tiptap. Loader/Skeleton pendant réflexion.",
        backendDep: "-",
        isCompleted: false
      },
      {
        id: "F3.6",
        title: "Toolbar Context",
        type: TaskType.UI,
        details: "Bubble Menu Tiptap : Boutons Reformuler, Raccourcir.",
        backendDep: "Action refineText",
        isCompleted: false
      },
      {
        id: "F3.7",
        title: "Variables Node",
        type: TaskType.COMPONENT,
        details: "Node View Tiptap custom pour variables ({{Client}}) comme badges.",
        backendDep: "-",
        isCompleted: false
      }
    ]
  },
  {
    id: 4,
    title: "Phase 4 : Analyse (OCR) & Vision",
    objective: "Interface pour visualiser un PDF uploadé et voir les données extraites.",
    tasks: [
      {
        id: "F4.1",
        title: "PDF Viewer",
        type: TaskType.COMPONENT,
        details: "Intégration react-pdf (Lecture Seule, panneau droite).",
        backendDep: "URL Fichier",
        isCompleted: false
      },
      {
        id: "F4.2",
        title: "Extraction Panel",
        type: TaskType.COMPONENT,
        details: "Sidebar affichant champs détectés. Formulaire validation.",
        backendDep: "Action analyzePdf",
        isCompleted: false
      },
      {
        id: "F4.3",
        title: "Chat with PDF",
        type: TaskType.LOGIC,
        details: "Adapter ChatPanel pour envoyer contexte PDF à Genkit.",
        backendDep: "Genkit Vision Flow",
        isCompleted: false
      }
    ]
  },
  {
    id: 5,
    title: "Phase 5 : Signature & Workflow",
    objective: "Pages publiques et canvas de signature.",
    tasks: [
      {
        id: "F5.1",
        title: "Sign Request UI",
        type: TaskType.UI,
        details: "Modale 'Envoyer pour signature'. Champs : Email, Message.",
        backendDep: "Table sign_requests",
        isCompleted: false
      },
      {
        id: "F5.2",
        title: "Page Publique",
        type: TaskType.PAGE,
        details: "Route /sign/[token]. Layout minimaliste. Vérif token.",
        backendDep: "Route API /verify",
        isCompleted: false
      },
      {
        id: "F5.3",
        title: "Signature Pad",
        type: TaskType.COMPONENT,
        details: "react-signature-canvas. Dessiner ou Taper. Export PNG.",
        backendDep: "-",
        isCompleted: false
      },
      {
        id: "F5.4",
        title: "PDF Previewer",
        type: TaskType.COMPONENT,
        details: "Affichage PDF final. Bouton 'Confirmer' (Sticky mobile).",
        backendDep: "Action signDocument",
        isCompleted: false
      },
      {
        id: "F5.5",
        title: "Success Page",
        type: TaskType.PAGE,
        details: "Page de remerciement + bouton téléchargement.",
        backendDep: "-",
        isCompleted: false
      }
    ]
  },
  {
    id: 6,
    title: "Phase 6 : Optimisation & UX (Polish)",
    objective: "Rendre l'app fluide et sans bugs.",
    tasks: [
      {
        id: "F6.1",
        title: "Loading States",
        type: TaskType.UI,
        details: "loading.tsx (Suspense), Skeletons Shadcn.",
        backendDep: "-",
        isCompleted: false
      },
      {
        id: "F6.2",
        title: "Error Handling",
        type: TaskType.LOGIC,
        details: "error.tsx pour crashs. Toasts d'erreur.",
        backendDep: "-",
        isCompleted: false
      },
      {
        id: "F6.3",
        title: "Mobile Responsive",
        type: TaskType.CSS,
        details: "Sidebar -> Drawer, Split View -> Onglets.",
        backendDep: "-",
        isCompleted: false
      },
      {
        id: "F6.4",
        title: "SEO / Metadata",
        type: TaskType.CONFIG,
        details: "Titre dynamique, favicon, OpenGraph.",
        backendDep: "-",
        isCompleted: false
      }
    ]
  }
];

export const BACKEND_PHASES: Phase[] = [
  {
    id: 1,
    title: "Phase 1 : Architecture de Données & Sécurité",
    objective: "Créer le schéma SQL et sécuriser les accès avant que le Frontend ne puisse lire quoi que ce soit.",
    tasks: [
      {
        id: "B1.1",
        title: "Schema Users",
        type: TaskType.DATABASE,
        details: "Création de la table public.profiles (id, email, full_name, avatar_url, plan). Liaison FK avec auth.users.",
        backendDep: "F1.3",
        isCompleted: false
      },
      {
        id: "B1.2",
        title: "Auth Triggers",
        type: TaskType.DATABASE,
        details: "Création d'une Function et d'un Trigger PostgreSQL pour créer automatiquement une ligne dans profiles.",
        backendDep: "F1.3",
        isCompleted: false
      },
      {
        id: "B1.3",
        title: "RLS Policies (Base)",
        type: TaskType.SECURITY,
        details: "Activation de RLS. Règles : Users can view own profile et Users can update own profile.",
        backendDep: "F1.4",
        isCompleted: false
      },
      {
        id: "B1.4",
        title: "Server Client",
        type: TaskType.CONFIG,
        details: "Configuration du client Supabase pour les Server Actions (gestion des cookies sécurisés).",
        backendDep: "F1.4",
        isCompleted: false
      }
    ]
  },
  {
    id: 2,
    title: "Phase 2 : Gestion Documentaire (CRUD)",
    objective: "Permettre le stockage des fichiers et des métadonnées.",
    tasks: [
      {
        id: "B2.1",
        title: "Schema Documents",
        type: TaskType.DATABASE,
        details: "Table documents : id, user_id, title, content (JSONB), status (enum), folder_id, tags. Indexation user_id.",
        backendDep: "F2.1",
        isCompleted: false
      },
      {
        id: "B2.2",
        title: "Storage Buckets",
        type: TaskType.CONFIG,
        details: "Création du Bucket user-files. Policy : AUTH_UID = owner.",
        backendDep: "F2.2",
        isCompleted: false
      },
      {
        id: "B2.3",
        title: "Action: Upload",
        type: TaskType.SERVER_ACTION,
        details: "uploadFileAction(formData): Upload le fichier dans Supabase Storage, récupère le path, crée entrée documents.",
        backendDep: "F2.2",
        isCompleted: false
      },
      {
        id: "B2.4",
        title: "Action: List/Get",
        type: TaskType.SERVER_ACTION,
        details: "getDocumentsAction(filters) : Query Supabase avec filtres. getDocumentById(id) : Vérifie propriété.",
        backendDep: "F2.3",
        isCompleted: false
      },
      {
        id: "B2.5",
        title: "Vector Search (Bonus)",
        type: TaskType.DATABASE,
        details: "Activation extension pgvector. Colonne embedding. Préparation recherche sémantique.",
        backendDep: "F2.4",
        isCompleted: false
      }
    ]
  },
  {
    id: 3,
    title: "Phase 3 : Genkit & Logique 'Artefact'",
    objective: "Le cerveau de l'application. Intégration native de Genkit dans Next.js.",
    tasks: [
      {
        id: "B3.1",
        title: "Genkit Config",
        type: TaskType.CONFIG,
        details: "Setup genkit.config.ts. Installation plugin googleai. Config modèle gemini-1.5-pro.",
        backendDep: "F3.4",
        isCompleted: false
      },
      {
        id: "B3.2",
        title: "Schema Chats",
        type: TaskType.DATABASE,
        details: "Table chats (liée au document) et messages (role: user/model, content). Historique conversation.",
        backendDep: "F3.3",
        isCompleted: false
      },
      {
        id: "B3.3",
        title: "Flow: Generate",
        type: TaskType.AI_FLOW,
        details: "generateArtifactFlow : Prompt + contexte. Prompt engineering. Support du Streaming.",
        backendDep: "F3.4",
        isCompleted: false
      },
      {
        id: "B3.4",
        title: "Action: Chat",
        type: TaskType.SERVER_ACTION,
        details: "sendMessageAction(chatId, prompt) : Sauve msg User, appelle Genkit Flow (Stream), sauve msg AI.",
        backendDep: "F3.5",
        isCompleted: false
      },
      {
        id: "B3.5",
        title: "Flow: Refine",
        type: TaskType.AI_FLOW,
        details: "refineTextFlow : Input = {selection, instruction}. Output = Texte réécrit uniquement. Mode JSON.",
        backendDep: "F3.6",
        isCompleted: false
      }
    ]
  },
  {
    id: 4,
    title: "Phase 4 : Vision & Extraction",
    objective: "Transformer les pixels (PDF) en données structurées.",
    tasks: [
      {
        id: "B4.1",
        title: "Flow: OCR/Analyze",
        type: TaskType.AI_FLOW,
        details: "analyzeDocumentFlow : Input = Image/PDF. Gemini 1.5 Flash (Multimodal). Output schema (Zod).",
        backendDep: "F4.2",
        isCompleted: false
      },
      {
        id: "B4.2",
        title: "Action: Process",
        type: TaskType.SERVER_ACTION,
        details: "processUploadedFile(docId) : Download Storage, envoie au Flow Vision, sauvegarde JSON.",
        backendDep: "F4.2",
        isCompleted: false
      }
    ]
  },
  {
    id: 5,
    title: "Phase 5 : Moteur de Signature & PDF",
    objective: "Sécuriser et sceller les documents.",
    tasks: [
      {
        id: "B5.1",
        title: "Schema Signatures",
        type: TaskType.DATABASE,
        details: "Table sign_requests : token (uuid), signer_email, status, signed_at, signature_image_url.",
        backendDep: "F5.1",
        isCompleted: false
      },
      {
        id: "B5.2",
        title: "Schema Audit",
        type: TaskType.DATABASE,
        details: "Table audit_logs : document_id, action (VIEWED, SIGNED), ip_address, user_agent, timestamp.",
        backendDep: "F5.3",
        isCompleted: false
      },
      {
        id: "B5.3",
        title: "Action: Create Req",
        type: TaskType.SERVER_ACTION,
        details: "createSignRequest(docId, email) : Génère token, envoie email (Resend), lien /sign/[token].",
        backendDep: "F5.1",
        isCompleted: false
      },
      {
        id: "B5.4",
        title: "Action: Verify",
        type: TaskType.SERVER_ACTION,
        details: "verifySignToken(token) : Vérifie token et expiration. Renvoie infos doc au Frontend.",
        backendDep: "F5.2",
        isCompleted: false
      },
      {
        id: "B5.5",
        title: "PDF Engine",
        type: TaskType.LOGIC,
        details: "Script pdf-lib : Charge PDF + PNG signature. Dessine image X/Y. Aplatit PDF. Upload final.",
        backendDep: "F5.4",
        isCompleted: false
      }
    ]
  },
  {
    id: 6,
    title: "Phase 6 : Optimisation & Production",
    objective: "Performance et maintenance.",
    tasks: [
      {
        id: "B6.1",
        title: "DB Indexing",
        type: TaskType.DATABASE,
        details: "Ajout d'index sur documents(user_id), status, sign_requests(token).",
        backendDep: "-",
        isCompleted: false
      },
      {
        id: "B6.2",
        title: "Cron Cleanup",
        type: TaskType.SERVERLESS,
        details: "Edge Function (pg_cron/Inngest) pour supprimer fichiers temporaires > 30 jours.",
        backendDep: "-",
        isCompleted: false
      },
      {
        id: "B6.3",
        title: "Rate Limiting",
        type: TaskType.SECURITY,
        details: "Protection Server Actions IA (Redis/DB) pour éviter abus API.",
        backendDep: "F6.2",
        isCompleted: false
      }
    ]
  }
];

export const TYPE_COLORS: Record<TaskType, string> = {
  [TaskType.CONFIG]: "bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-500/10 dark:text-gray-400 dark:border-gray-500/20",
  [TaskType.UI]: "bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-500/10 dark:text-purple-400 dark:border-purple-500/20",
  [TaskType.PAGE]: "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20",
  [TaskType.LOGIC]: "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20",
  [TaskType.LAYOUT]: "bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-500/20",
  [TaskType.COMPONENT]: "bg-pink-100 text-pink-700 border-pink-200 dark:bg-pink-500/10 dark:text-pink-400 dark:border-pink-500/20",
  [TaskType.CSS]: "bg-teal-100 text-teal-700 border-teal-200 dark:bg-teal-500/10 dark:text-teal-400 dark:border-teal-500/20",
  // Backend Colors
  [TaskType.DATABASE]: "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20",
  [TaskType.SECURITY]: "bg-red-100 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20",
  [TaskType.SERVER_ACTION]: "bg-violet-100 text-violet-700 border-violet-200 dark:bg-violet-500/10 dark:text-violet-400 dark:border-violet-500/20",
  [TaskType.AI_FLOW]: "bg-fuchsia-100 text-fuchsia-700 border-fuchsia-200 dark:bg-fuchsia-500/10 dark:text-fuchsia-400 dark:border-fuchsia-500/20",
  [TaskType.SERVERLESS]: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-500/10 dark:text-slate-400 dark:border-slate-500/20",
};