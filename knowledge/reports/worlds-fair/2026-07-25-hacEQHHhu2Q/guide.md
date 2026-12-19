# Guide — hacEQHHhu2Q

Status is draft. Spoken strings and printed strings stay separate. The recording says tech lead on the AI edge team at Google and a moderator says Corman (c1). YouTube, the talk page, and the speaker page print Cormac Brick (c2, c3). Those strings were not equated. Continuity found one printed-name match on earlier catalog row `-TiET_K-E_g` and no committed bundle for that row (c5). Name that talk; do not retell it here. Google AI Edge is the division. DeepMind is not Google. Google AI Edge was not equated to Google DeepMind (c16).

## inference_model_systems

### Prerequisites

The catalog date is 2026-07-25. Storage `created_at` is 2026-08-22T20:32:54.412Z and is not a publication date (c4). A reader needs the small-versus-tiny split and the memory budget: weights, runtime, KV cache, and device RAM (c8).

### Setup

The LiteRT-LM README at commit `79938c8c83b5375957100c4078da9b6a29692da6` prints (c12, c38):

```text
uv tool install litert-lm
```

The Gemma 4 docs Get Started block prints the same install line and a `litert-lm run` command for `litert-community/gemma-4-E2B-it-litert-lm` (c38). LiteRT at commit `88931f4ceb49669f011dccb87ffd429c9d87c2db` prints `uv pip install litert-cli-nightly` (c13).

### Configuration

MTP is documented as Multi-Token Prediction on the Gemma 4 LiteRT-LM page, with up to 2.2x decode speedup on mobile GPUs (c11). The LiteRT-LM README What's New v0.21.0 mentions MTP drafter support and a `--speculative-decoding=on` sample (c12).

### Code

Gallery is the public trial app: Android 12 and up, iOS 17 and up, fully offline (c15). The old `ai-edge-quantizer` repository is deprecated in favor of LiteRT Quantizer (c17).

### Failure modes

Current Gemma 4 docs list E2B model size 2.58 GB and Raspberry Pi 5 16GB decode 8 tk/s (c10). The talk-page slide lists 7.6 tk/s on Raspberry Pi 5 (c9). Those figures were kept separate. Vendor docs do not state 2.9 bits per weight or 841 MB (c33).

### Entity

Heard lighter TLM, lighter t, and mediapipe were not equated to LiteRT-LM, LiteRT, and MediaPipe (c32). The speaker page prints Google AI Edge (c3).

### Industry

The LiteRT-LM README says the runtime powers on-device GenAI in Chrome, Chromebook Plus, and Pixel Watch (c12). No customer case study was named (c35).

### Technical research

Gemma 2 arXiv 2408.00118 and Gemma 3 arXiv 2503.19786 exist. Neither abstract names a code repository. The Gemma 3 HTML lists Cormac Brick (c29, c30). Those papers do not establish the talk's 2.9-bit serving recipe (c33).

### Course-platform notes

Learning objective: separate weight size, active RAM, and device RAM (c8, c10). Misconception: treating the current Gemma 4 docs table as the talk-day decode table (c9, c10).

### Market-research notes

Actors: Google AI Edge as the printed division (c3, c16). Offer: LiteRT-LM, LiteRT, MediaPipe, Gallery (c12–c15). Date: catalog and YouTube 2026-07-25 (c2, c4).

## post_training_continual_learning

### Prerequisites

Tiny models in this talk need fine-tuning rather than prompting (c23). FunctionGemma is documented as Gemma 3 270M trained for function calling (c18).

### Setup

The FunctionGemma model card Basic Usage section prints (c39):

```text
pip install torch
pip install transformers
```

The current Gemma fine-tuning tutorial prints `%pip install transformers datasets accelerate evaluate trl protobuf sentencepiece` and uses TRL `SFTTrainer` for 8 epochs (c31).

### Configuration

The 2026-01-16 Developers Blog guide uses dataset `bebechien/SimpleToolCalling` and a 50/50 split (c31, s15). The redirected mobile-actions tutorial uses an inline SimpleToolCalling list, not `google/mobile-actions` (c31).

### Code

The Mobile Actions notebook lives in archived `google-gemini/gemma-cookbook` at file commit `461e9f6fd44015171ca0efdbbfe7979427da8ea3` (c31). The notebook does not print LoRA (c31). Heard Laura adapters were not equated to LoRA (c32).

### Failure modes

The dataset card does not state a 10,000 to 10 million synthetic range (c21, c23). The talk page does (c23).

### Entity

Heard function Gemma was not equated to printed FunctionGemma (c32). The card authors line prints Google DeepMind (c18). That is the model publisher, not this talk's employer division.

### Industry

No customer deployment was named (c35). Gallery lists Mobile Actions as a FunctionGemma 270m finetune (c15).

### Technical research

The FunctionGemma card and blog state 58 percent to 85 percent after Mobile Actions fine-tuning (c18, c19). The YouTube description states over 86% (c20). Those figures stay contested (c20).

### Course-platform notes

Learning objective: distinguish base FunctionGemma from a Mobile Actions fine-tune (c18). Discussion: why 85 percent and over 86 percent were not equated (c20).

### Market-research notes

Offer: FunctionGemma 270M, Mobile Actions dataset, Gallery demo (c15, c18, c21). Dates: FunctionGemma blog 2025-12-18; earlier Brick talk 2026-05-20 (c19, c36).

## multimodal_realtime_systems

### Prerequisites

Voice-to-function calling puts a speech model in front of a function-calling model (c20). FastVLM is the named tiny vision model on the talk page (c26).

### Setup

The FastVLM Hub card prints `huggingface-cli download apple/FastVLM-0.5B` (c26). The repository README prints `conda create -n fastvlm python=3.10`, `conda activate fastvlm`, and `pip install -e .` (c26, s22).

### Configuration

The talk-page essay says Gemma 4 image budgets are about 500 tokens medium and 1,120 high resolution (c34). Opened Gemma 4 product pages do not state those counts (c34).

### Code

FastVLM arXiv 2412.13303 names code at `https://github.com/apple/ml-fastvlm` (c27). The talk-page resource URL used the `apple/ml-fastVLM` spelling and redirected to `apple-aiml-research/ml-fastvlm` (c26).

### Failure modes

The Hub card lists model size 0.8B params. The talk and the paper abstract use 0.5B wording (c26, c27). Those figures were not equated. No robot repository was opened (c25).

### Entity

Heard Apple fast VLM was not equated to printed FastVLM by the recording alone. The talk page prints Apple FastVLM (c26). Heard open doc mini v2 and Zavier were not equated to Open Duck Mini v2 and Xavier (c25).

### Industry

The speaker page names AI Edge Eloquent as the offline dictation app (c24). The YouTube description does not print that name (c24).

### Technical research

FastVLM abstract: 0.5B LLM, 85x faster TTFT versus LLaVA-OneVision at 1152x1152 (c27). The abstract supports existence and the named comparison. The method section was not required for that existence claim.

### Course-platform notes

Learning objective: separate ASR, function calling, and vision as tiny-model jobs (c20, c26). Misconception: treating the Hub 0.8B size as the talk's 0.5B wording (c26).

### Market-research notes

Actors: Apple FastVLM as a third-party tiny VLM (c26, c27). Offer: Gallery Ask Image and Audio Scribe as related on-device features (c15).

## tools_protocols_integrations

### Prerequisites

Function calling here is a device-control contract, not an agent-orchestration harness. Strategy, framework, and tools for large-company agent orchestration are insufficient for this talk.

### Setup

Chrome Summarizer feature detection from the docs page (c28):

```javascript
if ('Summarizer' in self) {
  // The Summarizer API is supported.
}
```

### Configuration

Summarizer is documented as Chrome 138 stable. Proofreader is documented as Developer trial with an origin trial in Chrome 141 to 145 (c28). Those statuses were not equated to the recording's developer-preview wording (c28).

### Code

The FunctionGemma card shows a `get_current_temperature` function-call example after the install and load blocks (c39).

### Failure modes

The recording and description say about 10 or ten actions. The dataset viewer shows seven tools (c22). Chrome docs name Gemini Nano, not tiny Gemma models (c28).

### Entity

Heard mobile actions and hugging face were not equated to `google/mobile-actions` and Hugging Face by the recording alone (c32). The dataset card prints those Hub ids (c21).

### Industry

Chrome docs establish Summarizer and Proofreader APIs. They do not establish that Chrome shipped those APIs with tiny models (c28).

### Technical research

No paper was opened for this direction beyond the Gemma reports already cited (c29, c30). The function-calling contract is the model card and dataset card (c18, c21).

### Course-platform notes

Learning objective: read a function-calling reliability figure with its evaluation definition (c20). Discussion: ten actions versus seven viewer tools (c22).

### Market-research notes

Offer: Mobile Actions dataset, FunctionGemma, Chrome built-in Summarizer and Proofreader (c18, c21, c28). Packaging: Chrome 138 stable versus Proofreader developer trial (c28).
