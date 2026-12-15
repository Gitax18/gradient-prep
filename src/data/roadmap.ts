import { R } from './resources'
import { SUBJECTS } from './subjects'
import type { Topic } from './types'

/**
 * The self-paced AI engineering roadmap: no dates, just an order.
 * Stages reuse topics from the eval plan (progress is shared), plus a few extra topics below.
 */

export interface Stage {
  id: string
  title: string
  why: string
  topicIds: string[]
  build: string
}

export const EXTRA_TOPICS: Topic[] = [
  { id: 'fd-git', title: 'Git and GitHub workflow', detail: 'Branches, rebasing vs merging, pull requests, resolving conflicts, writing good commit messages.', query: 'git branching rebase pull request tutorial' },
  { id: 'fd-linux', title: 'Linux shell basics', detail: 'Navigating files, pipes, grep, processes, environment variables, ssh, a little bash scripting.', query: 'linux command line basics for developers' },
  { id: 'fd-http', title: 'HTTP, REST and JSON', detail: 'Requests and responses, methods, status codes, headers, JSON payloads, calling APIs from Python.', query: 'HTTP REST API basics explained' },
  { id: 'fd-sql', title: 'SQL fundamentals', detail: 'SELECT, joins, GROUP BY, subqueries, window functions; enough to analyse logs and eval results.', query: 'SQL joins group by window functions tutorial', resources: [R.sqlbolt] },
  { id: 'gn-hybrid', title: 'Hybrid search and reranking', detail: 'BM25 plus dense retrieval, reciprocal rank fusion, cross-encoder rerankers, measuring the gain with recall@k.', query: 'hybrid search BM25 dense reranking RRF', resources: [R.contextualRetrieval] },
  { id: 'gn-agent-safety', title: 'Agent safety and sandboxing', detail: 'Tool permissions, sandboxed code execution, human approval for risky actions, prompt injection through tool output.', query: 'AI agent sandboxing tool permissions prompt injection' },
  { id: 'gn-data', title: 'Dataset curation and synthetic data', detail: 'Collecting, cleaning and deduplicating training data; generating synthetic examples and filtering them by quality.', query: 'LLM fine tuning dataset curation synthetic data' },
  { id: 'gn-p-rag', title: 'Project: RAG app with evals', detail: 'Hybrid retrieval, citations, a 50-question eval set with recall@k and faithfulness, deployed behind an API.', query: 'RAG project with evaluation end to end' },
  { id: 'gn-p-agent', title: 'Project: agent with tools and MCP', detail: 'An agent that uses 3–5 tools through MCP, with step limits, tracing and a trajectory eval.', query: 'build AI agent MCP tools project' },
  { id: 'gn-p-eval', title: 'Project: eval harness', detail: 'Golden set, rubric judge calibrated against your labels, results by slice, regression report in CI.', query: 'LLM eval harness project golden dataset' },
  { id: 'gn-p-ft', title: 'Project: fine-tune vs prompt study', detail: 'LoRA on a small open model for one task, compared with a prompt-only baseline on the same eval set.', query: 'LoRA fine tune vs prompt engineering comparison', resources: [R.loraTips] },
  { id: 'gn-p-deploy', title: 'Project: deploy with monitoring', detail: 'Ship one project to the cloud with logs, cost per request, latency dashboards and a rollback path.', query: 'deploy LLM app monitoring cost latency' },
]

export const STAGES: Stage[] = [
  {
    id: 'foundations', title: 'Programming foundations',
    why: 'Every later stage is Python code that calls APIs and reads data. Make these automatic first.',
    topicIds: ['py-oop', 'py-core', 'py-types', 'py-async', 'py-tooling', 'py-data', 'fd-git', 'fd-linux', 'fd-http', 'fd-sql'],
    build: 'A typed async script that calls a public API in parallel, with tests',
  },
  {
    id: 'math', title: 'Math and ML essentials',
    why: 'Only the ideas transformers are built from: vectors, gradients, softmax, cross-entropy, backprop.',
    topicIds: SUBJECTS.find((s) => s.id === 'math-ml')!.topics.map((t) => t.id),
    build: 'micrograd from scratch and a small MLP in PyTorch',
  },
  {
    id: 'transformers', title: 'Transformers',
    why: 'Build one from scratch once and architecture questions stop being abstract.',
    topicIds: SUBJECTS.find((s) => s.id === 'transformers')!.topics.map((t) => t.id),
    build: 'nanoGPT trained on a small text corpus',
  },
  {
    id: 'internals', title: 'How LLMs work inside',
    why: 'Tokenizers, training stages and inference explain cost, latency and most failure modes.',
    topicIds: ['li-token', 'li-pretrain', 'li-post', 'li-reason', 'li-kv', 'li-decode', 'li-quant', 'li-context', 'li-landscape', 'li-genmodels'],
    build: 'A BPE tokenizer and a one-page internals cheat sheet',
  },
  {
    id: 'building', title: 'Building with LLM APIs',
    why: 'The everyday work of an AI engineer: calling models reliably and getting usable output.',
    topicIds: ['ap-api', 'ap-prompt', 'ap-structured', 'py-pydantic', 'ap-context', 'ap-multimodal'],
    build: 'A streaming FastAPI endpoint that returns validated JSON',
  },
  {
    id: 'rag', title: 'Retrieval and RAG',
    why: 'Most production LLM apps ground answers in your own data. Retrieval quality decides answer quality.',
    topicIds: ['ap-vector', 'ap-rag', 'gn-hybrid', 'ev-rag'],
    build: 'RAG over your own notes with citations and recall@k numbers',
  },
  {
    id: 'agents', title: 'Agents and tools',
    why: 'Agents add planning and tool use, and with them new failure modes to control.',
    topicIds: ['ap-agents', 'ap-mcp', 'ap-frameworks', 'gn-agent-safety', 'ev-agent'],
    build: 'An MCP server and an agent that uses it, with step limits',
  },
  {
    id: 'evals', title: 'Evals',
    why: 'How you know a change made things better. A separate interview round at many AI companies.',
    topicIds: ['ev-why', 'ev-error', 'ev-code', 'ev-ref', 'ev-judge', 'ev-human', 'ev-data', 'ev-stats', 'ev-bench', 'ev-safety', 'ev-online', 'ev-tools'],
    build: 'An eval harness with a calibrated LLM judge',
  },
  {
    id: 'finetune', title: 'Fine-tuning and data',
    why: 'When prompting and retrieval are not enough: adapt a model, and know when not to.',
    topicIds: ['li-ft', 'gn-data', 'op-finetune'],
    build: 'A LoRA fine-tune scored against a prompt baseline',
  },
  {
    id: 'production', title: 'Production and LLMOps',
    why: 'Latency, cost, reliability and safety separate a demo from a product.',
    topicIds: ['op-serving', 'li-throughput', 'op-latency', 'op-cost', 'op-reliability', 'op-guardrails', 'op-observe', 'op-release', 'op-security'],
    build: 'An LLM gateway with fallbacks, caching and cost tracking',
  },
  {
    id: 'backend', title: 'Backend for AI apps',
    why: 'AI features live inside services: APIs, databases, queues and auth.',
    topicIds: SUBJECTS.find((s) => s.id === 'backend')!.topics.map((t) => t.id),
    build: 'A tested FastAPI service with Postgres, Redis and a worker queue',
  },
  {
    id: 'design', title: 'System design',
    why: 'Classic building blocks first, then the GenAI parts on top of them.',
    topicIds: SUBJECTS.find((s) => s.id === 'system-design')!.topics.map((t) => t.id),
    build: 'Written designs for 5 classic and 5 GenAI systems',
  },
  {
    id: 'cloud', title: 'Cloud and deployment',
    why: 'Ship what you build: compute, storage, networking and managed model services.',
    topicIds: SUBJECTS.find((s) => s.id === 'aws')!.topics.map((t) => t.id),
    build: 'One project live on AWS with a dashboard and a teardown script',
  },
  {
    id: 'portfolio', title: 'Portfolio and interviews',
    why: 'Turn the work into proof: projects you can defend line by line, and practised interview loops.',
    topicIds: ['gn-p-rag', 'gn-p-agent', 'gn-p-eval', 'gn-p-ft', 'gn-p-deploy', 'ro-sde', 'ro-eval', 'ro-fde', 'ro-ai-tools', 'ro-star'],
    build: 'Five portfolio projects and two full mock interview loops',
  },
]

/** Every topic in the app, with the place it lives. */
export interface IndexedTopic extends Topic {
  home: { kind: 'subject' | 'extra'; id: string; label: string }
}

const index = new Map<string, IndexedTopic>()
for (const s of SUBJECTS) for (const t of s.topics) index.set(t.id, { ...t, home: { kind: 'subject', id: s.id, label: s.short } })
for (const t of EXTRA_TOPICS) {
  const stage = STAGES.find((st) => st.topicIds.includes(t.id))
  index.set(t.id, { ...t, home: { kind: 'extra', id: stage?.id ?? 'foundations', label: stage?.title ?? 'Roadmap' } })
}

export const topicById = (id: string) => index.get(id)
export const ALL_INDEXED = Array.from(index.values())
export const stageById = (id: string) => STAGES.find((s) => s.id === id)
export const stageTopics = (s: Stage) => s.topicIds.map((id) => index.get(id)).filter((t): t is IndexedTopic => !!t)
