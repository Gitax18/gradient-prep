import { R } from '../resources'
import { topic as t, type Stage, type Topic } from '../types'

/**
 * System design, step by step: fundamentals → building blocks → scaling → reliability →
 * low-level design → classic problems → AI systems → deeper theory → practice.
 * Questions tagged with a company come from public interview-experience posts (LeetCode Discuss,
 * AmbitionBox, the Hello Interview request board) read in Dec 2026.
 */

export const SD_TOPICS: Topic[] = [
  // 1 Foundations
  t('sd-net', 'How the internet works', 'IP addresses, TCP vs UDP, DNS lookup, HTTP and HTTPS with TLS, what happens when you open a URL.', { resources: [R.karanSd, R.sdPrimer], query: 'what happens when you type a URL system design', questions: ['What happens, step by step, when you type google.com and press Enter?', 'TCP vs UDP: which would you use for video calls, and why?'] }),
  t('sd-latency', 'Latency, throughput and numbers to know', 'Request lifecycle, memory vs disk vs network latency, p50 and p99, throughput vs latency.', { resources: [R.sdPrimer], query: 'latency numbers every programmer should know', questions: ['Why do we look at p99 latency and not the average?'] }),
  t('sd-estimates', 'Back-of-envelope estimates', 'Users → requests per second → storage per day → bandwidth. Powers of two and quick rounding.', { resources: [R.hiLearn], query: 'back of the envelope estimation system design', questions: ['Estimate the storage a URL shortener needs for 5 years at 100M new links a month.'] }),
  t('sd-framework', 'How to answer a design question', 'Requirements → core entities → API → high-level design → deep dives → trade-offs, within 45 minutes.', { resources: [R.hiDelivery, R.interviewingIo], query: 'system design interview framework' }),

  // 2 Building blocks
  t('sd-lb', 'Load balancers and proxies', 'Layer 4 vs layer 7, round robin vs least connections, health checks, reverse proxies, API gateways.', { resources: [R.sdPrimer], query: 'load balancer explained L4 vs L7', questions: ['How does a load balancer know a server is down?', 'Sticky sessions: when are they needed and what do they cost?'] }),
  t('sd-cache', 'Caching and CDNs', 'Cache-aside, write-through, write-back; LRU eviction, TTLs, cache stampedes, invalidation, CDNs.', { resources: [R.hiCaching], query: 'caching strategies system design', questions: ['How do you stop a cache stampede when a hot key expires?', 'Cache-aside vs write-through: which for a product catalogue?'] }),
  t('sd-db-choice', 'SQL vs NoSQL', 'Relational, key-value, document, wide-column and graph stores, and how to pick for a workload.', { resources: [R.sdPrimer], query: 'SQL vs NoSQL when to use', questions: ['Basic scalability questions plus SQL vs NoSQL (HashedIn by Deloitte SDE-1 report)', 'Which database would you pick for a chat app, and why?'] }),
  t('sd-indexes', 'Indexes and transactions', 'B-trees vs LSM trees, composite indexes, ACID, isolation levels and the anomalies they prevent.', { resources: [R.hussein], query: 'database indexing b tree LSM ACID isolation levels', questions: ['Why can an index make writes slower?', 'What anomaly does repeatable read prevent that read committed does not?'] }),
  t('sd-queues', 'Message queues and streams', 'Queues vs logs (SQS/RabbitMQ vs Kafka), consumer groups, at-least-once delivery, idempotent consumers, dead-letter queues.', { resources: [R.sdPrimer], query: 'kafka vs rabbitmq message queue explained', questions: ['How do you make a consumer safe to run twice on the same message?'] }),
  t('sd-blob-search', 'Object storage and search', 'S3-style storage, presigned uploads, inverted indexes and Elasticsearch basics.', { resources: [R.discordSearch], query: 'object storage presigned url elasticsearch inverted index' }),

  // 3 Scaling data
  t('sd-scale', 'Scaling services', 'Vertical vs horizontal scaling, stateless services, autoscaling, read-heavy vs write-heavy systems.', { resources: [R.sdPrimer], query: 'horizontal vs vertical scaling stateless' }),
  t('sd-replication', 'Replication', 'Leader–follower, multi-leader, leaderless; replication lag and read-your-writes.', { resources: [R.kleppVideos], query: 'database replication leader follower explained', questions: ['A user updates their profile and the page still shows the old value. Why, and how do you fix it?'] }),
  t('sd-sharding', 'Sharding and consistent hashing', 'Hash vs range sharding, hot keys, rebalancing, consistent hashing with virtual nodes.', { resources: [R.hiSharding, R.dynamoBlog], query: 'consistent hashing sharding explained', questions: ['How would you shard a table of orders? What breaks when one seller is huge?'] }),
  t('sd-consistency', 'Consistency and CAP', 'CAP and PACELC, strong vs eventual consistency, quorum reads and writes.', { resources: [R.sdPrimer], query: 'CAP theorem PACELC quorum explained', questions: ['Explain CAP with a real example. Which would you give up for a shopping cart?'] }),
  t('sd-consensus', 'Consensus and coordination', 'Leader election, Raft at concept level, ZooKeeper and etcd, distributed locks and why they are tricky.', { resources: [R.raft], query: 'raft consensus explained leader election' }),

  // 4 Reliability and communication
  t('sd-resilience', 'Rate limiting and resilience', 'Token bucket, leaky bucket, sliding window; retries with backoff, circuit breakers, load shedding, back-pressure.', { resources: [R.stripeRate, R.githubRate], query: 'rate limiter token bucket circuit breaker', questions: ['Token bucket vs sliding window: what does each allow?', 'Design a rate limiter shared across 20 API servers.'] }),
  t('sd-comm', 'APIs and real-time communication', 'REST vs gRPC vs GraphQL; WebSockets vs server-sent events vs long polling; pub/sub.', { resources: [R.sd101], query: 'websockets vs SSE vs long polling', questions: ['How would you push live cricket scores to 10 million phones?'] }),
  t('sd-micro', 'Monoliths and microservices', 'Service boundaries, sync vs async calls, sagas, the outbox pattern, when a monolith is the right call.', { resources: [R.sd101], query: 'microservices vs monolith saga outbox pattern' }),
  t('sd-observe', 'Observability', 'Logs, metrics and traces; SLIs, SLOs and error budgets; alerting on symptoms.', { query: 'observability logs metrics traces SLO' }),
  t('sd-security', 'Security basics', 'Authentication vs authorisation, OAuth and JWT, encryption in transit and at rest, secrets, abuse prevention.', { query: 'system design security authentication authorization OAuth JWT' }),

  // 5 Low-level design
  t('sd-solid', 'OOP and SOLID', 'Encapsulation, abstraction, the five SOLID principles with small examples; MVC.', { resources: [R.awesomeLld], query: 'SOLID principles explained with examples', questions: ['Questions on MVC architecture and SOLID principles in a design round (LeetCode Discuss report, Apr 2026)'] }),
  t('sd-patterns', 'Design patterns', 'Strategy, factory, observer, singleton, state, decorator, and when each is overkill.', { resources: [R.awesomeLld], query: 'design patterns strategy factory observer' }),
  t('sd-lld-method', 'How to run an LLD round', 'Clarify requirements, list entities, draw the class diagram, define methods, handle concurrency, write the core code.', { resources: [R.hiParking, R.algoParking], query: 'low level design interview approach' }),
  t('sd-lld-problems', 'Common LLD problems', 'Parking lot, elevator, library management, tic-tac-toe, Splitwise, LRU cache, BookMyShow, vending machine.', { resources: [R.hiParking, R.awesomeLld], query: 'low level design interview problems', questions: ['Library management system LLD, then which database you would use and why (HashedIn by Deloitte SDE-1 report)', 'Tic-tac-toe LLD with the database schema (Kotak SDE-2 report)', 'LLD for a quick-commerce app like Zepto (AmbitionBox)', 'Design an LRU cache with O(1) get and put.'] }),

  // 6 Classic problems
  t('sd-p-url', 'URL shortener', 'The usual first problem: ID generation, redirects, caching hot links, analytics.', { resources: [R.hiBitly], query: 'design url shortener system design', questions: ['Design a URL shortener. How do you make sure two users never get the same code?'] }),
  t('sd-p-ratelimiter', 'Rate limiter', 'Algorithms, where the limiter runs, shared counters in Redis, what to return when limited.', { resources: [R.stripeRate, R.githubRate], query: 'design rate limiter system design' }),
  t('sd-p-chat', 'Chat app', 'One-to-one and group chat, WebSockets, delivery receipts, message storage, offline users.', { resources: [R.discordMsgs, R.hiBreakdowns], query: 'design whatsapp system design', questions: ['Explain how you would design a messaging system like WhatsApp or Telegram (AmbitionBox)'] }),
  t('sd-p-feed', 'News feed', 'Fan-out on write vs read, ranking, celebrities, pagination.', { resources: [R.hiBreakdowns], query: 'design news feed system design', questions: ['Design the feed section of Instagram or Facebook (Walmart SDE-3 report)'] }),
  t('sd-p-booking', 'Ticket booking and flash sales', 'Seat holds, double-booking prevention, queues for traffic spikes, inventory consistency.', { resources: [R.hiBreakdowns], query: 'design ticketmaster bookmyshow system design', questions: ['Design a flash sale system (AmbitionBox)', 'Distribute 6M burgers in 10 minutes, at most one per person (Hello Interview request board)'] }),
  t('sd-p-delivery', 'Food delivery and ride hailing', 'Location updates, matching drivers, order state machines, ETAs.', { resources: [R.hiBreakdowns], query: 'design uber zomato system design', questions: ['Design Zomato end to end, then the LLD of its order management service (CoinDCX SSE-1 report)'] }),
  t('sd-p-video', 'Video streaming', 'Upload pipeline, transcoding, adaptive bitrate, CDNs, view counts.', { query: 'design youtube system design' }),
  t('sd-p-files', 'File storage and sync', 'Chunked uploads, deduplication, sync conflicts, sharing permissions.', { resources: [R.hiBreakdowns], query: 'design dropbox google drive system design' }),
  t('sd-p-search', 'Typeahead and search', 'Tries vs search indexes, ranking suggestions, caching popular prefixes.', { resources: [R.discordSearch], query: 'design typeahead autocomplete system design' }),
  t('sd-p-payments', 'Payments and checkout', 'Idempotency keys, ledgers, payment-gateway callbacks, reconciliation, security.', { resources: [R.hiBreakdowns], query: 'design payment system checkout system design', questions: ['Design a distributed checkout service for an e-commerce platform, with security and authentication (Docusign / Rubrik / Harness report)'] }),
  t('sd-p-infra', 'Infrastructure problems', 'Distributed cache, key-value store, job scheduler, notification system, web crawler, pub/sub.', { resources: [R.dynamoPdf, R.hiVote], query: 'design distributed key value store job scheduler', questions: ['Design a pub/sub system that guarantees FIFO delivery (Hello Interview request board)', 'Design a subscription system (Hello Interview request board: "asked at Google")', 'Design a notification system that sends email, SMS and push.'] }),

  // 7 AI systems
  t('sd-genai-platform', 'Parts of a GenAI system', 'Model gateway, context and retrieval, guardrails, caching, evals and monitoring, and how they connect.', { resources: [R.chipPlatform], query: 'generative AI platform architecture' }),
  t('sd-genai-serving', 'Designing LLM serving', 'GPU capacity, batching, streaming tokens, KV cache memory, queues and autoscaling, cost per request.', { resources: [R.vllmBlog], query: 'LLM inference serving system design', questions: ['Design ChatGPT: how do you serve millions of users with limited GPUs?'] }),
  t('sd-genai-rag', 'Designing RAG for a company', 'Ingestion pipeline, permission-aware retrieval, freshness, citations, evaluation.', { resources: [R.contextualRetrieval], query: 'enterprise RAG system design permissions' }),
  t('sd-genai', 'GenAI practice problems', 'Design ChatGPT, document Q&A with permissions, a support agent, a coding assistant, an LLM gateway, an eval platform, a batch LLM pipeline.', { resources: [R.aiEngInterviews], query: 'GenAI system design interview questions' }),
  t('sd-checklist', 'GenAI design checklist', 'Model choice, context and retrieval, tools, evals, guardrails, latency budget, cost per request, observability, fallbacks.', { query: 'LLM system design latency cost guardrails' }),

  // 8 Deeper
  t('sd-dist-course', 'A distributed systems course', "Martin Kleppmann's eight lectures with free notes: clocks, replication, quorums, consensus, consistency.", { resources: [R.kleppVideos, R.kleppNotes], query: 'Kleppmann distributed systems lecture' }),
  t('sd-mit', 'MIT 6.5840 and its papers', 'Lectures on GFS, Raft, ZooKeeper, Spanner and more; the labs are optional but excellent in Go.', { resources: [R.mit6824], query: 'MIT 6.824 distributed systems lectures' }),
  t('sd-papers', 'Read classic papers', 'Start with Dynamo: consistent hashing, vector clocks, quorums and hinted handoff in one paper.', { resources: [R.dynamoPdf, R.dynamoBlog], query: 'Amazon Dynamo paper explained' }),
  t('sd-realworld', 'How real companies built it', 'Engineering blogs and case studies: how Discord stores messages, how GitHub rate-limits.', { resources: [R.engBlogs, R.awesomeScale, R.discordMsgs], query: 'engineering blog system design case study' }),

  // 9 Practice
  t('sd-practice', 'A weekly practice loop', 'Two problems a week: 45 minutes timed on paper or Excalidraw, then compare with a written breakdown and note the gaps.', { resources: [R.hiBreakdowns, R.interviewingIo], query: 'system design mock interview' }),
  t('sd-experiences', 'Read interview experiences', 'Read recent posts for your target companies and add their questions to your list.', { resources: [R.lcExperiences, R.hiVote], query: 'system design interview experience SDE 1' }),
  t('sd-communicate', 'Drawing and communicating', 'Narrate trade-offs, check in with the interviewer, keep the diagram readable, manage the clock.', { resources: [R.hiDelivery], query: 'system design interview communication tips' }),
]

export const SD_STAGES: Stage[] = [
  { id: 'sdr-basics', title: 'Foundations', why: 'How requests travel, how fast things are, and a structure for every answer.', topicIds: ['sd-net', 'sd-latency', 'sd-estimates', 'sd-framework'], build: 'Write a one-page "what happens when I open a URL" explainer with a diagram', resources: [R.hiLearn, R.karanSd, R.karanBook, R.gauravSen] },
  { id: 'sdr-blocks', title: 'Building blocks', why: 'The parts every design is assembled from.', topicIds: ['sd-lb', 'sd-cache', 'sd-db-choice', 'sd-indexes', 'sd-queues', 'sd-blob-search'], build: 'Put Nginx in front of two copies of a small API, add Redis caching and measure the speed-up', resources: [R.sdPrimer, R.sd101, R.bbgYoutube] },
  { id: 'sdr-scale', title: 'Scaling data', why: 'What changes when one database is no longer enough.', topicIds: ['sd-scale', 'sd-replication', 'sd-sharding', 'sd-consistency', 'sd-consensus'], build: 'A toy consistent-hashing ring in Python that shows how few keys move when a node is added', resources: [R.arpit, R.hussein] },
  { id: 'sdr-reliable', title: 'Reliability and communication', why: 'Keeping systems up under load and failure, and choosing how services talk.', topicIds: ['sd-resilience', 'sd-comm', 'sd-micro', 'sd-observe', 'sd-security'], build: 'A Redis-backed rate limiter with tests, plus a WebSocket demo', resources: [R.stripeRate] },
  { id: 'sdr-lld', title: 'Low-level design', why: 'Many Indian product companies run a separate LLD round: classes, patterns and clean code.', topicIds: ['sd-solid', 'sd-patterns', 'sd-lld-method', 'sd-lld-problems'], build: 'Code three LLD problems end to end in Python with tests', resources: [R.awesomeLld, R.hiParking] },
  { id: 'sdr-classic', title: 'Classic design problems', why: 'The questions that keep showing up in interview reports, roughly easy to hard.', topicIds: ['sd-p-url', 'sd-p-ratelimiter', 'sd-p-chat', 'sd-p-feed', 'sd-p-booking', 'sd-p-delivery', 'sd-p-video', 'sd-p-files', 'sd-p-search', 'sd-p-payments', 'sd-p-infra'], build: 'Written designs (diagram + one page) for at least eight of these', resources: [R.hiBreakdowns, R.udemySd, R.awesomeSd] },
  { id: 'sdr-genai', title: 'System design for AI apps', why: 'AI engineer rounds ask you to design around a model you do not control, with latency and cost limits.', topicIds: ['sd-genai-platform', 'sd-genai-serving', 'sd-genai-rag', 'sd-genai', 'sd-checklist'], build: 'Written designs for ChatGPT, company document Q&A and an LLM gateway', resources: [R.chipPlatform, R.aiEngInterviews] },
  { id: 'sdr-deep', title: 'Go deeper', why: 'The theory behind the patterns, for strong answers to follow-up questions.', topicIds: ['sd-dist-course', 'sd-mit', 'sd-papers', 'sd-realworld'], build: 'Summarise the Dynamo paper in one page, mapping each idea to a building block', resources: [R.kleppNotes, R.mit6824] },
  { id: 'sdr-practice', title: 'Interview practice', why: 'Knowing the material is half of it; the rest is practice under time.', topicIds: ['sd-practice', 'sd-experiences', 'sd-communicate'], build: 'Ten timed mock designs, with a log of what you missed each time', resources: [R.lcExperiences, R.interviewingIo] },
]
