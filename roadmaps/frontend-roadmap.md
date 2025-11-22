

🎨 Roadmap Technique : Frontend (Next.js 15)

Objectif : Construire l'interface utilisateur, l'expérience "Artefact" et l'intégration client-side avec Supabase et Genkit.
Stack : Next.js 15 (App Router), Tailwind CSS, Shadcn/ui, Lucide React, Tiptap, React-Hook-Form.

🏁 Phase 1 : Fondations & Authentification

Objectif : Mettre en place le squelette de l'application, le design system et la sécurité utilisateur.

ID	Tâche	Type	Détails Techniques (Frontend)	Dépendance Backend
F1.1	Setup Initial	Config	Init Next.js 15 (create-next-app), Install Tailwind, Install shadcn/ui (init). Configuration des polices (Inter/Geist).	-
F1.2	Design System	UI	Installation des composants de base Shadcn : Button, Input, Label, Card, Avatar, DropdownMenu, Toaster (Sonner).	-
F1.3	Auth Pages	Page	Création de /app/(auth)/login/page.tsx et /register. Formulaire avec Zod validation.	Config Supabase Auth
F1.4	Supabase Client	Logic	Création de lib/supabase/client.ts (Browser Client) et server.ts (Server Client pour Middleware).	Clés API Supabase
F1.5	App Layout	Layout	Création du DashboardLayout. Composant AppSidebar (Navigation gauche) et Header (User menu + Breadcrumbs).	-
F1.6	Auth Guard	Logic	Middleware Next.js pour rediriger les users non connectés vers /login.	-
📂 Phase 2 : Dashboard & Gestion Documentaire

Objectif : Permettre à l'utilisateur de voir, trier et organiser ses fichiers.

ID	Tâche	Type	Détails Techniques (Frontend)	Dépendance Backend
F2.1	Data Table	UI	Implémentation de TanStack Table (via Shadcn). Colonnes : Nom, Statut (Badge), Date, Actions.	Table documents
F2.2	Upload Zone	Component	Création de FileUploader.tsx avec react-dropzone. Design "Dotted border". Gestion des états (Idle, Uploading, Success).	Bucket Storage
F2.3	Page Dashboard	Page	Assemblage sur /app/dashboard/page.tsx. Intégration des Server Actions pour fetcher la liste des documents.	Action getDocuments
F2.4	Filtres & Recherche	UI	Barre de recherche (Input avec debounce) + Selecteur de statut. Mise à jour de l'URL params (?query=...).	-
F2.5	Menu Actions	UI	Dropdown sur chaque ligne : "Ouvrir", "Renommer", "Supprimer". Modale de confirmation pour suppression.	Action deleteDocument
🔵 Phase 3 : L'Artefact Editor (Cœur du Produit)

Objectif : L'interface "Split View" (Chat + Document) complexe. C'est la partie la plus dense.

ID	Tâche	Type	Détails Techniques (Frontend)	Dépendance Backend
F3.1	Split Layout	Layout	Utilisation de react-resizable-panels pour créer deux zones redimensionnables (Chat Gauche / Doc Droite).	-
F3.2	Tiptap Setup	Component	Création de Editor.tsx avec Tiptap. Extensions : StarterKit, Placeholder, Image, Typography. Styling Tailwind prose.	-
F3.3	Chat Interface	Component	Création de ChatPanel.tsx. Liste des messages (User/AI). Composant ChatInput (Textarea auto-grow).	Table chats
F3.4	Genkit Hook	Logic	Création du hook useGenkitGeneration. Gestion du Streaming (réception du texte bout par bout) pour l'afficher dans le Chat et l'Éditeur.	Genkit Actions
F3.5	Streaming UI	UI	Effet "Machine à écrire" dans l'éditeur Tiptap quand l'IA génère du contenu. Loader/Skeleton pendant la réflexion.	-
F3.6	Toolbar Context	UI	Menu flottant Tiptap (Bubble Menu) : Boutons "Reformuler", "Raccourcir" qui déclenchent une action IA sur la sélection.	Action refineText
F3.7	Variables Node	Component	Création d'une "Node View" Tiptap personnalisée pour afficher les variables (ex: {{Client}}) comme des badges bleus.	-
🔎 Phase 4 : Analyse (OCR) & Vision

Objectif : Interface pour visualiser un PDF uploadé et voir les données extraites.

ID	Tâche	Type	Détails Techniques (Frontend)	Dépendance Backend
F4.1	PDF Viewer	Component	Intégration de react-pdf pour afficher le fichier original dans le panneau de droite (mode Lecture Seule).	URL Fichier
F4.2	Extraction Panel	Component	Sidebar ou Drawer affichant les champs détectés (Dates, Montants). Formulaire pour valider/corriger les données IA.	Action analyzePdf
F4.3	Chat with PDF	Logic	Adapter le ChatPanel pour qu'il envoie le contexte du PDF à Genkit lors des questions.	Genkit Vision Flow
✍️ Phase 5 : Signature & Workflow

Objectif : Pages publiques et canvas de signature.

ID	Tâche	Type	Détails Techniques (Frontend)	Dépendance Backend
F5.1	Sign Request UI	UI	Modale "Envoyer pour signature". Champs : Email destinataire, Message.	Table sign_requests
F5.2	Page Publique	Page	Route /sign/[token]. Layout minimaliste (Sans sidebar). Vérification de validité du token.	Route API /verify
F5.3	Signature Pad	Component	Intégration de react-signature-canvas. Options : Dessiner (Pen tool) ou Taper (Font cursive). Export en Base64/PNG.	-
F5.4	PDF Previewer	Component	Affichage du PDF final à signer. Bouton "Confirmer et Signer" (Fixed bottom bar sur mobile).	Action signDocument
F5.5	Success Page	Page	Page de remerciement avec bouton "Télécharger le document signé".	-
🚀 Phase 6 : Optimisation & UX (Polish)

Objectif : Rendre l'app fluide et sans bugs.

ID	Tâche	Type	Détails Techniques (Frontend)	Dépendance Backend
F6.1	Loading States	UI	Ajout de loading.tsx (Suspense) dans les routes Next.js. Skeletons Shadcn pour le tableau et le chat.	-
F6.2	Error Handling	Logic	Ajout de error.tsx pour attraper les crashs. Toasts d'erreur si une Server Action échoue.	-
F6.3	Mobile Responsive	CSS	Vérification que la Sidebar devient un Drawer sur mobile et que le Split View passe en mode Onglets (Chat / Doc).	-
F6.4	SEO / Metadata	Config	Configuration du fichier layout.tsx avec titre dynamique, favicon, OpenGraph.	-
🔗 Points de connexion avec la Roadmap Backend

F1.3 attend que B1.2 (Auth) soit prêt.

F2.1 attend que B2.1 (Table Documents) soit prête.

F3.4 (Le gros morceau) attend que B3.1 (Genkit Flow) soit fonctionnel pour recevoir le stream.

F5.2 attend que B4.2 (API Token Verification) soit prête.
