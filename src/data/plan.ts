export interface Milestone {
  id: string
  date: string
  title: string
  approx?: boolean
}

export const MILESTONES: Milestone[] = [
  { id: 'eval-interview', date: '2026-12-28', title: 'AI evaluation engineer interview' },
  { id: 'intern', date: '2027-02-15', title: 'Intern recruiting', approx: true },
  { id: 'placements', date: '2027-08-01', title: 'Final placements', approx: true },
]

export interface Phase {
  id: string
  title: string
  start: string
  end: string
  line: string
}

export const PHASES: Phase[] = [
  { id: 'p0', title: 'Eval interview sprint', start: '2026-12-16', end: '2026-12-28', line: 'Error analysis, LLM-as-judge, statistics, pandas, SQL, README Quality Evaluator' },
  { id: 'p1', title: 'Python and only-the-needed ML', start: '2026-12-29', end: '2027-01-17', line: 'Finish OOP and typing; linear algebra, gradients, softmax, neural nets, PyTorch' },
  { id: 'p2', title: 'Transformers and LLM internals', start: '2027-01-18', end: '2027-02-07', line: 'Build nanoGPT and a tokenizer; KV cache, decoding, LoRA, DPO; RAG v1 in FastAPI' },
  { id: 'p3', title: 'Interview prep', start: '2027-02-08', end: '2027-02-14', line: 'GenAI system design intro, Readmely and Tally deep dives, mock interviews' },
  { id: 'p4', title: 'System design, backend depth, LLMOps', start: '2027-02-15', end: '2027-04-30', line: '12 classic and 8 GenAI designs, RAG v2, LLM gateway in Go, LoRA fine-tune' },
  { id: 'p5', title: 'AWS and deployment', start: '2027-05-01', end: '2027-07-31', line: 'Core services, Bedrock, Solutions Architect – Associate, RAG v2 live, mock loops' },
]

export interface PlanWeek {
  start: string
  end: string
  label: string
  focus: string[]
  deliverable: string
}

/** Weekly focus from the roadmap. Used to fill the week planner. */
export const PLAN_WEEKS: PlanWeek[] = [
  { start: '2026-12-29', end: '2027-01-03', label: 'W3', focus: ['Finish OOP: dunder methods, ABCs, dataclasses', 'Generators, decorators, context managers', 'Type hints + mypy', 'pytest fixtures and mocks', 'Linear algebra revision'], deliverable: 'Small typed library with tests' },
  { start: '2027-01-04', end: '2027-01-10', label: 'W4', focus: ['Calculus: gradients and chain rule', 'Probability, softmax, cross-entropy', 'Gradient descent and optimisers', 'Build micrograd from scratch', 'FastAPI chat endpoint with streaming'], deliverable: 'micrograd rebuilt; FastAPI streaming endpoint' },
  { start: '2027-01-11', end: '2027-01-17', label: 'W5', focus: ['Neural nets and backprop', 'PyTorch training loop on mps', 'makemore parts 1–2', 'Embeddings', 'LayerNorm and residuals'], deliverable: 'MLP trained on your Mac' },
  { start: '2027-01-18', end: '2027-01-24', label: 'W6', focus: ['Attention and masks', 'Multi-head attention', 'Transformer block', 'Encoder vs decoder families', 'nanoGPT build'], deliverable: 'nanoGPT trained on Tiny Shakespeare' },
  { start: '2027-01-25', end: '2027-01-31', label: 'W7', focus: ['Tokenization + build a BPE tokenizer', 'Pretraining and scaling laws', 'KV cache and decoding', 'Quantization', 'RAG v1: ingestion and retrieval'], deliverable: 'Tokenizer notebook; RAG v1 started' },
  { start: '2027-02-01', end: '2027-02-07', label: 'W8', focus: ['SFT, RLHF, DPO', 'LoRA and QLoRA', 'MoE and reasoning models', 'Structured output + agents', 'MCP server'], deliverable: 'RAG v1 done; LLM internals cheat sheet' },
  { start: '2027-02-08', end: '2027-02-14', label: 'W9', focus: ['GenAI system design: RAG Q&A', 'GenAI system design: support agent', 'Readmely ARCHITECTURE.md', 'Tally ARCHITECTURE.md', 'Mock interview'], deliverable: 'Two architecture docs; 2 mock interviews' },
]

export interface MonthBlock {
  start: string
  end: string
  label: string
  focus: string[]
}

export const PLAN_MONTHS: MonthBlock[] = [
  { start: '2027-02-15', end: '2027-03-31', label: 'Feb–Mar', focus: ['Classic system design problem', 'Backend depth: databases and caching', 'LLMOps topic', 'RAG v2 work', 'Conveyor MCP server'] },
  { start: '2027-04-01', end: '2027-04-30', label: 'Apr', focus: ['GenAI system design problem', 'LoRA fine-tune experiment', 'LLM gateway in Go', 'DDIA chapter', 'Mock design round'] },
  { start: '2027-05-01', end: '2027-06-30', label: 'May–Jun', focus: ['AWS core service', 'Deploy RAG v2 on AWS', 'SAA practice questions', 'DDIA chapter', 'Mock interview'] },
  { start: '2027-07-01', end: '2027-07-31', label: 'Jul', focus: ['Bedrock version of RAG', 'FDE decomposition drill', 'Full mock loop', 'Revise weak topics', 'Project pitch practice'] },
]
