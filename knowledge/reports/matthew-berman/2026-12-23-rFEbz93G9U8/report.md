# What the ninetieth Matthew Berman upload adds to the channel timeline

## Question

What does video `rFEbz93G9U8` add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 90, `rFEbz93G9U8`, on 2026-12-23. The order-file title is How To Install Quivr 🏹 - Chat With ANY Document from ANYWHERE! (PDF, CSV, PPT, TXT). The stored caption object is `matthew-berman/rFEbz93G9U8.txt` in bucket `matthew-berman-transcripts` (12,098 bytes, 313 lines). Storage `created_at` is a batch time on 2026-09-02 and is not a publication date.

`published_on` is 2023-07-07. `datePublished` and `uploadDate` are both 2023-07-07T08:10:36-07:00, which is 2023-07-07T15:10:36Z, so the UTC calendar date is also 2023-07-07. The visible Uploaded at line is 2023-07-07 and the visible Published at line is empty. A scrape timezone field reads America/New_York and is not the -07:00 offset. `published_on` follows `datePublished`. Storage `created_at` was not used (`c111`).

One Tavily search returned HTTP 432. No snippet was used (`c160`). Five Firecrawl opens followed: the watch page, the description GitHub URL, `https://quiver.app`, `https://supabase.com`, and a Wayback request for the GitHub URL that resolved to snapshot 20230706141030 (`c110`, `c120`, `c141`, `c140`, `c130`). `quivr.app`, `brain.quivr.app`, `superbass.com`, the LICENSE file, `docker-compose.yml`, and the Docker homepage were not opened (`c190`).

The concrete page claim is the July 6, 2023 README Step 5 line `docker compose -f docker-compose.yml up --build` and Step 6 line `localhost:3000` (`c136`). Those printed commands match the compose command and port he speaks (`c67`, `c70`). The same snapshot names Supabase, the two env copy commands, and SQL Editor (`c133`, `c134`, `c136`). The current live README is a later rewrite and does not print that 2023 install (`c121`, `c189`).

## What he says

He opens by calling the project an AI second brain and saying it might be the best chat-with-your-documents project he has seen. He names it quiver. He says it can be set up locally, accepts almost every document or media type he has, and lists pictures, video, PDS, csvs, and PowerPoint. He says it works with almost all document types, runs locally, and is completely open source. Chat can use chat CPT or local models on the computer. He says setup is a bit hard and that he will walk through it, then test it (`c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`). The caption file does not speak the order-file title and does not contain the joined spelling Quivr (`c9`).

He shows a local interface. Files can be uploaded. One file is already in: the Constitution. View shows more information. On the chat tab he asks what the document is about. The reply names the Constitution of the United States. He says the app has access to all of his documents, that quiver can be thought of as an AI second brain, and that any documents can go in so there is one place to chat with all of them (`c8`, `c10`, `c11`, `c12`, `c13`, `c14`, `c15`).

He says they also have a fully hosted version for people who do not want to set it up, at quiver.app, and that he will link it in the description. The caption file itself contains no URL (`c16`, `c17`, `c18`).

On the explore tab he sees uploaded documents. Different brains can be created, each tied to a set of documents, such as personal versus work. He calls the app completely production ready, with a server holding personal and work documents ready to chat at any time (`c19`, `c20`, `c21`, `c22`).

On the settings tab he sees model choices: gpt4, local models, and anthropic. Temperature and token count can be set. API keys can be created so someone can code on top of quiver (`c23`, `c24`, `c25`).

He opens the GitHub repo and reads a description about dumping files into a private generative AI second brain and chatting with LLMs, naming GPT 3.5, private, anthropic, vertex Ai, and embeddings (`c26`, `c27`, `c28`).

He says setup was not straightforward and that he will show it after a demo. In the demo, documents are added, a readme is added as embeddings, Super Bass is used for that, and a question about what quiver is is answered by a supported large language model. Models, temperature, and tokens can be selected, and uploaded files are listed (`c29`, `c30`, `c31`, `c32`, `c33`, `c34`).

Setup needs Docker, which he calls free and says containerizes the project so dependencies are not the user's problem. It also needs Super Bass, which he calls a free open source database (`c35`, `c36`, `c37`).

In the terminal he clones from the green code button, copies the URL, runs git clone, and changes directory into quiver. He is on a Mac and says Windows should work as easily. The prompt shows quiver. The caption does not speak the copied URL (`c38`, `c39`, `c40`, `c41`, `c42`).

He goes to superbass.com, signs up, and says it is free. He opens the dashboard, creates a new project under his org, names it quiver 2 because he already had one, generates a password, leaves the other defaults, and creates the project. He notes the API key, the URL, and the JWT secret (`c43`, `c44`, `c45`).

Back on GitHub he copies commands that copy two example m files into the actual files, pastes them in the terminal, and runs them (`c46`, `c47`).

In visual studio code he opens the cloned quiver folder, then the backend dot m file. He pastes the Super Bass project URL, the Super Bass Service key that starts with ey, and the JWT secret from Project settings then API. He says he will rotate that API key before publishing. He needs either an anthropic API key or an open AI API key, unless a local model is used. Today he uses the open AI key, names platform.openai.com account slash API Keys, creates a key named quiver, pastes it, and saves (`c48`, `c49`, `c50`, `c51`, `c52`, `c53`, `c54`).

Google authentication would need cloud project and application credentials. He skips that and uses standard login and password. A local model path is set by making private true and giving the local model path (`c55`, `c56`, `c57`).

The frontend dot m file needs the super base URL and the super base a non-key, taken from the same API settings as a non-public, plus the public URL again. Everything else can stay (`c58`, `c59`, `c60`, `c61`).

The creation script is the confusing part. He opens creation script, copies the raw contents, opens Super Bass SQL editor, starts a new blank query, pastes, and runs. Success is no rows returned. That creates the tables and columns (`c62`, `c63`, `c64`, `c65`).

Docker compose is the last step. The command he speaks is Docker compose Dash F Docker Dash compose.yml up Dash Dash build. The first run takes longer. Docker must already be running. The printed URL is localhost colon 3000 (`c66`, `c67`, `c68`, `c69`, `c70`, `c71`).

The browser opens that address. He is already logged in from an earlier instance, so he logs out to show the first-run login screen. He calls it a full featured application that can go to production with people logging in to chat with files privately or publicly. Google login will not work because those env fields were skipped. Email and password signup sends a confirmation email. After verify he is logged in (`c72`, `c73`, `c74`, `c75`, `c76`, `c77`).

He creates a brain named test, drags in a document, and watches chunking, embedding, and upload. Explore shows the file. Chat again answers that the document is the Constitution of the United States. He says anything can be dropped in (`c78`, `c79`, `c80`, `c81`, `c82`, `c83`).

A microphone button lets the user talk to the documents. Settings again cover model, temperature, tokens, and a few other options. Chat history is present. He says the app can be put on the internet behind authorization so friends or colleagues can chat with documents he creates. He closes with a like and subscribe ask (`c84`, `c85`, `c86`, `c87`, `c88`).

The caption file contains no http URL, no dollar amount, no license identifier, no GitHub owner, and no publication date. Heard spellings include quiver, chat CPT, PDS, Super Bass, superbass.com, example m files, dot m file, a non-key, a non-public, vertex Ai, gpt4, GPT 3.5, Docker compose Dash F, Docker Dash compose.yml, and localhost colon 3000. The caption does not name Pinecone, PrivateGPT, LangChain, or TXT, and it does not say this video continues an earlier upload (`c18`, `c89`, `c90`, `c91`, `c92`, `c93`, `c94`, `c95`).

## What this upload adds

Index 89, `i7cI3C6_x78`, `published_on` 2023-07-04, was the DragGAN install. `published_on` here is 2023-07-07, three calendar days later, and this is the next queued transcript (`c170`). This caption names none of that image-manipulation stack (`c171`).

Index 88 was the Aider coding-assistant install. This caption names none of that coding stack (`c172`). Index 69 was the Pinecone and vector-database interview. This caption does not name Pinecone or a vector database. It says uploaded files become embeddings and that Super Bass is used for that (`c173`). Index 52 was PrivateGPT, index 28 was a LangChain PDF notebook, and index 77's title included Chat With Your Docs. This caption names none of those tools (`c174`).

No earlier timeline entry names quiver, Quivr, quiver.app, Super Bass, or a quiver brain (`c175`). What this upload adds is that first Quivr install: Docker, a hosted database he calls Super Bass, env files, a SQL creation script, Compose, localhost port 3000, brains, a Constitution demo, voice chat, and a hosted option he calls quiver.app (`c176`). No claim in this bundle corrects an earlier claim id, so the earlier document-chat and Pinecone entries stay as recorded.

## Context result

The watch-page title matches the order file. The channel is Matthew Berman (`c110`). The visible length is 11:01, metadata duration is PT11M1S, and JSON-LD duration is PT661S. Those three strings are 661 seconds. The player seek-slider aria-valuemax is 660 (`c112`, `c186`). The category is Science & Technology. On the watch page retrieved 2026-12-23 the visible counts are 106009 views and 3559 likes. Those are retrieval counts (`c113`).

The description spells the author Stand Girard, says a local DB implementation is coming soon, and says supabase can in fact be run locally. It lists PPT, TXT, CSV, PDF, Word and more, ChatGPT and local models, and username-and-password publishing (`c114`). The only product link is `https://github.com/StanGirard/quivr`. The description does not link quiver.app or quivr.app (`c115`, `c188`). Keywords include privategpt (`c115`). Visible chapters run from Introduction to Quivr at 0:00 through Testing the local setup at 8:26 (`c116`).

The requested GitHub URL resolved to `https://github.com/The-Vibe-Company/quivr`. The current About line describes an open-source engine for search and monitoring. Launch steps print `make dev`. The license sidebar is MIT. The current README does not print Supabase or localhost:3000 (`c120`, `c121`, `c122`). Latest commit shown is Dec 12, 2026 (`c123`). This retrieval is not a 2023-07-07 snapshot (`c195`).

The Wayback request resolved to snapshot 20230706141030, one calendar day before `published_on`. The About line matches the second-brain wording he reads, including GPT 3.5/4, Private, Anthropic, VertexAI, and Embeddings. The homepage link is quivr.app (`c130`, `c131`). The README heading is Quivr - Your Second Brain, Empowered by Generative AI. File Compatibility lists Text, Markdown, PDF, Powerpoint, Excel (Not Yet), Csv, Word, Audio, and Video. Open Source says open source and free to use (`c132`). Prerequisites list Docker, Docker Compose, and a Supabase account. The clone line is `git clone https://github.com/StanGirard/Quivr.git && cd Quivr` (`c133`). Step 2 - Bis copies `.backend_env.example` and `.frontend_env.example` into `backend/.env` and `frontend/.env` (`c134`). Step 3 names `supabase_service_key`, the anon public key, and `JWT_SECRET_KEY` (`c135`). Step 4 names SQL Editor, migration.sh, and create_scripts. Step 5 prints `docker compose -f docker-compose.yml up --build`. Step 6 prints `localhost:3000` (`c136`). The license is Apache-2.0 (`c137`). The README does not print brains, temperature, or production ready (`c138`, `c193`).

The Supabase homepage says Start for free and Open source from day one, names SQL Editor, and uses `SUPABASE_URL` and `SUPABASE_ANON_KEY`. It does not print JWT secret, service key, or superbass.com (`c140`). The requested `https://quiver.app` resolved to a GoDaddy sale page. The $49,999 figure is a domain-sale price on this retrieval (`c141`, `c194`).

One Tavily search returned HTTP 432 (`c160`).

## Evidence and assertions

`c1` through `c95` and `c104` are `asserted` against the stored caption object. `c110` through `c117` are `asserted` against the watch page. `c120` through `c123` are `asserted` against the current repository. `c130` through `c138` are `asserted` against the July 6, 2023 snapshot. `c140` is `asserted` against the Supabase homepage. `c141` is `asserted` against the quiver.app sale page. `c160` is `asserted` against the Tavily failure. `c170` through `c176` are `asserted` against the caption, the watch page, and the committed timeline.

`c180` is `contested`. The caption heard quiver. The title, description, and repositories print Quivr.

`c181` is `contested`. The caption heard Super Bass. The opened pages print supabase or Supabase.

`c182` is `contested`. The caption names quiver.app. The July 6, 2023 homepage link is quivr.app. The current quiver.app retrieval is a sale page.

`c183` is `contested`. The caption, title, description, and July 6, 2023 file list are not one file-type sentence.

`c184` is `contested`. The caption heard CD quiver. The snapshot clone line ends with cd Quivr.

`c185` is `contested`. The caption names a creation script. The snapshot names migration scripts and create_scripts.

`c186` is `contested`. Length metadata is 661 seconds. The seek-slider aria-valuemax is 660.

`c187` is `contested`. The 2023 license is Apache-2.0. The current sidebar is MIT.

`c188` is `contested`. He says he will link the hosted version. The description does not link it.

`c189` is `contested`. The current README is a later rewrite. The July 6, 2023 snapshot matches the install he walks through.

`c98` through `c100`, `c102`, `c103`, and `c190` through `c198` are `insufficient`.

## Course-platform notes

A lesson can separate three claims: what the caption says the install required (`c35`, `c37`, `c46`, `c63`, `c67`, `c70`), what the July 6, 2023 README prints for Docker, Supabase, env files, SQL Editor, Compose, and localhost:3000 (`c133`, `c134`, `c136`), and what remains a later rewrite on the current repository (`c121`, `c189`). Students should keep `published_on` 2023-07-07 distinct from the July 6 snapshot date (`c111`, `c130`). A discussion prompt is the mismatch between the heard names quiver, Super Bass, and quiver.app and the printed names Quivr, Supabase, and quivr.app (`c180`, `c181`, `c182`).

## Market-research notes

The description calls Quivr the best chat-with-your-docs app yet and says it can be published on the web with a username and password (`c114`). The July 6, 2023 README says open source and free to use and prints Apache-2.0 (`c132`, `c137`). The current repository license sidebar is MIT (`c122`, `c187`). The Supabase homepage says Start for free and Open source from day one (`c140`). He calls Docker and Super Bass free (`c35`, `c37`, `c43`). The Docker homepage was not opened (`c191`). No opened page prints a Quivr product price. The $49,999 figure on the current quiver.app retrieval is a domain-sale price, not a Quivr offer (`c141`). The 2026 star count and current About line are retrieval facts, not a 2023-07-07 offer (`c123`, `c195`).

## Open questions

Whether `quivr.app` was the hosted no-setup site on 2023-07-07 (`c182`, `c194`). Whether Docker was free (`c191`). Whether brains, temperature, voice chat, and production-ready match a 2023 page (`c193`). Whether a local database path existed on `published_on` (`c198`). Whether the 2026 pages match 2023-07-07 (`c195`). Whether the Constitution chats worked as he describes (`c196`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for rFEbz93G9U8 | `matthew-berman/rFEbz93G9U8.txt` |
| `s2` | Watch page | `https://www.youtube.com/watch?v=rFEbz93G9U8` |
| `s3` | Current Quivr repository | `https://github.com/The-Vibe-Company/quivr` |
| `s4` | Wayback snapshot of StanGirard/quivr | `https://web.archive.org/web/20230706141030/https://github.com/StanGirard/quivr` |
| `s5` | Supabase homepage | `https://supabase.com/` |
| `s6` | quiver.app sale page | `https://forsale.godaddy.com/forsale/quiver.app` |
| `s7` | Tavily search | HTTP 432 |
| `s8` | Timeline through index 89 | `knowledge/timeline/matthew-berman.md` |
