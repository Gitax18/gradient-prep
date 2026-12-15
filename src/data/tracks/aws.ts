import { R } from '../resources'
import { topic as t, type Stage, type Topic } from '../types'

/**
 * AWS, step by step: cloud basics → compute → storage → networking → databases →
 * serverless integration → DevOps → AI services → certifications → projects.
 */

export const AWS_TOPICS: Topic[] = [
  // 1 Cloud basics
  t('aws-cloud-what', 'What the cloud is', 'IaaS, PaaS and SaaS; pay-as-you-go; regions, Availability Zones and edge locations.', { resources: [R.cpe, R.fccCcp], query: 'AWS cloud computing basics regions availability zones', questions: ['Why would you deploy across two Availability Zones instead of one?'] }),
  t('aws-account', 'Open an account safely', 'Free tier limits, MFA on the root user, a billing budget with email alerts before you launch anything.', { resources: [R.awsFree], query: 'AWS account setup MFA billing budget alert' }),
  t('aws-basics', 'IAM', 'Users, groups, roles and policies; least privilege; why apps use roles, not access keys.', { resources: [R.iamBest], query: 'AWS IAM users roles policies explained', questions: ['IAM user vs IAM role: when do you use each?', 'How does an EC2 instance get permission to read an S3 bucket without storing keys?'] }),
  t('aws-cli', 'AWS CLI and SDK', 'Configure profiles, run CLI commands, call AWS from Python with boto3.', { query: 'AWS CLI boto3 tutorial' }),
  t('aws-wellarch', 'Shared responsibility and Well-Architected', 'What AWS secures vs what you secure; the six pillars: operational excellence, security, reliability, performance, cost, sustainability.', { resources: [R.wellArch], query: 'AWS well architected framework six pillars', questions: ['Name the six Well-Architected pillars and one practice from each.'] }),

  // 2 Compute
  t('aws-ec2', 'EC2', 'Instance types, AMIs, key pairs, security groups, user data; on-demand vs spot vs savings plans.', { query: 'AWS EC2 tutorial instance types pricing', questions: ['Spot vs on-demand vs reserved: which for a batch job, which for a database?'] }),
  t('aws-scaling', 'Load balancing and Auto Scaling', 'ALB vs NLB, target groups, health checks, Auto Scaling groups and scaling policies.', { query: 'AWS ALB vs NLB auto scaling group', questions: ['ALB vs NLB: when would you choose each?'] }),
  t('aws-compute', 'Lambda', 'Event sources, timeout and memory limits, cold starts, concurrency, when Lambda is the wrong choice.', { resources: [R.lambdaDocs], query: 'AWS Lambda tutorial cold start', questions: ['What is a cold start, and how do you reduce it?', 'When would you pick ECS on Fargate over Lambda?'] }),
  t('aws-containers', 'Containers on AWS', 'ECR for images, ECS on Fargate, App Runner; EKS at awareness level.', { query: 'AWS ECS fargate tutorial' }),

  // 3 Storage
  t('aws-storage', 'S3', 'Buckets and keys, storage classes, versioning, lifecycle rules, presigned URLs, static websites, block public access.', { query: 'AWS S3 tutorial presigned url lifecycle', questions: ['How do you let users upload large files straight to S3 without going through your server?', 'Which storage class for logs you read once a year?'] }),
  t('aws-ebs-efs', 'EBS and EFS', 'Block vs file vs object storage; EBS volume types and snapshots; EFS for shared files.', { query: 'EBS vs EFS vs S3 explained' }),
  t('aws-cdn', 'CloudFront', 'Caching at the edge, origins, cache keys and TTLs, signed URLs.', { query: 'AWS CloudFront tutorial' }),

  // 4 Networking
  t('aws-net', 'VPC', 'CIDR ranges, public and private subnets, route tables, internet gateway, NAT gateway.', { resources: [R.vpcHow], query: 'AWS VPC subnets NAT gateway explained', questions: ['What makes a subnet "public"?', 'Your app in a private subnet needs to call an external API. What do you add?'] }),
  t('aws-net-security', 'Security groups, NACLs and endpoints', 'Stateful vs stateless filtering, bastion hosts vs Session Manager, VPC endpoints and PrivateLink.', { query: 'security group vs NACL VPC endpoint', questions: ['Security group vs NACL: two differences.'] }),
  t('aws-dns', 'Route 53', 'Hosted zones, record types, routing policies (latency, weighted, failover), health checks.', { query: 'AWS Route 53 routing policies' }),

  // 5 Databases
  t('aws-rds', 'RDS and Aurora', 'Managed Postgres and MySQL, Multi-AZ vs read replicas, backups, Aurora; pgvector on Aurora PostgreSQL.', { query: 'AWS RDS multi AZ vs read replica', questions: ['Multi-AZ vs read replicas: which is for availability and which for scale?'] }),
  t('aws-db', 'DynamoDB', 'Partition and sort keys, GSIs, on-demand vs provisioned capacity, single-table design, streams.', { resources: [R.dynamoGuide, R.dynamoSingle, R.dynamoSlides], query: 'DynamoDB partition key GSI explained', questions: ['How do you choose a partition key, and what is a hot partition?', 'DynamoDB vs RDS for an order-tracking app: which and why?'] }),
  t('aws-cache', 'ElastiCache', 'Redis for caching, sessions and leaderboards; cluster mode at idea level.', { query: 'AWS ElastiCache Redis use cases' }),

  // 6 Integration and serverless
  t('aws-integration', 'SQS, SNS and EventBridge', 'Queues vs topics vs event buses, fan-out, dead-letter queues, FIFO queues.', { resources: [R.serverlessLand], query: 'AWS SQS SNS EventBridge explained', questions: ['SQS vs SNS vs EventBridge: give a use case for each.', 'What is a dead-letter queue for?'] }),
  t('aws-apigw', 'API Gateway', 'REST vs HTTP APIs, Lambda integrations, throttling, authorisation with Cognito or JWT.', { resources: [R.serverlessLand], query: 'API Gateway Lambda tutorial' }),
  t('aws-stepfn', 'Step Functions', 'Orchestrating multi-step workflows with retries and error handling.', { query: 'AWS Step Functions tutorial' }),
  t('aws-kinesis', 'Kinesis', 'Real-time data streams; when to use a stream instead of a queue.', { query: 'AWS Kinesis vs SQS' }),

  // 7 DevOps on AWS
  t('aws-iac', 'Infrastructure as code', 'CloudFormation, AWS CDK and Terraform; why every resource should come from code.', { resources: [R.terraformAws, R.cdkWorkshop], query: 'terraform AWS tutorial' }),
  t('aws-ops', 'Monitoring and audit', 'CloudWatch logs, metrics and alarms; X-Ray traces; CloudTrail for who-did-what.', { query: 'AWS CloudWatch CloudTrail tutorial', questions: ['CloudWatch vs CloudTrail: what does each record?'] }),
  t('aws-secrets', 'Secrets and encryption', 'Secrets Manager vs Parameter Store, KMS keys, encryption at rest.', { query: 'AWS Secrets Manager vs Parameter Store KMS' }),
  t('aws-cicd', 'CI/CD to AWS', 'GitHub Actions with OIDC (no long-lived keys), deploying to ECS or Lambda, rollbacks.', { query: 'GitHub Actions OIDC AWS deploy' }),
  t('aws-cost', 'Cost control', 'Cost Explorer, budgets, tagging, rightsizing, teardown scripts for practice projects.', { query: 'AWS cost optimization beginners', questions: ['Your AWS bill doubled this month. How do you find out why?'] }),

  // 8 AI on AWS
  t('aws-bedrock', 'Amazon Bedrock basics', 'Model access, the Converse API, streaming, pricing; calling Bedrock from Python.', { resources: [R.bedrockWorkshop], query: 'Amazon Bedrock tutorial python' }),
  t('aws-bedrock-kb', 'Bedrock Knowledge Bases', 'Managed RAG: data sources, chunking options, vector stores, retrieve-and-generate.', { resources: [R.bedrockKb, R.bedrockRag], query: 'Bedrock knowledge bases RAG tutorial' }),
  t('aws-bedrock-agents', 'Bedrock Guardrails and agents', 'Guardrails for content and PII; agents and AgentCore at awareness level; model evaluation.', { resources: [R.bedrockGuardrails, R.bedrockSamples], query: 'Bedrock guardrails agentcore tutorial' }),
  t('aws-sagemaker', 'SageMaker AI', 'Hosting an open model on an endpoint, JumpStart, when SageMaker beats Bedrock.', { query: 'SageMaker deploy open source LLM endpoint' }),

  // 9 Certifications
  t('aws-cert-ccp', 'Cloud Practitioner (CLF-C02)', 'Optional first exam for beginners: cloud concepts, core services, security, pricing.', { resources: [R.cpe, R.udemyCcp, R.udemyCcpExams, R.fccCcp], query: 'AWS cloud practitioner study plan' }),
  t('aws-cert', 'Solutions Architect – Associate (SAA-C03)', 'The most useful AWS exam for developers. Take practice exams until you score 80%+ consistently.', { resources: [R.udemySaa, R.tdSaa, R.fccSaa, R.saaCert], query: 'AWS Solutions Architect Associate study plan' }),
  t('aws-cert-ai', 'AI Practitioner and GenAI Developer', 'AI Practitioner is an easy add-on; GenAI Developer – Professional comes after real GenAI work on AWS.', { resources: [R.aiPractitioner, R.awsGenaiExam], query: 'AWS AI practitioner exam guide' }),

  // 10 Projects and interviews
  t('aws-p-resume', 'Project: Cloud Resume Challenge', 'Resume site on S3 + CloudFront, a visitor counter with API Gateway, Lambda and DynamoDB, all from Terraform, deployed by CI.', { resources: [R.cloudResume], query: 'cloud resume challenge AWS' }),
  t('aws-p-3tier', 'Project: three-tier web app', 'ALB → ECS on Fargate → RDS in private subnets, with Terraform, alarms and a teardown script.', { query: 'AWS three tier architecture project terraform' }),
  t('aws-p-serverless', 'Project: serverless API with a worker', 'API Gateway → Lambda → DynamoDB, with an SQS queue and a worker Lambda for slow jobs.', { resources: [R.serverlessLand], query: 'serverless API SQS worker lambda project' }),
  t('aws-p-genai', 'Project: GenAI app on AWS', 'A Bedrock Knowledge Base RAG app behind API Gateway, with Guardrails and CloudWatch dashboards.', { resources: [R.bedrockWorkshop], query: 'Bedrock RAG project API gateway' }),
  t('aws-interview', 'AWS interview questions', 'Scenario questions: pick services, explain trade-offs, fix a broken setup. Practise answering out loud.', { resources: [R.devopsAws, R.ogAws, R.awesomeAws], query: 'AWS interview questions scenario based', questions: ['Design a highly available web app on AWS that survives one AZ failing.', 'Your Lambda function times out when calling RDS. What could be wrong?', 'How would you serve a static React site on AWS with HTTPS and a custom domain?', 'How do you give a third-party account read-only access to one S3 bucket?'] }),
]

export const AWS_STAGES: Stage[] = [
  { id: 'awsr-cloud', title: 'Cloud basics', why: 'Vocabulary, a safe account and permissions before any service.', topicIds: ['aws-cloud-what', 'aws-account', 'aws-basics', 'aws-cli', 'aws-wellarch'], build: 'An AWS account with MFA, a budget alert, an admin role and the CLI configured', resources: [R.cpe, R.fccCcp, R.betterDev] },
  { id: 'awsr-compute', title: 'Compute', why: 'Where your code runs: servers, functions and containers.', topicIds: ['aws-ec2', 'aws-scaling', 'aws-compute', 'aws-containers'], build: 'Run the same small API on EC2, on Lambda and on ECS Fargate, and compare cost and effort' },
  { id: 'awsr-storage', title: 'Storage', why: 'Files, disks and content delivery.', topicIds: ['aws-storage', 'aws-ebs-efs', 'aws-cdn'], build: 'A static site on S3 behind CloudFront, with presigned uploads from a script' },
  { id: 'awsr-net', title: 'Networking', why: 'The part most beginners skip and most interviews ask about.', topicIds: ['aws-net', 'aws-net-security', 'aws-dns'], build: 'A VPC by hand: public and private subnets, a NAT gateway, and an instance reachable only through Session Manager', resources: [R.vpcHow] },
  { id: 'awsr-db', title: 'Databases', why: 'Managed relational, NoSQL and cache services.', topicIds: ['aws-rds', 'aws-db', 'aws-cache'], build: 'Model one app in both RDS and DynamoDB and write down which queries got easier or harder', resources: [R.dynamoGuide] },
  { id: 'awsr-serverless', title: 'Serverless and integration', why: 'Connecting services with events, queues and APIs.', topicIds: ['aws-integration', 'aws-apigw', 'aws-stepfn', 'aws-kinesis'], build: 'An order flow: API Gateway → Lambda → SQS → worker → SNS email', resources: [R.serverlessLand] },
  { id: 'awsr-ops', title: 'DevOps on AWS', why: 'Real teams build with code, deploy with CI and watch everything.', topicIds: ['aws-iac', 'aws-ops', 'aws-secrets', 'aws-cicd', 'aws-cost'], build: 'Rebuild an earlier step in Terraform, deployed by GitHub Actions with OIDC', resources: [R.terraformAws, R.fccBootcamp] },
  { id: 'awsr-ai', title: 'AI on AWS', why: 'How companies run GenAI on AWS, and what AI roles on AWS teams expect.', topicIds: ['aws-bedrock', 'aws-bedrock-kb', 'aws-bedrock-agents', 'aws-sagemaker'], build: 'A Bedrock chatbot over your own documents, with Guardrails turned on', resources: [R.bedrockWorkshop, R.bedrockSamples] },
  { id: 'awsr-cert', title: 'Certifications', why: 'A certificate is not a job, but SAA is a strong signal for freshers.', topicIds: ['aws-cert-ccp', 'aws-cert', 'aws-cert-ai'], build: 'Pass Solutions Architect – Associate', resources: [R.udemySaa, R.tdSaa, R.awsWhitepapers] },
  { id: 'awsr-projects', title: 'Projects and interviews', why: 'Proof you can build on AWS, and practice explaining it.', topicIds: ['aws-p-resume', 'aws-p-3tier', 'aws-p-serverless', 'aws-p-genai', 'aws-interview'], build: 'Two of these projects live, each with a diagram and a cost note in the README', resources: [R.awsWorkshops, R.awsEvents, R.devopsAws] },
]
