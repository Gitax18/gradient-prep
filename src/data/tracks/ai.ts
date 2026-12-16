import { R } from '../resources'
import { topic as t, type Stage, type Topic } from '../types'

/**
 * AI engineering, from zero. Written for anyone in the batch: no Python assumed.
 * Self-paced, no dates. Each stage ends with something to build.
 */

export const AI_TOPICS: Topic[] = [
  // 1 Getting started
  t('ai-how-code-runs', 'How code runs', 'Files and folders, the terminal, what an interpreter does, how a program reads input and prints output. Ten minutes of this saves hours of confusion later.', { resources: [R.missingSemester, R.teachYourselfCs], query: 'how does a python program run beginners' }),
  t('ai-setup', 'Set up your machine', 'Install Python 3 and VS Code with the Python extension, run your first script from the terminal, and make a virtual environment with venv.', { resources: [R.pyTutorial], query: 'install python vs code virtual environment beginner' }),
  t('ai-shell', 'Terminal basics', 'cd, ls, mkdir, cp, mv, pipes, grep, environment variables, running scripts with arguments.', { resources: [R.missingSemester], query: 'linux terminal basics for beginners' }),
  t('ai-git', 'Git and GitHub', 'init, add, commit, branch, merge, push, pull requests and resolving conflicts. Keep every exercise in a repo from day one.', { resources: [R.learnGit, R.firstContributions], query: 'git and github tutorial for beginners', questions: ['What is the difference between git merge and git rebase?', 'How do you undo the last commit without losing the changes?'] }),

  // 2 Python basics
  t('ai-py-vars', 'Variables, numbers and strings', 'Types, arithmetic, f-strings, input(), converting between str, int and float.', { resources: [R.py4e, R.cs50p], query: 'python variables strings beginner' }),
  t('ai-py-flow', 'Conditions and loops', 'if, elif, else; for and while loops; range; break and continue.', { resources: [R.cs50p], query: 'python if else for while loop beginner' }),
  t('ai-py-funcs', 'Functions', 'Parameters and return values, default and keyword arguments, scope, writing small functions that do one thing.', { resources: [R.cs50p], query: 'python functions tutorial beginner' }),
  t('ai-py-collections', 'Lists, tuples, dicts and sets', 'When to use which, slicing, common methods, nested data like a list of dicts.', { resources: [R.py4e], query: 'python list dict set tuple explained', questions: ['List vs tuple: when would you pick each?', 'Why is checking `x in my_set` faster than `x in my_list`?'] }),
  t('ai-py-comp', 'Comprehensions and built-ins', 'List and dict comprehensions, enumerate, zip, sorted with key, any and all, min and max with key.', { resources: [R.thirtySeconds], query: 'python list comprehension enumerate zip' }),
  t('ai-py-files', 'Files, CSV and JSON', 'Reading and writing text files, the csv and json modules, pathlib for paths.', { resources: [R.automate], query: 'python read write json csv files' }),
  t('ai-py-errors', 'Errors and debugging', 'Reading a traceback, try and except, raising your own errors, the VS Code debugger.', { query: 'python exceptions debugging beginner' }),
  t('ai-py-modules', 'Modules, packages and pip', 'import, writing your own module, pip install, requirements.txt, one virtual environment per project.', { query: 'python modules pip requirements.txt venv' }),

  // 3 Python for real projects
  t('ai-py-oop', 'Classes and objects', 'Classes, __init__, methods, inheritance vs composition, @property, @classmethod, @staticmethod.', { resources: [R.udemy100Days], query: 'python OOP classes inheritance tutorial', questions: ['Inheritance vs composition: give an example where composition is better.', 'What is the difference between a classmethod and a staticmethod?'] }),
  t('ai-py-dunder', 'Dunder methods and dataclasses', '__repr__, __eq__, __len__, __iter__ and __call__; dataclasses for plain data.', { query: 'python dunder methods dataclasses' }),
  t('ai-py-iter', 'Iterators, generators, decorators', 'yield and lazy pipelines, writing a decorator that times a function, context managers and `with`.', { query: 'python generators decorators context managers', questions: ['What does a generator save compared with returning a list?', 'Write a decorator that retries a function 3 times.'] }),
  t('ai-py-types', 'Type hints and Pydantic', 'Type hints, running mypy, validating data with Pydantic models. LLM apps use these everywhere.', { resources: [R.pydantic], query: 'python type hints pydantic tutorial' }),
  t('ai-py-async', 'Async Python', 'The event loop, async and await, asyncio.gather, calling many APIs at once with httpx.', { resources: [R.realAsync, R.udemyAsyncio], query: 'python asyncio httpx tutorial', questions: ['Threads vs asyncio vs multiprocessing: which for 100 API calls, and why?'] }),
  t('ai-py-tests', 'Testing with pytest', 'assert, fixtures, parametrize, mocking an API call so tests run offline.', { query: 'pytest tutorial fixtures mocking' }),
  t('ai-py-tooling', 'Project layout and tooling', 'A src layout, ruff for linting and formatting, logging instead of print, secrets in .env files and never in git.', { query: 'python project structure ruff logging dotenv' }),

  // 4 DSA
  t('ai-dsa-bigo', 'Big-O and complexity', 'Time and space complexity, best and worst case, why a dict lookup is O(1) on average.', { resources: [R.neetcode, R.codingInterviewUni], query: 'big o notation explained' }),
  t('ai-dsa-arrays', 'Arrays, strings and hashing', 'Frequency maps, prefix sums, the two-sum pattern, grouping with dicts.', { resources: [R.neetcode, R.leetcodePatterns, R.theAlgorithms], query: 'arrays hashing leetcode patterns python' }),
  t('ai-dsa-pointers', 'Two pointers and sliding window', 'Sorted-array pairs, fixed and variable windows, longest substring problems.', { resources: [R.neetcode, R.leetcodePatterns], query: 'two pointers sliding window patterns' }),
  t('ai-dsa-stack', 'Stacks, queues and linked lists', 'collections.deque, valid parentheses, monotonic stack, reversing and merging linked lists.', { resources: [R.neetcode], query: 'stack queue linked list leetcode python' }),
  t('ai-dsa-search', 'Binary search and sorting', 'bisect, searching on the answer, sorting with keys, merge sort and quicksort ideas.', { resources: [R.neetcode], query: 'binary search patterns leetcode' }),
  t('ai-dsa-trees', 'Trees, heaps and graphs', 'Recursion, BFS and DFS, binary search trees, heapq for top-k, topological sort, union-find.', { resources: [R.neetcode, R.theAlgorithms], query: 'trees graphs BFS DFS leetcode python' }),
  t('ai-dsa-dp', 'Dynamic programming', 'Memoisation, 1D and 2D tables, knapsack, longest common subsequence, edit distance.', { resources: [R.neetcode, R.theAlgorithms], query: 'dynamic programming patterns beginners' }),

  // 5 Data and the web
  t('ai-http', 'HTTP, REST and JSON', 'Methods, status codes, headers, query strings, auth with API keys and bearer tokens.', { resources: [R.mdnHttp], query: 'HTTP REST API basics explained', questions: ['What is the difference between PUT and PATCH?', 'Which status code would you return for a rate-limited request?'] }),
  t('ai-requests', 'Calling APIs from Python', 'httpx or requests, pagination, timeouts, retries with exponential backoff, respecting rate limits.', { resources: [R.publicApis], query: 'python httpx requests retries backoff' }),
  t('ai-sql', 'SQL', 'SELECT, WHERE, JOIN, GROUP BY, HAVING, subqueries and window functions.', { resources: [R.sqlbolt], query: 'SQL joins group by window functions tutorial', questions: ['Find the second-highest score per user.', 'INNER vs LEFT JOIN: when do the results differ?'] }),
  t('ai-numpy', 'NumPy', 'Arrays, shapes, broadcasting, vectorised maths instead of Python loops.', { query: 'numpy tutorial broadcasting shapes' }),
  t('ai-pandas', 'pandas', 'DataFrames, filtering, groupby, merge, pivot tables; breaking results down by category.', { resources: [R.kagglePandas], query: 'pandas groupby merge pivot tutorial' }),
  t('ai-viz', 'Charts with Matplotlib', 'Line, bar and histogram charts; comparing two runs side by side.', { query: 'matplotlib tutorial beginner' }),

  // 6 Math
  t('ai-linalg', 'Linear algebra', 'Vectors, matrices, dot products, matrix multiplication and shapes; cosine similarity.', { resources: [R.b1bLinAlg, R.mmlBook], query: 'linear algebra for machine learning' }),
  t('ai-calc', 'Calculus for ML', 'Derivatives, the chain rule, partial derivatives and gradients: the idea behind backprop.', { resources: [R.b1bCalc], query: 'calculus for machine learning chain rule gradient' }),
  t('ai-prob', 'Probability', 'Distributions, expectation, conditional probability, Bayes, softmax as a probability distribution.', { resources: [R.statquest], query: 'probability for machine learning' }),
  t('ai-stats', 'Statistics', 'Mean and variance, sampling, confidence intervals, hypothesis tests. You need these to judge evals and A/B tests.', { resources: [R.statquest], query: 'statistics confidence interval hypothesis test explained', questions: ['Model A scores 82% and model B 84% on 200 questions. Is B better?'] }),
  t('ai-entropy', 'Entropy and cross-entropy', 'Why cross-entropy is the loss for language models, and what perplexity means.', { query: 'cross entropy loss perplexity explained' }),

  // 7 ML essentials
  t('ai-ml-what', 'What machine learning is', 'Supervised vs unsupervised learning, features and labels, train, validation and test splits.', { resources: [R.ngML], query: 'machine learning basics supervised unsupervised' }),
  t('ai-ml-regression', 'Linear and logistic regression', 'Loss functions and gradient descent, written by hand in NumPy.', { resources: [R.ngML], query: 'gradient descent linear regression from scratch' }),
  t('ai-ml-fit', 'Overfitting and regularisation', 'Bias and variance, regularisation, dropout, early stopping, cross-validation.', { resources: [R.statquest], query: 'overfitting regularization bias variance' }),
  t('ai-ml-metrics', 'Classification metrics', 'Accuracy, precision, recall, F1, the confusion matrix, ROC-AUC, and when each misleads.', { query: 'precision recall F1 explained', questions: ['When is accuracy a bad metric? Give an example.', 'Would you rather have high precision or high recall for a spam filter?'] }),
  t('ai-nn', 'Neural networks and backprop', 'Neurons, layers, activations, the forward pass and backprop. Build micrograd with Karpathy.', { resources: [R.zeroToHero, R.b1b], query: 'neural networks backpropagation explained' }),
  t('ai-pytorch', 'PyTorch basics', 'Tensors, autograd, nn.Module, a training loop, DataLoader, moving work to a GPU.', { resources: [R.pytorchTut, R.udemyPytorch, R.fastai], query: 'pytorch tutorial for beginners' }),
  t('ai-embeddings', 'Embeddings', 'Turning words and text into vectors; similarity search with cosine similarity.', { resources: [R.ytTransformers], query: 'embeddings explained machine learning' }),

  // 8 Transformers
  t('ai-tokens-pos', 'Tokens, embeddings and positions', 'Token ids, embedding tables, positional encodings, RoPE at idea level.', { resources: [R.illustrated, R.ytTransformers], query: 'transformer embeddings positional encoding explained' }),
  t('ai-attention', 'Self-attention', 'Queries, keys and values, scaled dot-product attention, the causal mask.', { resources: [R.b1bAttention, R.illustrated], query: 'self attention explained query key value', questions: ['Why do we divide by the square root of d_k?', 'What does the causal mask stop the model from doing?'] }),
  t('ai-block', 'Multi-head attention and the block', 'Attention heads, residual connections, LayerNorm and the MLP inside one transformer block.', { resources: [R.illustrated, R.ytTransformers], query: 'multi head attention transformer block' }),
  t('ai-archs', 'Encoder, decoder and both', 'BERT vs GPT vs T5, and why chat models are decoder-only.', { query: 'encoder vs decoder transformer BERT GPT' }),
  t('ai-gpt', 'Build a small GPT', "Follow Karpathy's build-GPT video and train a tiny model yourself. Raschka's book is the written alternative.", { resources: [R.buildGpt, R.nnRepo, R.llmfsRepo], query: 'build GPT from scratch pytorch' }),

  // 9 How LLMs work
  t('ai-bpe', 'Tokenization', 'Byte pair encoding, vocabulary size, why tokens drive cost and explain odd failures with numbers and spelling.', { resources: [R.tokenizerVideo, R.tokenizerText], query: 'BPE tokenizer explained' }),
  t('ai-pretrain', 'Pretraining and scaling', 'Next-token prediction, training data, compute, scaling laws at idea level.', { resources: [R.hfCourse, R.ytDeepDiveLlms], query: 'LLM pretraining scaling laws explained' }),
  t('ai-posttrain', 'Instruction tuning, RLHF and DPO', 'Supervised fine-tuning, reward models, preference optimisation, why chat models follow instructions.', { resources: [R.rlhfChip, R.rlhfHf, R.rlhfBook, R.ytDeepDiveLlms], query: 'RLHF DPO explained' }),
  t('ai-decoding', 'Decoding and sampling', 'Greedy, temperature, top-k, top-p, why the same prompt gives different answers.', { query: 'temperature top p top k sampling explained', questions: ['What happens at temperature 0 and at temperature 2?'] }),
  t('ai-kv', 'Context windows and the KV cache', 'Prefill vs decode, why long context costs memory, what the KV cache stores.', { query: 'KV cache explained LLM inference', questions: ['Why is generating the first token slower than the rest?'] }),
  t('ai-quant', 'Model sizes and quantization', 'Parameters, fp16, int8 and int4; working out what fits on a laptop or one GPU.', { query: 'LLM quantization explained int4 gguf' }),
  t('ai-reasoning', 'Reasoning and multimodal models', 'Thinking tokens and test-time compute; images and audio as inputs.', { query: 'reasoning models test time compute explained' }),

  // 10 Building with APIs
  t('ai-api', 'Your first LLM API call', 'API keys, messages and roles, system prompts, tokens and pricing, streaming responses.', { resources: [R.udemyLlmEng], query: 'LLM API tutorial python streaming' }),
  t('ai-prompting', 'Prompt engineering', 'Clear instructions, examples, structured prompts, step-by-step reasoning, keeping prompts in version control.', { resources: [R.claudePrompting, R.ytPrompting], query: 'prompt engineering guide' }),
  t('ai-structured', 'Structured outputs', 'JSON schemas, validating with Pydantic, retrying when the output is invalid.', { resources: [R.pydantic], query: 'LLM structured output JSON pydantic' }),
  t('ai-tools', 'Tool calling', 'Defining tools, the request → tool → result loop, handling tool errors.', { query: 'LLM tool calling function calling tutorial' }),
  t('ai-cost', 'Cost and latency', 'Counting tokens, prompt caching, picking smaller models, batching requests.', { query: 'reduce LLM API cost latency', questions: ['Your LLM feature costs too much. List five things you would try, in order.'] }),
  t('ai-injection', 'Prompt injection and safe outputs', 'Untrusted input, indirect injection through documents, output filtering, PII.', { resources: [R.ytInjection], query: 'prompt injection explained defenses' }),

  // 11 RAG
  t('ai-rag-why', 'What RAG is, and when to use it', 'Retrieval-augmented generation vs fine-tuning vs long context.', { resources: [R.ytRagScratch], query: 'RAG explained vs fine tuning', questions: ['When would you choose RAG over fine-tuning?'] }),
  t('ai-chunk', 'Chunking and embeddings', 'Chunk size and overlap, keeping metadata, choosing an embedding model.', { resources: [R.ytRagScratch], query: 'RAG chunking strategies embeddings' }),
  t('ai-vectordb', 'Vector databases', 'Approximate nearest-neighbour search, HNSW, pgvector, metadata filters.', { query: 'vector database HNSW pgvector explained' }),
  t('ai-hybrid', 'Hybrid search and reranking', 'BM25 plus dense search, reciprocal rank fusion, cross-encoder rerankers.', { resources: [R.contextualRetrieval, R.ytRagScratch], query: 'hybrid search BM25 reranking RAG' }),
  t('ai-rag-eval', 'Evaluating RAG', 'recall@k, MRR, faithfulness, answer relevance, a small golden set you trust.', { query: 'RAG evaluation metrics faithfulness recall', questions: ['Your RAG app gives wrong answers. How do you tell a retrieval problem from a generation problem?'] }),
  t('ai-rag-better', 'Better RAG', 'Query rewriting, contextual retrieval, citations, permission-aware retrieval.', { resources: [R.contextualRetrieval, R.ytRagScratch], query: 'advanced RAG techniques' }),

  // 12 Agents
  t('ai-agent-loop', 'The agent loop', 'Workflows vs agents, plan → act → observe, stop conditions and step limits.', { resources: [R.effectiveAgents, R.wengAgents, R.ytAgents, R.yt12Factor], query: 'AI agents explained workflow vs agent' }),
  t('ai-mcp', 'MCP', 'Model Context Protocol servers, tools and resources; write a small server.', { resources: [R.mcpServer], query: 'model context protocol MCP server tutorial' }),
  t('ai-frameworks', 'Agent frameworks', 'LangGraph state graphs, and when plain code is simpler.', { resources: [R.langgraphCourse, R.yt12Factor], query: 'LangGraph tutorial agents' }),
  t('ai-memory', 'Memory and context management', 'Short-term and long-term memory, summarising history, staying inside the context window.', { query: 'AI agent memory context management' }),
  t('ai-multiagent', 'Multi-agent patterns', 'Routing, orchestrator and workers, evaluator and optimiser.', { resources: [R.effectiveAgents], query: 'multi agent patterns orchestrator workers' }),
  t('ai-agent-safety', 'Agent safety', 'Tool permissions, sandboxed code execution, human approval for risky actions, injection through tool output.', { resources: [R.ytInjection], query: 'AI agent safety sandboxing permissions' }),

  // 13 Evals
  t('ai-eval-why', 'Why evals come first', 'Error analysis: read real outputs, group the failures, then decide what to measure.', { resources: [R.hamelEvals, R.evalsFaq, R.ytEvals], query: 'LLM evals error analysis' }),
  t('ai-eval-sets', 'Golden datasets', 'Collecting cases, labelling guidelines, slices, synthetic cases and their limits.', { query: 'LLM evaluation dataset golden set' }),
  t('ai-eval-metrics', 'Eval metrics', 'Exact match, F1, BLEU and ROUGE and their limits, task-specific code checks.', { query: 'LLM evaluation metrics explained' }),
  t('ai-judge', 'LLM as a judge', 'Rubrics, pairwise vs pointwise, position and length bias, agreement with human labels (Cohen\'s kappa).', { resources: [R.eugeneJudges], query: 'LLM as a judge calibration bias', questions: ['How do you know your LLM judge can be trusted?'] }),
  t('ai-eval-agents', 'Evaluating RAG and agents', 'Retrieval metrics, trajectory checks, tool-call accuracy, end-to-end task success.', { query: 'evaluate AI agents trajectory' }),
  t('ai-eval-online', 'Online evals and A/B tests', 'User feedback, guardrail metrics, sample sizes and significance.', { resources: [R.evanAB], query: 'A/B testing LLM online evaluation' }),
  t('ai-eval-ci', 'Evals in CI', 'promptfoo or a pytest harness, regression suites, tracking scores for each prompt or model version.', { resources: [R.promptfoo], query: 'promptfoo LLM eval CI' }),

  // 14 Fine-tuning
  t('ai-ft-when', 'When to fine-tune', 'Fine-tuning vs prompting vs RAG; data and cost needed.', { query: 'when to fine tune LLM vs RAG vs prompting' }),
  t('ai-sft', 'Supervised fine-tuning', 'Chat templates, data format, a training run with Hugging Face.', { resources: [R.hfCourse], query: 'supervised fine tuning hugging face tutorial' }),
  t('ai-lora', 'LoRA and QLoRA', 'Low-rank adapters, choosing rank, memory savings, merging adapters.', { resources: [R.loraTips], query: 'LoRA QLoRA explained' }),
  t('ai-ft-data', 'Training data curation', 'Cleaning, deduplication, synthetic data and quality filters.', { query: 'fine tuning dataset curation synthetic data' }),
  t('ai-distill', 'Distillation and preference tuning', 'Teacher–student training, DPO in practice.', { query: 'LLM distillation DPO tutorial' }),

  // 15 Production
  t('ai-serving', 'Serving open models', 'vLLM, continuous batching, PagedAttention, throughput vs latency.', { resources: [R.vllmBlog], query: 'vLLM serving tutorial' }),
  t('ai-caching', 'Caching, routing and fallbacks', 'Prompt caching, semantic caching, routing to cheaper models, provider fallbacks.', { query: 'LLM gateway caching routing fallback' }),
  t('ai-observe', 'Observability', 'Tracing every call, logging prompts and costs, latency dashboards.', { query: 'LLM observability tracing' }),
  t('ai-guardrails', 'Guardrails and security', 'Input and output filters, PII redaction, jailbreak testing.', { query: 'LLM guardrails security' }),
  t('ai-platform', 'The GenAI platform view', 'How gateway, context, guardrails, caching and evals fit together.', { resources: [R.chipPlatform], query: 'generative AI platform architecture' }),

  // 16 Backend
  t('ai-fastapi', 'FastAPI', 'Routes, Pydantic models, dependency injection, streaming responses.', { resources: [R.fastapiDocs, R.udemyFastapi], query: 'FastAPI tutorial' }),
  t('ai-postgres', 'Postgres', 'Schema design, indexes, migrations, pgvector for embeddings.', { resources: [R.hussein], query: 'postgres tutorial indexes migrations' }),
  t('ai-redis-queues', 'Redis and background jobs', 'Caching, rate limiting, task queues for long LLM jobs.', { query: 'redis caching background jobs python' }),
  t('ai-auth', 'Authentication', 'API keys, sessions vs JWT, OAuth at idea level, per-user permissions.', { query: 'JWT vs session authentication explained' }),
  t('ai-docker', 'Docker and deployment', 'Dockerfiles, docker compose, environment variables, deploying a container.', { resources: [R.dockerStart, R.awesomeCompose, R.k8sExamples], query: 'docker tutorial for beginners' }),
  t('ai-ci', 'Testing and CI', 'pytest in GitHub Actions, linting, preview deploys.', { resources: [R.udemyFastapiTested, R.devopsAws], query: 'github actions python CI tutorial' }),

  // 17 Portfolio and interviews
  t('ai-portfolio', 'Polish three projects', 'A README with a demo, eval numbers and an architecture diagram. Be ready to defend every line.', { resources: [R.projectBased, R.buildYourOwnX], query: 'AI engineer portfolio projects' }),
  t('ai-resume', 'Resume and GitHub', 'One page, numbers in every bullet, links to live demos and repos.', { resources: [R.techInterviewHandbook], query: 'software engineer resume tips freshers' }),
  t('ai-roles', 'Know the roles', 'AI SDE, AI eval engineer and forward-deployed engineer: what each interview loop tests.', { resources: [R.aiEngInterviews, R.evalInterviews, R.fdeGuide], query: 'AI engineer interview process' }),
  t('ai-qbank', 'AI interview question bank', 'Work through common questions on LLMs, RAG, agents and evals; answer them out loud.', { resources: [R.amitQs], query: 'AI engineer interview questions' }),
  t('ai-sd-link', 'System design and AWS', 'Do the System design and AWS roadmaps in this app alongside this one. AI rounds ask you to design ChatGPT, RAG over company docs, or an LLM gateway.', { query: 'GenAI system design interview' }),
  t('ai-mock', 'Mock interviews', 'A timed DSA round, a design round, a project deep dive and a behavioural round with STAR stories.', { resources: [R.techInterviewHandbook], query: 'mock interview software engineer STAR method' }),
]

export const AI_STAGES: Stage[] = [
  { id: 'ai-start', title: 'Getting started', why: 'No experience needed. Set up the tools every later stage uses.', topicIds: ['ai-how-code-runs', 'ai-setup', 'ai-shell', 'ai-git'], build: 'A GitHub repo with your first script and a README', resources: [R.missingSemester, R.learnGit, R.ossu, R.teachYourselfCs, R.devRoadmaps, R.freeBooks] },
  { id: 'ai-py-basics', title: 'Python basics', why: 'Python is the language of AI work. Learn it properly before touching models.', topicIds: ['ai-py-vars', 'ai-py-flow', 'ai-py-funcs', 'ai-py-collections', 'ai-py-comp', 'ai-py-files', 'ai-py-errors', 'ai-py-modules'], build: 'A command-line expense tracker that saves to JSON', resources: [R.py4e, R.cs50p, R.udemy100Days, R.automate, R.freeCodeCamp, R.thirtySeconds] },
  { id: 'ai-py-pro', title: 'Python for real projects', why: 'The Python you need to read and write production AI code.', topicIds: ['ai-py-oop', 'ai-py-dunder', 'ai-py-iter', 'ai-py-types', 'ai-py-async', 'ai-py-tests', 'ai-py-tooling'], build: 'A typed async script that calls several APIs in parallel, with pytest tests' },
  { id: 'ai-dsa', title: 'Problem solving and DSA', why: 'Almost every placement test has a coding round. Practise a little every day, alongside the other stages.', topicIds: ['ai-dsa-bigo', 'ai-dsa-arrays', 'ai-dsa-pointers', 'ai-dsa-stack', 'ai-dsa-search', 'ai-dsa-trees', 'ai-dsa-dp'], build: 'The NeetCode roadmap problems, revisited on a schedule', resources: [R.neetcode, R.codingInterviewUni, R.leetcodePatterns, R.techInterviewHandbook, R.theAlgorithms] },
  { id: 'ai-data', title: 'Data and the web', why: 'AI apps talk to APIs and read data. These skills come up in every project.', topicIds: ['ai-http', 'ai-requests', 'ai-sql', 'ai-numpy', 'ai-pandas', 'ai-viz'], build: 'Pull data from a public API into SQLite, analyse it with pandas and chart it' , resources: [R.publicApis] },
  { id: 'ai-math', title: 'Math you actually need', why: 'Only the parts that explain how models learn and how to judge results.', topicIds: ['ai-linalg', 'ai-calc', 'ai-prob', 'ai-stats', 'ai-entropy'], build: 'A notebook with cosine similarity, softmax and cross-entropy written in NumPy', resources: [R.mmlBook, R.statquest] },
  { id: 'ai-ml', title: 'Machine learning essentials', why: 'Enough ML to understand training, overfitting and metrics, without a full ML degree.', topicIds: ['ai-ml-what', 'ai-ml-regression', 'ai-ml-fit', 'ai-ml-metrics', 'ai-nn', 'ai-pytorch', 'ai-embeddings'], build: 'A small PyTorch classifier with precision and recall on a held-out set', resources: [R.ngML, R.zeroToHero, R.fastai] },
  { id: 'ai-transformers', title: 'Transformers', why: 'The architecture behind every modern LLM.', topicIds: ['ai-tokens-pos', 'ai-attention', 'ai-block', 'ai-archs', 'ai-gpt'], build: 'A character-level GPT trained from scratch, with samples in the README', resources: [R.buildGpt, R.llmfsRepo, R.ytTransformers, R.b1bAttention] },
  { id: 'ai-llm', title: 'How LLMs work', why: 'From tokens to chat models: what happens in training and at inference.', topicIds: ['ai-bpe', 'ai-pretrain', 'ai-posttrain', 'ai-decoding', 'ai-kv', 'ai-quant', 'ai-reasoning'], build: 'Run an open model locally and compare sampling settings and quantization levels', resources: [R.hfCourse, R.ytDeepDiveLlms] },
  { id: 'ai-apps', title: 'Building with LLM APIs', why: 'Most AI engineering work is building on models you call through an API.', topicIds: ['ai-api', 'ai-prompting', 'ai-structured', 'ai-tools', 'ai-cost', 'ai-injection'], build: 'A tool that pulls structured data out of documents, with validated JSON', resources: [R.udemyLlmEng, R.ytPrompting] },
  { id: 'ai-rag', title: 'RAG', why: 'Answering questions over your own documents is the most common AI feature.', topicIds: ['ai-rag-why', 'ai-chunk', 'ai-vectordb', 'ai-hybrid', 'ai-rag-eval', 'ai-rag-better'], build: 'A RAG app over your course notes, with citations and a 50-question eval set' , resources: [R.ytRagScratch] },
  { id: 'ai-agents', title: 'Agents', why: 'Models that use tools and take multi-step actions.', topicIds: ['ai-agent-loop', 'ai-mcp', 'ai-frameworks', 'ai-memory', 'ai-multiagent', 'ai-agent-safety'], build: 'An agent with 3–5 tools over MCP, with step limits and logged traces' , resources: [R.ytAgents, R.yt12Factor] },
  { id: 'ai-evals', title: 'Evaluation', why: 'How you know a change made things better. A whole job title now.', topicIds: ['ai-eval-why', 'ai-eval-sets', 'ai-eval-metrics', 'ai-judge', 'ai-eval-agents', 'ai-eval-online', 'ai-eval-ci'], build: 'An eval harness: golden set, calibrated judge, results by slice, a CI check' , resources: [R.ytEvals] },
  { id: 'ai-finetune', title: 'Fine-tuning', why: 'Changing the model itself, and knowing when not to.', topicIds: ['ai-ft-when', 'ai-sft', 'ai-lora', 'ai-ft-data', 'ai-distill'], build: 'LoRA on a small open model, compared with a prompt-only baseline on the same evals' },
  { id: 'ai-prod', title: 'LLMs in production', why: 'Serving, cost, monitoring and safety once real users arrive.', topicIds: ['ai-serving', 'ai-caching', 'ai-observe', 'ai-guardrails', 'ai-platform'], build: 'Deploy one project with tracing, cost per request and a latency dashboard' },
  { id: 'ai-backend', title: 'Backend for AI apps', why: 'AI features live inside services: APIs, databases, queues and auth.', topicIds: ['ai-fastapi', 'ai-postgres', 'ai-redis-queues', 'ai-auth', 'ai-docker', 'ai-ci'], build: 'A tested FastAPI service with Postgres, Redis, a worker queue and Docker' , resources: [R.devRoadmaps, R.buildYourOwnX, R.awesomeSelfhosted] },
  { id: 'ai-career', title: 'Portfolio and interviews', why: 'Turn the work into proof and practise the loops.', topicIds: ['ai-portfolio', 'ai-resume', 'ai-roles', 'ai-qbank', 'ai-sd-link', 'ai-mock'], build: 'Three polished projects and two full mock interview loops', resources: [R.amitQs, R.projectBased, R.awesomeBeginners, R.firstContributions] },
]
