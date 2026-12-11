# What the twenty-eighth Matthew Berman upload adds to the channel timeline

## Question

What does video bOS929yCkGE add to the Matthew Berman channel timeline, and which concrete claim does a primary page support?

## Scope and method

Track `matthew-berman`, oldest upload first. This session resumed index 28, `bOS929yCkGE`, whose latest ledger status was `summarizing` and whose `resume_from` was `summary`. The order-file title is How to Fine-Tune an LLM with a PDF - Langchain Tutorial. `published_on` is 2023-04-03, taken from the watch-page `datePublished` `2023-04-03T13:12:45-07:00`. That timestamp is `2023-04-03T20:12:45Z`. The visible Uploaded at line is the same calendar day. Storage `created_at` `2026-09-02T01:14:44.726Z` is the batch time, not a publication date.

The transcript object is `matthew-berman/bOS929yCkGE.txt` in bucket `matthew-berman-transcripts`, 5,247 bytes, 138 caption lines. The summary of what he says is `c1` through `c59`. The context pass used five Tavily searches and five Firecrawl opens. One open is the watch page. The other opens are the Colab URL in the description, Meta's February 1, 2023 results release, Chroma GitHub issue 306, and the LangChain URL in the description, which resolved to the current LangChain overview. Status stays `draft`.

## Findings

Index 27, published_on 2023-04-01, was the first VS Code extension walkthrough. This caption file does not contain VS Code, Copilot, or Genie, and it does not say it continues that video (`c98`, `c51`, `c52`). Index 25 treated fine-tune as training a local model on a GPU. This file does not describe a weight update, an epoch, or LoRA (`c50`, `c99`). No earlier timeline entry names Lang chain, chroma DB, or a PDF chat notebook. What this upload adds is that notebook path.

He says he will show how to fine-tune chat GPT so it can read any PDF, and then you can chat with the document, ask questions, or ask for a summarization (`c1`, `c2`). He says he was inspired by a GitHub repo by scientific coding, that they had already put a lot of this together, and that he wanted it in Google collab after working through bugs (`c3`, `c4`, `c5`, `c6`). He says the notebook works now and that he will drop it in the description (`c7`, `c8`, `c45`).

The stack he names is Lang chain, open AI and their API for prompting and responses, and chroma DB to store the data without persisting it (`c9`, `c10`, `c11`, `c12`). Other libraries break PDFs apart for a large language model (`c13`). He does not talk through each install. Clicking play took about four minutes (`c14`, `c15`). He says to import OS, set the open AI API key, and sign up at open AI for that key (`c16`, `c17`). From Lang chain he names the unstructured PDF loader and the vector store index Creator (`c18`, `c19`). Later he calls the loader the structured PDF loader (`c30`, `c56`). He says they load detectron 2, that he is on a CPU, and that a collab GPU is optional and faster (`c20`, `c21`, `c22`, `c23`).

He says he downloaded the meta earnings PDF, that any downloadable PDF on the web can replace it, and that he moves the file into a directory called docs (`c24`, `c25`, `c26`, `c27`, `c28`, `c29`). He says an error claimed the popular utils was not available, and that installing it manually fixes the error (`c31`, `c32`, `c54`). The main step creates a vector store from the PDF (`c33`). He reads a final line, chroma DB using embedded duct DB without persistence, and says the data is gone when the collab session ends (`c34`, `c35`, `c55`, `c59`). He says the same notebook should work locally and that you can persist the data yourself (`c36`, `c37`).

The demo query is how much revenue did meta make in 2022. He says Index is the vector store index Creator output and that they call index.query (`c38`, `c39`). He reads the result that meta made 104.2 billion in Revenue in 2022 (`c40`, `c58`). A second question, what are meta's biggest risks, gets a reply about the impact of macroeconomic conditions on their business and financial results (`c41`, `c42`). He says you can try any PDF and that he is going to make a series with different data types (`c43`, `c44`).

The caption file contains fine-tune once and does not contain LLM, Langchain, a URL, RAG, GPT-4, gpt-3.5, or a named model (`c46`, `c47`, `c48`, `c49`). It does not contain the order-file title (`c53`). It does not name a repository URL beyond the words scientific coding (`c57`).

The watch page confirms the title, the channel Matthew Berman, the length 05:08, the duration PT5M8S, and the category Science & Technology (`c63`, `c64`, `c65`, `c66`). On retrieval the visible counts are 46422 views and 959 likes (`c67`). The description says the video fine-tunes OpenAI's GPT LLM to ingest PDFs using Langchain, OpenAI, PDF libraries, and Google Colab, and that a beginner can click play (`c68`, `c69`, `c70`). It links the Colab notebook and `https://python.langchain.com/en/latest/index.html` (`c71`, `c72`). It does not link a GitHub repository (`c74`). The caption's chat GPT, Lang chain, and Google collab, and the description's GPT LLM, Langchain, and Google Colab, do not state one product sentence (`c75`, `c76`, `c77`, `c78`).

The concrete page claim is the revenue sentence on Meta's release. The page is dated February 1, 2023, which is not `published_on` (`c81`). It says revenue was $32.17 billion and $116.61 billion for the fourth quarter and full year 2022, and the year-ended December 31, 2022 row is $116,609 million (`c82`). The page does not contain 104.2 (`c83`). His 104.2 billion result and that full-year figure do not state one revenue sentence (`c84`). The same page's forward-looking statements include the impact of macroeconomic conditions on our business and financial results (`c85`). His biggest-risks sentence uses their and does not match that list (`c86`). The press-release PDF was not opened, and the page does not identify the earnings PDF he downloaded (`c87`).

The Colab URL returned a sign-in page whose text includes Error 401. No notebook cells were visible, so the install list, the PDF URL, and the scientific-coding attribution are not established by that open (`c79`, `c80`). Five searches did not identify a repository named scientific coding, and no repository page was opened (`c96`). Chroma issue 306, opened April 7, 2023, pastes the warning Using embedded DuckDB without persistence: data will be transient, including the `logger.warning` line (`c88`, `c89`, `c90`). His duct DB wording and that warning do not state one persistence sentence, and the source file was not opened (`c91`, `c92`). The description's LangChain URL resolved to the current LangChain overview, which does not name the unstructured PDF loader or the vector store index Creator (`c93`, `c94`, `c95`). `https://forwardfuture.ai/` and the earnings PDF were not opened (`c73`, `c97`).

## Evidence and assertions

| Claim | Assertion | Sources |
| --- | --- | --- |
| `c1`–`c59`, `c98`, `c99` | asserted | `s1` |
| `c60`–`c74` | asserted | `s2` |
| `c75`–`c78` | asserted | `s1`, `s2` |
| `c79` | asserted | `s3` |
| `c80` | insufficient | `s3` |
| `c81`–`c83`, `c85`, `c87` | asserted | `s4` |
| `c84`, `c86` | asserted | `s1`, `s4` |
| `c88`–`c90`, `c92` | asserted | `s5` |
| `c91` | asserted | `s1`, `s5` |
| `c93`, `c94` | asserted | `s6` |
| `c95` | asserted | `s1`, `s6` |
| `c96` | insufficient | `s2` |
| `c97` | asserted | `s2`, `s4` |

## Open questions

- The inspiring repository he calls scientific coding was not identified (`c96`).
- The Colab notebook did not render, so the cells he points at were not read (`c80`).
- The earnings PDF that produced the 104.2 billion read-out was not opened (`c87`, `c58`).
- The chromadb source file that contains the warning was not opened. The opened page is an issue that pastes a traceback (`c92`).
- `https://forwardfuture.ai/` was named and was not opened (`c73`).

## Downstream notes

### Course platform

- A lesson can contrast index 25's weight fine-tune with this video's opening use of fine-tune, where the narrated steps are a PDF loader, a vector store, and `index.query` (`c50`, `c99`, `c18`, `c19`, `c39`).
- The read-out that meta made 104.2 billion in 2022 is his query result. Meta's February 1, 2023 release states full-year 2022 revenue of $116.61 billion (`c40`, `c82`, `c84`).
- Caption spellings Lang chain, Google collab, popular utils, and duct DB are not the same strings as the title, the description, or the Chroma issue (`c76`, `c77`, `c54`, `c91`).

### Market research

- On 2023-04-03 the description sells a beginner Colab path that uses Langchain, the OpenAI API, and PDF libraries to ingest a document and ask questions (`c68`, `c70`, `c60`).
- The description's LangChain link now resolves to an overview that does not name the loader or the vector store index Creator (`c72`, `c93`, `c94`).
- The notebook URL in the description did not return the notebook (`c71`, `c79`).

## Sources

| Id | Title | Locator |
| --- | --- | --- |
| `s1` | Stored captions for bOS929yCkGE | `matthew-berman/bOS929yCkGE.txt` |
| `s2` | How to Fine-Tune an LLM with a PDF - Langchain Tutorial | `https://www.youtube.com/watch?v=bOS929yCkGE` |
| `s3` | Google Colab | `https://colab.research.google.com/drive/1RXTs4FPcFCVb9_ZAWBBxLoYQEcKz37x9` |
| `s4` | Meta Reports Fourth Quarter and Full Year 2022 Results | `https://investor.atmeta.com/investor-news/press-release-details/2023/Meta-Reports-Fourth-Quarter-and-Full-Year-2022-Results/default.aspx` |
| `s5` | Import error with chromadb.Client() · Issue #306 | `https://github.com/chroma-core/chroma/issues/306` |
| `s6` | LangChain overview | `https://docs.langchain.com/oss/python/langchain/overview` |
