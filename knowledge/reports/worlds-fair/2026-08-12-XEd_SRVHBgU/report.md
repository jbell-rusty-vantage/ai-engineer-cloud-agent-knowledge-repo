# Adaption Labs: Gradient-Free Continual Learning — Sara Hooker

Draft report for World's Fair video `XEd_SRVHBgU`. Catalog published date 2026-08-12. Storage time is not that date. Status stays `draft`.

## Question

What do Adaption Labs' AutoScientist and Adaptive Data pages, the `adaption` SDK docs, the Invent a Dataset paper, and the SSRN essay On the Slow Death of Scaling establish about this talk?

## Answer

The catalog title says gradient-free continual learning. The recording does not use those words (`v-c4`). Sara Hooker describes AutoScientist as a loop that co-optimizes data and training, a budget stop she calls genetic flow, and a paper she calls So Death of Scaling (`v-c7`, `v-c8`, `v-c10`). Adaption's later pages split that language. The October 2026 explainer uses gradient-free for inference-time changes that leave core weights unchanged, and it does not publish the algorithm (`t-c3`, `t-c4`, `t-c24`). The AutoScientist docs specify SFT or DPO, LoRA or full fine-tuning, and a recorded gradient norm (`t-c11`). The May 2026 launch post puts training-free real-time adaptation in future work (`t-c7`).

The public developer surface is the Python package `adaption` and the notebook repo `adaptionlabs/adaption-runbooks` at commit `40b3c6a93022b1dfec59262bdf8248a85b4a7d24` (`p-c8`, `p-c14`). The docs link `github.com/adaptionlabs/adaption-python`. That URL returned GitHub's not-found page on this retrieval (`p-c21`). The named deployment is the 4 August 2026 AI Singapore pilot (`p-c17`, `p-c18`). The paper the product pages do not name, and the talk does not name, is arXiv:2610.01674, which uses AutoScientist as a hyperparameter search and then LoRA SFT (`t-c15`, `t-c16`).

The scaling essay that search opened is SSRN 5877662. Its abstract says the relationship between training compute and performance is uncertain (`m-c3`). The full text was not captured, so the under-13B chart she describes is not established by the essay (`m-c6`, `v-c10`). The speaker page links a different SSRN id, 4957834, which returned HTTP 410 (`v-c16`).

Samuel Denton's Applied Compute talk `ZTA0GwpAUak` is a different speaker and company on a neighboring continual-learning title. This guide does not restate that method.

## Open

No public repository implements a gradient-free continual-learning algorithm for Adaption (`t-c24`). Merve's tweet and the name Yans stay unresolved. The Stanford breakthrough map stays unresolved.
