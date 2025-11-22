# 🎨 FireFile Frontend – Spécification Détaillée

**Stack :** Next.js 15, Tailwind CSS, Shadcn/ui, Lucide React, Tiptap, React-Hook-Form.

---

## 1. 🗺️ Arborescence des Pages (Routing)

Voici la structure des dossiers dans `/app`.

| Route | Chemin Dossier | Description | Layout Spécifique |
| :--- | :--- | :--- | :--- |
| **Landing / Auth** | | | |
| Login | `/app/(auth)/login/page.tsx` | Connexion (Email/Google). | `AuthLayout` (Centré) |
| Register | `/app/(auth)/register/page.tsx` | Inscription. | `AuthLayout` |
| **App (Protégé)** | | | |
| Dashboard | `/app/dashboard/page.tsx` | Vue d'ensemble et liste des documents. | `DashboardLayout` (Sidebar) |
| Artifact Editor | `/app/dashboard/doc/[id]/page.tsx` | **Cœur du produit**. Vue Split (Chat + Doc). | `EditorLayout` (Full width) |
| Profile | `/app/dashboard/settings/page.tsx` | Paramètres utilisateur & signature. | `DashboardLayout` |
| **Public** | | | |
| Sign Page | `/app/sign/[token]/page.tsx` | Page externe pour le client final. | `PublicLayout` (Minimal) |

---

## 2. 🧱 Composants UI (Design System)

Basé sur **shadcn/ui**. Ces composants sont les briques élémentaires.

*   **Inputs :** `Button`, `Input`, `Textarea`, `Select`, `Switch`, `Slider`.
*   **Feedback :** `Toast` (Sonner), `Skeleton` (Loading), `Badge` (Statuts), `Progress`.
*   **Layout :** `Card`, `Sheet` (Mobile menu), `Dialog` (Modales), `Resizable` (Split view).
*   **Data :** `Table` (TanStack), `DropdownMenu`, `Avatar`.

---

## 3. 🧩 Détail par Page & Composants Métier

### A. Layout Global Dashboard (`/dashboard/layout.tsx`)
Le cadre principal de l'application une fois connecté.

*   **Composant : `AppSidebar`**
    *   *Fonction :* Navigation principale.
    *   *UX :* Rétractable (Collapsible).
    *   *Items :* "Documents" (Home), "Modèles", "Paramètres", "Archives".
    *   *Footer :* Profil utilisateur (Avatar + Logout).
*   **Composant : `TopHeader`**
    *   *Fonction :* Fil d'ariane (Breadcrumbs) et Mobile Trigger.
    *   *Elements :* `SidebarTrigger`, `Breadcrumb`, `ThemeToggle`.

---

### B. Page Dashboard (`/dashboard/page.tsx`)
La tour de contrôle.

*   **Composant : `StatCards`**
    *   Grid de 3 cartes : "En attente", "Signés ce mois", "Brouillons".
    *   *UI :* Icône Lucide + Chiffre (Gros) + Label (Petit).
*   **Composant : `DocumentsTable`** (Complexe)
    *   Utilise `TanStack Table`.
    *   **Colonnes :**
        *   `Document` (Icône PDF/DOC + Titre gras + Sous-titre date).
        *   `Destinataire` (Avatar ou Email).
        *   `Statut` (Badge : Vert=Signé, Jaune=Attente, Gris=Brouillon).
        *   `Actions` (Dropdown : Ouvrir, Renommer, Supprimer).
    *   **Fonctionnalité :** Pagination, Tri par colonne.
*   **Composant : `FiltersToolbar`**
    *   Barre de recherche (Input avec loupe).
    *   Filtre par statut (Select multiple).
*   **Composant : `CreateDocDialog`** (Modale)
    *   Bouton principal "Nouveau Document".
    *   Choix : "Vierge", "Depuis Modèle", "Upload PDF".

---

### C. Page Artifact Editor (`/dashboard/doc/[id]/page.tsx`)
**Le composant le plus complexe.** Vue en écran scindé (Split View).

*   **Layout : `ResizablePanelGroup`**
    *   Panneau Gauche (30-40%) : Chat / Copilote.
    *   Panneau Droit (60-70%) : L'Artefact (Document).
    *   Poignée centrale pour redimensionner.

#### Zone Gauche : Le Chat (`ChatPanel.tsx`)
*   **Composant : `MessageList`**
    *   Scrollable area.
    *   `UserBubble` : Fond bleu, texte blanc, aligné droite.
    *   `AIBubble` : Fond gris, texte noir, icône Robot, aligné gauche. Support du Markdown.
    *   **UX Streaming :** Indicateur "L'IA écrit..." (3 points qui bougent).
*   **Composant : `PromptInput`**
    *   `Textarea` auto-extensible en bas.
    *   Bouton "Envoyer" (Icône Send).
    *   Bouton "Micro" (Optionnel pour V2).

#### Zone Droite : L'Artefact (`ArtifactEditor.tsx`)
*   **Composant : `EditorToolbar`** (Sticky Top)
    *   Outils classiques : Gras, Italique, H1, H2, Listes.
    *   **Menu IA :** Bouton "Magic" qui ouvre des presets (Reformuler, Raccourcir).
    *   Bouton "Export PDF" et "Demander Signature".
*   **Composant : `TiptapCanvas`**
    *   Implémentation de **Tiptap** (Headless Editor).
    *   Style : Page A4 centrée sur fond gris clair.
    *   **Extensions actives :**
        *   `StarterKit` (Base).
        *   `Placeholder` ("Commencez à écrire...").
        *   `VariableNode` (Affichage visuel des champs `{{Client}}`).
        *   `SignatureNode` (Bloc visuel "Signer ici").
*   **Composant : `BubbleMenu` (Contextuel)**
    *   Apparaît quand on sélectionne du texte.
    *   Boutons rapides : "Améliorer avec IA", "Corriger fautes".

---

### D. Page Analyse / OCR (`/dashboard/doc/[id]/analyze`)
Alternative à l'éditeur pour les PDF uploadés.

*   **Composant : `PDFViewer`**
    *   Affichage du PDF page par page (via `react-pdf`).
    *   Zoom In/Out.
*   **Composant : `ExtractedDataSidebar`** (Droite)
    *   Formulaire `react-hook-form` pré-rempli par l'IA.
    *   Champs : "Nom du Tiers", "Date de fin", "Montant HT".
    *   **UX :** Surlignage coloré des risques (ex: Rouge si pas de clause de fin).

---

### E. Page Publique de Signature (`/sign/[token]/page.tsx`)
Accessible sans login.

*   **Layout : `FocusLayout`** (Pas de sidebar, juste le Logo FireFile en haut).
*   **Composant : `SignableDocument`**
    *   Affiche le PDF en lecture seule.
    *   Scroll obligatoire jusqu'en bas pour activer le bouton signer.
*   **Composant : `SignaturePad` (Drawer/Modal)**
    *   S'ouvre quand on clique sur "Signer".
    *   **Onglet 1 : Dessiner.** Canvas tactile (`react-signature-canvas`).
    *   **Onglet 2 : Taper.** Clavier -> Police cursive.
    *   Bouton "Valider la signature".
*   **Composant : `SuccessScreen`**
    *   Confettis.
    *   Message "Document signé avec succès".
    *   Bouton "Télécharger ma copie".

---

## 4. ⚙️ Fonctionnalités Transverses (Logic & UX)

### 1. Gestion de l'État (State Management)
*   **Zustand Store :** `useDocumentStore`.
    *   Stocke le contenu actuel du document (JSON/HTML).
    *   Stocke l'état "IsSaving" (Sauvegarde auto).
    *   Stocke l'état "IsGenerating" (Pour bloquer l'UI pendant que l'IA bosse).

### 2. Streaming IA (Genkit Hook)
*   **Hook : `useGenkit`**
    *   Connecté aux Server Actions.
    *   Reçoit le flux de texte (chunks).
    *   Met à jour le `TiptapCanvas` en temps réel (insert content at cursor).

### 3. Notifications (Toasts)
*   Utilisation de **Sonner** (intégré à Shadcn).
*   *Exemples :*
    *   Succès : "Document sauvegardé".
    *   Erreur : "Échec de la génération IA".
    *   Info : "Lien de signature envoyé".

### 4. Drag & Drop Global
*   Composant `GlobalDragOverlay`.
*   Si un fichier est glissé n'importe où sur le Dashboard -> Ouvre la modale d'upload immédiatement.
