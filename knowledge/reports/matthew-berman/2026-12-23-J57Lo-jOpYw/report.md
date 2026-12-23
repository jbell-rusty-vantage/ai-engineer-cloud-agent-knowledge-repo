# What the ninety-sixth Matthew Berman upload adds to the channel timeline

## Question

What does video `J57Lo-jOpYw` add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. `berman-next` selected index 96, `J57Lo-jOpYw`, on 2026-12-23. The order-file title is How To Build AI Characters (Companion App). The stored caption object is `matthew-berman/J57Lo-jOpYw.txt` in bucket `matthew-berman-transcripts` (11642 bytes, 306 lines). Storage `created_at` is a batch time on 2026-09-02 and is not a publication date (`c58`, `c216`).

`published_on` is 2023-07-14. `datePublished` and `uploadDate` are both 2023-07-14T07:08:12-07:00, which is 2023-07-14T14:08:12Z, so the UTC calendar date is also 2023-07-14. The visible Uploaded at line is 2023-07-14 and the visible Published at line is empty. A scrape timezone field reads America/New_York and is not the -07:00 offset. `published_on` follows `datePublished`. Storage `created_at` was not used (`c101`, `c107`, `c109`).

Five Tavily searches returned HTTP 432. No snippet was used (`c170`). Five Firecrawl opens followed: the watch page, `https://github.com/a16z-infra/companion-app`, `https://www.pinecone.io/pricing/`, `https://clerk.com/docs`, and `https://upstash.com/docs/redis/features/restapi` (`c100`, `c111`, `c140`, `c150`, `c160`). The Replicate Vicuna 13B card, Twilio, Fly, Supabase, NordPass, Clerk auth-strategy pages, Pinecone docs, and a 2023-07-14 GitHub snapshot were not opened (`c219`).

The concrete page claim is the companion-app README: this is a tutorial stack to create and host AI companions that you can chat with on a browser or text via SMS, with Clerk, Next.js, Pinecone or Supabase pgvector, Langchain.js, OpenAI, Replicate Vicuna13b, Upstash, Fly, and Twilio (`c112`, `c114`).

## What he says

He opens by saying he will show how to put together a companion app by a16z. He says the app lets you create characters you can chat with, push the result to production, chat over text messaging, give personalities and backgrounds, save chat history, and treat the result as a little virtual friend. Out of the box it comes with a few companions. He says it supports both Chachi BT and vicunya, and that both are hosted versions of the model right now. He says he spoke to the authors and that a completely local version, including the vector database, the redis database, and everything, is on their roadmap (`c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`).

He demos a chat with Alex, whom he says is running on chatgpt, then stops the demo and starts the build. The first step is the GitHub page. He says he will drop the URL in the description. He copies the clone URL from the green code button, runs git clone, and changes directory into the companion app. The caption does not speak the clone URL, a GitHub owner, or a repository path (`c8`, `c9`, `c10`, `c53`).

He lists third-party tools. Production behind an authentication wall uses clerk. He says the app uses next.js as the language, pine cone or Super Bass for the vector database, Lang chain for putting the llm together, open AI for the text model, replicate to host a vicunia 13B version, upstash for the redis-like conversation-history store, fly for deployment, and twilio for text messaging. He says a lot of these are optional (`c11`, `c12`, `c13`, `c14`, `c15`, `c16`, `c17`).

A sponsor read follows. He says the video is brought to you by nordpass business and that he has been a paid nordvp PN user for many years. He describes nordpass as a password manager that shares account passwords, a company credit card, PIN codes, alarm codes, and Wi-Fi passwords across a team, with access grant and revoke, fine-grain control, and data-breach warnings. He says viewers get a three-month free trial at nordpass.com Matthew Berman with the code Matthew Berman (`c18`, `c19`, `c20`).

After the sponsor read he runs npm install and opens the folder in Visual Studio code or another editor. He renames the example env file, heard as a split dot m.local.example, to just.m.local, and fills the values, using many defaults. For the vector database he uses Pinecone. Super Bass is the alternative: uncomment that line and comment out the pine cone line. He says Super Bass has a local hosted version if the goal is to make the app as local as possible (`c21`, `c22`, `c23`, `c24`, `c25`).

He signs up for clerk, names the application companion, and enables Google and email sign-in. He says phone, username, Facebook, and Apple are also available. He pastes the public clerk publishable key and the clerk secret key, and he says he will rotate the secret key before publishing. He leaves the sign-in URL as sign in and the sign-up URL as sign up (`c26`, `c27`, `c28`, `c29`).

He needs an OpenAI API key. He says vicunia 13B through replicate is an option and that today he is using OpenAI. He names platform.openai.com account slash api-keys, creates a key named Companion 2 because he already has a companion key, and pastes it. A Vicuna path would mean signing up for replicate and putting the token in the env file (`c30`, `c31`, `c32`).

He creates a Pinecone account and an index named companion. Dimensions are 1536, which he calls the standard for this use. He uses S1 and says it is a starter plan, so he does not need to pay. He copies the environment, the API key, and the index name companion. Super Bass values would come from Super bases interface (`c33`, `c34`, `c35`, `c36`).

He signs up for upstash for hosted redis. One caption says upstation. He creates a database named companion, selects Northern California as the primary region and Oregon as the read region, and enables SSL and eviction. From the REST API section and the heard dot MV tab he copies the rest URL and the up stash redis rest token (`c37`, `c38`, `c39`).

Back on the GitHub page he says there are two embedding commands, one for Pinecone and one for Super Bass. He runs the Pinecone line. He says that command creates embeddings from the character backstory and the other information given. He then runs npm run Dev, copies localhost into the browser, and meets the clerk login screen. He continues with Google. He says a live production deploy would sit behind that authentication wall (`c40`, `c41`, `c42`, `c43`).

After login he shows Alex running on chat gbt, Rosie on vicunya 13, Sebastian on chatgpt, and Lucky on vicunia 13B. He says the app stores all conversation history even though the interface does not display it, and that the authors are already working on displaying the entire history. Under the companions tab he opens alex.txt and reads a fictional-character prompt: the name is Alex, and the character enjoys painting, programming, and reading sci-fi books. He says other personalities can be created or these files edited directly. companions.json also needs adjustments: an uploaded image, a phone number if twilio is used, and which large language model is used (`c44`, `c45`, `c46`, `c47`, `c48`).

He says he could not get the twilio part working and kept getting a 401 error. He will keep playing with it and leave an update in the description if it works. He closes by inviting viewers to create a companion and to like and subscribe (`c49`, `c50`, `c51`).

The caption file does not speak the order-file title. It does not name Character.AI, Replika, generative agents, Smallville, Quivr, PrivateGPT, AutoGPT, or BabyAGI. It does not walk a Fly deploy. It does not use the Super Bass vector path or a local model. Heard spellings stay heard spellings: a16z, Chachi BT, chatgpt, chat gbt, vicunya, vicunia 13B, vicunya 13, Super Bass, super bass, Super bases, Lang chain, pine cone, Pinecone, upstash, upstation, fly, twilio, clerk, nordpass, nordvp PN, next.js, and Visual Studio code (`c52`, `c55`, `c56`, `c57`).

## What this upload adds

Index 95, `u1CVHfcRBrA`, `published_on` 2023-07-13, was the How AI Killed Reddit short. `published_on` here is 2023-07-14, the next calendar day (`c200`). This caption names none of that Reddit, Apollo, Twitter, or silo thread (`c201`).

Index 94 was the PoisonGPT reading. This caption names none of that poisoning thread (`c202`). Index 34 walked the generative-agents paper and Smallville NPCs and did not show him building a companion app. Index 39 named Character.AI only as one startup on a giant-models list. This caption does not name those subjects (`c55`, `c203`). Indexes 32, 33, and 69 already recorded Pinecone as agent memory or as a vector-database interview. Index 90 used Super Bass for Quivr document chat. Index 28 used Lang chain for a PDF notebook. Later local-model videos already treated Vicuna as a chat model. None of those entries is a companion-app install.

What this upload adds is the first companion-character build on the timeline: an a16z-attributed GitHub app, Clerk login, Pinecone embeddings of character backstories, Upstash history, OpenAI and Vicuna 13B companions, a failed Twilio SMS attempt, and a stated roadmap toward a fully local stack (`c204`). No claim in this bundle corrects an earlier claim id (`c205`).

## Context result

The watch-page title matches the order file. The channel is Matthew Berman. Visible length is 09:55, which matches seek-slider aria-valuemax 595. Metadata duration PT9M56S and JSON-LD PT596S are 596 seconds. Those figures do not match. The canonical URL is the watch URL. Chapters run from Introduction to companion app at 0:00 through Customizing companions at 9:00 (`c100`, `c102`, `c106`, `c108`). On the watch page retrieved 2026-12-23 the visible counts are 21933 views and 626 likes. Those are retrieval counts (`c103`). The description names Companion App by a16z and links the GitHub repo, Clerk, Pinecone, Upstash, and Twilio. It does not link Replicate, Fly, Supabase, Next.js, LangChain, or OpenAI (`c104`, `c105`). The caption does not speak the clone URL. The description lists `https://github.com/a16z-infra/companion-app` (`c53`, `c65`, `c192`). The description NordPass line matches the spoken trial offer in substance, with the printed path nordpass.com/matthewberman (`c110`, `c193`). The retrieved description still links Twilio and does not include a Twilio-fixed update (`c199`).

The saved watch capture omitted the watch-page transcript, so a line-by-line comparison with that omitted section was not made (`c195`).

The opened repository metadata title names a16z-infra/companion-app and describes AI companions with memory. The README heading is AI Companion App (based on AI Getting Started template). The README body does not print a16z; the organization is in the path (`c111`, `c127`, `c191`). The README says the stack creates companions for browser chat or SMS, currently on ChatGPT and Vicuna hosted on Replicate, and lists Clerk, Next.js, Pinecone / Supabase pgvector, Langchain.js, OpenAI, Replicate (Vicuna13b), Upstash, Fly, and Twilio (`c112`, `c113`, `c114`). Quickstart prints a fork clone, `npm install`, `cp .env.local.example .env.local`, Clerk publishable and secret keys, Pinecone dimension 1536, Upstash REST `.env` copy, two embedding commands, `npm run dev`, and localhost:3000 (`c115`, `c116`, `c117`, `c118`, `c119`, `c120`, `c121`). The README says Rosie and Lucky run on Vicuna, the UI currently loses history display, and companions.json controls chatgpt or vicuna13b (`c122`, `c123`, `c124`). The README says conversation history is kept in a queue and that the UI currently loses the history display. That supports the high-level history claim. It does not prove his local run stored history (`c45`, `c63`, `c198`). Pinecone is the default vector store (`c130`). The README includes Twilio and Fly sections and does not report a 401 (`c125`, `c194`). The Python Support section says a python-local path can run a local Python app on the command line. It does not say a completely local vector database and redis release shipped (`c126`, `c210`). Screenshot filenames are dated 2023-07-10. This retrieval is not proven to be a 2023-07-14 snapshot (`c128`). The how-it-works section says README.md and [companion name].md; the adding-characters section says charactername.txt (`c129`). Env filenames, Pinecone 1536, Clerk keys, Upstash REST variables, and embedding commands match the current README. Index name companion, S1, Upstash regions, Clerk Google and email, and a 2023 snapshot remain open (`c60`).

He calls next.js the language. The README lists Next.js as app logic (`c183`). The caption heard a split env filename. The README prints `.env.local.example` and `.env.local` (`c184`). The caption says npm run Dev. The README prints `npm run dev` (`c185`). He opens alex.txt. The README pattern is charactername.txt. No opened page prints alex.txt or the Alex painting prompt (`c186`). The README requires a Pinecone index name and dimension 1536. It does not require the name companion (`c118`, `c218`).

Current Pinecone pricing is a 2026 page, Updated November 2026. Starter is Free. Example workloads use 1024 dimensions. The page does not print S1, 1536, or an index named companion (`c140`, `c141`, `c142`, `c143`, `c187`). The opened Clerk docs homepage says Clerk provides authentication and user management and has a Next.js quickstart, last updated Dec 18, 2026. It does not print Google, email, publishable key, or secret key (`c150`, `c151`, `c213`). Upstash REST docs say copy the HTTPS REST URL and Token and name `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. The current copy path is the Connect section REST tab. The README and his run used a `.env` tab (`c160`, `c161`, `c188`). Upstash documents 401 for a missing or invalid Upstash token. That is not a Twilio result (`c162`). No opened page states his Twilio 401 (`c211`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c58` | asserted | `s1` |
| `c59`–`c66` | insufficient as caption-only questions | `s1` |
| `c100`–`c110`, `c189`, `c190`, `c195` | asserted | `s2` |
| `c111`–`c130` | asserted | `s3` |
| `c140`–`c143` | asserted | `s4` |
| `c150`, `c151` | asserted | `s5` |
| `c160`–`c163` | asserted | `s6` |
| `c170` | asserted | `s7` |
| `c180`–`c182`, `c184`–`c186`, `c191`–`c194`, `c196`–`c199` | asserted | caption and opened pages |
| `c183`, `c187`, `c188` | contested | caption against opened pages |
| `c200`–`c205`, `c216` | asserted | timeline comparison or storage metadata |
| `c210`–`c215`, `c217`–`c221` | insufficient | opened pages do not settle those questions |

## Open questions

- Whether a completely local vector database and redis version later shipped is not settled (`c7`, `c61`, `c210`).
- Whether Twilio SMS chat works, and whether his 401 happened as he says, is not settled (`c49`, `c62`, `c211`).
- Whether Pinecone S1 was a 2023 starter pod plan is not settled. Current pricing does not print S1 (`c34`, `c187`, `c212`).
- Whether he named the Clerk application companion and enabled Google and email is not settled by an opened Clerk page (`c26`, `c213`).
- Whether the Upstash database used the regions and options he names is not settled (`c38`, `c214`).
- Whether the Pinecone index was named companion is not settled by an opened page (`c33`, `c218`).
- Whether the three-month NordPass trial was live is not settled. No NordPass page was opened (`c20`, `c64`, `c217`).
- Whether Super Bass has a local hosted version is not settled. The README documents hosted Supabase pgvector and does not say Super Bass has a local hosted version (`c25`, `c220`).
- The 2026 retrievals are not established as the pages on screen on 2023-07-14 (`c215`).
- `published_on` is not in the caption file. The watch page supplies 2023-07-14 (`c54`, `c190`).

## Downstream notes

### Course platform

- A companion-app tutorial can mix a spoken stack list with a README stack list. Next.js as "the language" and Next.js as app logic are not one sentence (`c12`, `c183`).
- Heard product names and printed product names should stay separate until a page is opened. Super Bass, vicunya, and Lang chain are caption forms. The README prints Supabase, Vicuna, and Langchain.js (`c180`, `c181`, `c182`).
- A 401 in a spoken Twilio attempt is not the same record as an Upstash REST 401 for a missing token (`c49`, `c162`, `c211`).
- Character files can be named in more than one way on one README. He opens alex.txt. The adding-characters section says charactername.txt. The how-it-works section says README.md (`c46`, `c129`, `c186`).

### Market research

- The description positions this upload as Companion App by a16z and as a way to learn fundamental AI tools while building characters (`c104`, `c191`).
- The current companion-app README is a tutorial stack, not a hosted consumer companion product. It points production-platform readers to Steamship and Character.ai (`c112`, `c197`).
- Current Pinecone Starter is a free 2026 serverless plan. That is not evidence that S1 was the 2023 starter plan he used (`c141`, `c187`, `c212`).
- The NordPass Business three-month trial is a sponsor offer on the watch page. No NordPass page was opened to show the trial was live (`c110`, `c217`).
- Hosted ChatGPT and Replicate-hosted Vicuna 13B are the two model paths on the README. He uses OpenAI for the run he shows (`c6`, `c30`, `c113`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for J57Lo-jOpYw | `matthew-berman-transcripts` / `matthew-berman/J57Lo-jOpYw.txt` |
| `s2` | How To Build AI Characters (Companion App) | https://www.youtube.com/watch?v=J57Lo-jOpYw |
| `s3` | a16z-infra/companion-app README | https://github.com/a16z-infra/companion-app |
| `s4` | Pinecone pricing 2026 | https://www.pinecone.io/pricing/ |
| `s5` | Clerk Docs homepage | https://clerk.com/docs |
| `s6` | Upstash Redis REST API | https://upstash.com/docs/redis/features/restapi |
| `s7` | Tavily HTTP 432 captures | five context queries |
