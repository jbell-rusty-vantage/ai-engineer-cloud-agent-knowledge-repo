# Building Turbopuffer — Simon Eskildsen, with Gergely Orosz

Catalog published 2026-08-03. The YouTube upload date is the same day. Storage created_at 2026-08-15T03:59:22.293Z is metadata (c1, c2, c3).

## Question

What do the recording, the current turbopuffer architecture and pricing pages, sirupsen/napkin-math, and the SPFresh paper the architecture page links establish about this talk?

## Findings

Simon Eskildsen is CEO of turbopuffer. The recording hears the surname as Ericson. The title and the about page spell Eskildsen (c4, c5). Gergely Orosz interviews him. Two earlier catalog rows are also Orosz interviews, and two Kuba Rogut rows are other turbopuffer talks. Those four are not this session (c26).

The technical story he tells is a 2023 prototype. Cluster files, a centroid file, an nginx cache in front of S3, one server, and writes durable in object storage (c9, c10). He prices the launch at one dollar per million vectors and calls Cursor the first customer, with a 95 percent lower first bill (c18, c19). Readwise is the earlier budget mismatch, about thirty thousand dollars against about five thousand (c8).

The architecture page, captured 2026-12-11, describes a later service: Rust nodes, an NVMe cache, a one-WAL-entry-per-second namespace, a centroid index it attributes to SPFresh, and BM25 for full text (c11, c12). SPFresh is the SOSP '23 paper at DOI 10.1145/3600006.3613166. arXiv 2410.14452 is that paper's abstract, submitted 18 October 2024 (c13). The abstract's mechanism is LIRE. The architecture page does not say turbopuffer runs LIRE, and the recording does not name the paper (c14, c15). Neither the abstract nor this session produced a server repository (c16, c17).

Napkin math in the talk is the habit of computing a ceiling before trusting a benchmark, including the fsync batching example (c6). The README at commit `44e8f8ab` is a November 2026 cost table. Regional blob storage at two cents a gigabyte matches his sentence. Memory at $2.5 a gigabyte-month does not match the two dollars he says (c7).

The pricing page does not repeat the dollar-per-million sentence. It publishes plan minimums and logical-byte billing (c20). The Python quickstart is the setup this bundle copies (c21, c22).

## Open questions

- The recording day is not a calendar date here. The YouTube page links a schedule slot id containing `2026_06_30`, and that schedule page was not opened.
- The ACM page shows artifact badges. Their targets were not opened, so the paper's code repository stays unknown (c16).
- Aman and Swallow are unresolved (c27).
- Current per-query and per-gigabyte rates on the pricing calculator were not legible in the capture, so they are not stated (c20).

## Course-platform

See `guide.md`. Keep the 2023 spoken layout, the architecture page, and the SPFresh abstract as three texts (c10, c12, c14, c15).

## Market research

See `guide.md`. Cursor and Readwise are the case studies the recording actually tells (c8, c18). The about page's traffic figures are a separate source (c23).
