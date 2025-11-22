# ⚙️ Roadmap Technique : Backend (Supabase + Genkit)

**Objectif :** Fournir la logique métier, la persistance des données, la sécurité (RLS) et l'intelligence (Genkit).
**Stack :** Supabase (PostgreSQL, Auth, Storage), Next.js Server Actions, Google Genkit, `pdf-lib`.

---

## 🧱 Phase 1 : Architecture de Données & Sécurité
**Objectif :** Créer le schéma SQL et sécuriser les accès avant que le Frontend ne puisse lire quoi que ce soit.

| ID | Tâche | Type | Détails Techniques (Backend) | Frontend Sync |
| :--- | :--- | :--- | :--- | :--- |
| **B1.1** | **Schema Users** | SQL | Création de la table `public.profiles` (id, email, full_name, avatar_url, plan). Liaison FK avec `auth.users`. | **F1.3** |
| **B1.2** | **Auth Triggers** | SQL | Création d'une `Function` et d'un `Trigger` PostgreSQL pour créer automatiquement une ligne dans `profiles` quand un user s'inscrit via Auth. | **F1.3** |
| **B1.3** | **RLS Policies (Base)** | Security | Activation de RLS (Row Level Security). Règles : `Users can view own profile` et `Users can update own profile`. | **F1.4** |
| **B1.4** | **Server Client** | Config | Configuration du client Supabase pour les Server Actions (gestion des cookies sécurisés). | **F1.4** |

---

## 📂 Phase 2 : Gestion Documentaire (CRUD)
**Objectif :** Permettre le stockage des fichiers et des métadonnées.

| ID | Tâche | Type | Détails Techniques (Backend) | Frontend Sync |
| :--- | :--- | :--- | :--- | :--- |
| **B2.1** | **Schema Documents** | SQL | Table `documents` : `id`, `user_id`, `title`, `content` (JSONB pour Tiptap), `status` (enum), `folder_id`, `tags` (text[]). Indexation sur `user_id`. | **F2.1** |
| **B2.2** | **Storage Buckets** | Config | Création du Bucket `user-files`. Policy : `AUTH_UID = owner`. | **F2.2** |
| **B2.3** | **Action: Upload** | Server Action | `uploadFileAction(formData)`: Upload le fichier dans Supabase Storage, récupère le path, crée une entrée dans `documents`. | **F2.2** |
| **B2.4** | **Action: List/Get** | Server Action | `getDocumentsAction(filters)` : Query Supabase avec filtres. `getDocumentById(id)` : Vérifie la propriété avant de renvoyer les data. | **F2.3** |
| **B2.5** | **Vector Search (Bonus)** | SQL / AI | Activation de l'extension `pgvector`. Création colonne `embedding`. Préparation pour la recherche sémantique. | **F2.4** |

---

## 🧠 Phase 3 : Genkit & Logique "Artefact"
**Objectif :** Le cerveau de l'application. Intégration native de Genkit dans Next.js.

| ID | Tâche | Type | Détails Techniques (Backend) | Frontend Sync |
| :--- | :--- | :--- | :--- | :--- |
| **B3.1** | **Genkit Config** | Config | Setup `genkit.config.ts` à la racine. Installation plugin `googleai`. Config modèle `gemini-1.5-pro`. | **F3.4** |
| **B3.2** | **Schema Chats** | SQL | Table `chats` (liée au document) et `messages` (role: user/model, content). Pour garder l'historique de la conversation à gauche. | **F3.3** |
| **B3.3** | **Flow: Generate** | Genkit Flow | `generateArtifactFlow` : Prend un prompt + contexte. Prompt engineering : "Tu es un assistant juridique expert. Renvoie du HTML structuré...". Support du **Streaming**. | **F3.4** |
| **B3.4** | **Action: Chat** | Server Action | `sendMessageAction(chatId, prompt)` : 1. Sauve le msg User. 2. Appelle Genkit Flow (Stream). 3. Sauve le msg AI. 4. Met à jour l'Artefact dans la DB. | **F3.5** |
| **B3.5** | **Flow: Refine** | Genkit Flow | `refineTextFlow` : Input = {selection, instruction}. Output = Texte réécrit uniquement. Mode JSON. | **F3.6** |

---

## 👁️ Phase 4 : Vision & Extraction
**Objectif :** Transformer les pixels (PDF) en données structurées.

| ID | Tâche | Type | Détails Techniques (Backend) | Frontend Sync |
| :--- | :--- | :--- | :--- | :--- |
| **B4.1** | **Flow: OCR/Analyze** | Genkit Flow | `analyzeDocumentFlow` : Input = Image/PDF URL. Utilise Gemini 1.5 Flash (Multimodal). Output schema (Zod) : `{ dates: [], amounts: [], parties: [], risks: [] }`. | **F4.2** |
| **B4.2** | **Action: Process** | Server Action | `processUploadedFile(docId)` : Télécharge le fichier du Storage (serveur-à-serveur), l'envoie au Flow Vision, sauvegarde le résultat JSON dans `documents.ai_metadata`. | **F4.2** |

---

## ✍️ Phase 5 : Moteur de Signature & PDF
**Objectif :** Sécuriser et sceller les documents.

| ID | Tâche | Type | Détails Techniques (Backend) | Frontend Sync |
| :--- | :--- | :--- | :--- | :--- |
| **B5.1** | **Schema Signatures** | SQL | Table `sign_requests` : `token` (uuid unique), `signer_email`, `status`, `signed_at`, `signature_image_url`. | **F5.1** |
| **B5.2** | **Schema Audit** | SQL | Table `audit_logs` : `document_id`, `action` (VIEWED, SIGNED), `ip_address`, `user_agent`, `timestamp`. | **F5.3** |
| **B5.3** | **Action: Create Req** | Server Action | `createSignRequest(docId, email)` : Génère un token sécurisé, envoie un email (via Resend ou SendGrid) avec le lien `/sign/[token]`. | **F5.1** |
| **B5.4** | **Action: Verify** | Server Action | `verifySignToken(token)` : Vérifie si le token existe et n'est pas expiré. Renvoie les infos du doc au Frontend public. | **F5.2** |
| **B5.5** | **PDF Engine** | Logic (Node) | Script avec `pdf-lib` : 1. Charge le PDF source. 2. Charge l'image PNG de la signature (base64). 3. Dessine l'image aux coordonnées X/Y. 4. Aplatit le PDF. 5. Upload le final dans Storage. | **F5.4** |

---

## 🚀 Phase 6 : Optimisation & Production

| ID | Tâche | Type | Détails Techniques (Backend) | Frontend Sync |
| :--- | :--- | :--- | :--- | :--- |
| **B6.1** | **DB Indexing** | SQL | Ajout d'index sur `documents(user_id)`, `documents(status)`, `sign_requests(token)`. | - |
| **B6.2** | **Cron Cleanup** | Edge Function | Fonction planifiée (pg_cron ou Inngest) pour supprimer les fichiers temporaires ou les brouillons vieux de > 30 jours. | - |
| **B6.3** | **Rate Limiting** | Security | Protection des Server Actions IA (Upstash Redis ou logique simple DB) pour éviter l'abus de l'API Gemini. | **F6.2** |

---

### 💡 Résumé de l'Intégration

1.  **Le Frontend (Roadmap 1)** appelle les **Server Actions** (définis ici).
2.  **Les Server Actions** vérifient l'identité via **Supabase Auth**.
3.  Si besoin d'IA, l'Action appelle **Genkit** (Phase 3/4).
4.  Genkit traite et stream la réponse au Frontend.
5.  Enfin, l'Action sauvegarde le tout dans **Supabase DB** (Phase 1/2).