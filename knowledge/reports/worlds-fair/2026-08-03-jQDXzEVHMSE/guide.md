# Guide — turbopuffer on object storage

Video jQDXzEVHMSE. Catalog published 2026-08-03. Storage created_at 2026-08-15T03:59:22.293Z is not a publication date (c1, c2, c3). Status of this bundle stays draft.

Gergely Orosz also appears on catalog rows CS5Cmz5FssI and wjk0ulMAkbc, published 2026-04-21. Kuba Rogut's turbopuffer talks are zKk7sDMGDEQ and UM6sFg_jdlE. None of those four has a committed bundle (c26). This guide does not summarize them. Simon Eskildsen has no earlier bundle.

## Prerequisites

- The recording's first version and the architecture page are different dates. July and October 2023 are his spoken prototype and release (c9, c10). The architecture page was captured on 2026-12-11 and does not say it is that prototype (c11, c12).
- SPFresh is the paper the architecture page links. The recording never says the name (c13, c15).
- The spoken launch price is not the pricing page. One dollar per million vectors is the recording (c19). Plan minimums and logical bytes are the pricing page (c20).
- sirupsen/napkin-math at `44e8f8ab477d91138d15edbac4bfe4614019cc2c` is a 2026-11-10 README. His spoken two-dollar memory price is the recording (c6, c7).
- Aman and Swallow have no settled surnames (c27). Toxiproxy is not in the recording (c25).

## Entity

Simon Hørup Eskildsen is the co-founder and CEO. The recording is heard as Simon Ericson. The YouTube title and the about page are the spelling (c4, c5). He says he joined Shopify in 2013, still in high school, and left in 2021 (c5). Justine Li is the co-founder the recording credits with replacing the nginx cache (c18). The about page also lists Bojan Serafimov and Morgan Gallant, matching the given names Buen and Morgan in the raise story, and it says the company is backed by Lachy Groom, matching the Locky he called (c23). Gergely Orosz is the interviewer at The Pragmatic Engineer, not a turbopuffer employee (c4).

turbopuffer is the company. It is not a Shopify product and not an AWS, GCP, or Azure service. The about page's founding memo is dated Wednesday, October 4, 2023 (c23).

## Industry

The recording's offer at launch is a hosted search service that kept vectors in object storage and posted a price of one dollar per million vectors, against a guess of about one hundred dollars per million for something that worked (c19). He says Cursor was the first customer, about eight people at the time, and that the first bill was 95 percent below the previous vendor after a promise near four thousand dollars a month (c18). He says Readwise could not ship recommendations at about thirty thousand dollars a month of vector storage against about five thousand dollars of other infrastructure (c8).

The pricing page captured for this bundle does not restate that per-million price. It lists a launch minimum of $16 a month, a scale minimum of $256 a month, and an enterprise minimum of $4,096 a month, and it bills logical bytes, four bytes per f32 dimension (c20). The about page, not the recording, states 1T+ documents, 10M+ writes per second, and 100k+ queries per second, and names Lachy Groom and Thrive as backers (c23).

He says CPU supply is tight because reinforcement-learning jobs and agents need CPUs, and that new machines follow power. turbopuffer, he says, can run several GCP shapes, and he names C4s, Z4Ds, and ARM C4As (c24). That is a capacity remark. It is not a claim that the product is a GPU inference engine.

## Technical research

### What he says he shipped in 2023

He describes the first design as a clustering pass: write each cluster to a file, write the centroids to another file, download the centroids, then download the n closest clusters (c10). He says S3's durability was the point and its latency was the problem. The p99 he quotes for a 256 or 512 kilobyte object is about 200 milliseconds, so a tree of round trips has to be designed at the p99 or the p999, not the median (c9). He says he did not write a cache. He put nginx in front of S3, on one server, and deleted cache files by shelling out. Writes, he says, were committed to object storage, so stopping the VMs did not lose the data (c10). Justine later replaced that nginx cache with a file cache (c18).

He says he barely implemented an LSM. He does not name SPFresh, HNSW, DiskANN, or BM25.

### What the architecture page says now

The page says Rust binaries read the database on object storage. After the first query, documents sit on NVMe on that query node. It gives p50 874 milliseconds for a cold query of one million documents and p50 14 milliseconds once that node has cached them. A namespace commits at most one WAL entry per second (c11).

It says the vector index is based on SPFresh and is centroid-based so a cold query can download centroids and then fetch cluster bytes in a large round trip, which it prefers to a graph walk such as HNSW or DiskANN. It budgets about 100 milliseconds per object-storage round trip and about 400 milliseconds for three or four of them. Full-text search on that page is an inverted BM25 index (c12). The figure names `centroids.bin` and `clusters-1.bin`. That layout is the same shape as his spoken cluster files. The page does not say this layout is the October 2023 nginx deploy, and it does not say the product runs LIRE (c15).

### The paper the page cites

The SPFresh link is https://doi.org/10.1145/3600006.3613166. That ACM page is the SOSP '23 paper, pages 545–561, published 23 October 2023 (c13). arXiv 2410.14452 has the same title, lists that DOI as a related DOI, and is submitted 18 October 2024 (c13). The abstract says updates happen in place: LIRE splits a partition and reassigns vectors at the boundary, and at a billion vectors with a 1 percent daily update rate the authors report 1 percent of the DRAM and under 10 percent of the cores of a rebuild baseline at peak (c14). The abstract supports that the paper exists and what LIRE is. It does not say turbopuffer implements LIRE. The abstract page names no code repository (c16). No public repository for the 2023 server was found (c17).

### Napkin math

The method in the talk is a table of hardware ceilings used to argue with a benchmark. His example: three-term search should be computable from posting-list bytes and DRAM bandwidth, which he puts near 100 gigabytes per second on multiple cores, so a 10 second benchmark against a 10 millisecond ceiling means someone is wrong (c6). The fsync example is the same move. One millisecond per fsync suggests one thousand durable writes per second. A small MySQL did about ten thousand, because the fsync covered a batch, which he says he checked with BPF traces (c6).

The README at `44e8f8ab` is later. Its cost table lists memory at $2.5 per GB-month and regional blob storage at $0.02 per GB-month (c7). Two cents for blob storage matches the sentence in the recording. $2.5 does not match his spoken $2. Use the page you are reading. A commit note on that GitHub page says plain `cargo bench` measures what the README reports (c7).

## Setup

Python client, from the quickstart Connect section (c21, sn1, sn2). Context7 describes library `/turbopuffer/turbopuffer-python` at v1.12.1. In that constructor, `api_key` defaults to `TURBOPUFFER_API_KEY` and `region` defaults to `TURBOPUFFER_REGION` (c22). The quickstart still passes both.

```bash
# https://github.com/turbopuffer/turbopuffer-python
pip install turbopuffer
```

```python
import os
import uuid
import turbopuffer

tpuf = turbopuffer.Turbopuffer(
    api_key=os.getenv("TURBOPUFFER_API_KEY"), # created here: https://turbopuffer.com/dashboard
    region="gcp-us-central1", # choose best region: https://turbopuffer.com/docs/regions
)
namespace = os.getenv("TURBOPUFFER_NAMESPACE", f"quickstart-{uuid.uuid4().hex[:8]}")
ns = tpuf.namespace(namespace)
```

The snippets do not include a key. They do not start the 2023 server. That server was not found as a repository (c17).

## Failure modes

- Treating the architecture page's 14 millisecond cached p50, or its 100 millisecond round-trip budget, as the 200 millisecond S3 p99 he spoke (c9, c11, c12).
- Treating LIRE's DRAM and core figures as turbopuffer production numbers (c14, c15).
- Quoting one dollar per million vectors from the pricing page. That sentence is the recording (c19, c20).
- Quoting the README's $2.5 memory price as the number he says he memorized (c6, c7).
- Importing Toxiproxy, a headcount, or an acquisition from the August packet (c25).

## Course-platform notes

A lab can separate three texts: the spoken 2023 file layout (c10), the current architecture page (c11, c12), and the SPFresh abstract (c14). The discussion is which sentence is allowed to explain LIRE. A second lab can recompute his fsync ceiling, one thousand writes per second, and then read why he says the measured ten thousand was batching (c6), using the README only for the later cost table (c7).

## Market-research notes

Actors are turbopuffer, Cursor as the first customer he names, and Readwise as the budget that blocked a recommendation feature (c8, c18). The offer in the recording is object-storage search at a spoken dollar per million vectors (c19). The offer on the captured pricing page is usage against plan minimums, billed in logical bytes (c20). The about page's scale sentence and the October 4, 2023 memo date are company-page facts, not recording facts (c23). Kuba Rogut's earlier catalog talks are the same company and a different speaker (c26).
