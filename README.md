# serverless-shop

A small e-commerce back end in Node.js, growing into a serverless platform on AWS.

I'm building this in public, one step a day, to keep my hands-on engineering current.

## Status

**Phase 1 of 8: JavaScript fundamentals.** Runs locally, nothing deployed yet.

Built so far:

- Product catalogue with lookup by id and an in-stock filter
- Unit tests with Vitest

## Roadmap

Planned, not yet built:

1. Basket logic and pricing
2. Conversion to TypeScript (strict mode)
3. REST API on API Gateway, Lambda and DynamoDB, defined with AWS CDK
4. Event-driven order flow with SQS/EventBridge, retries and dead-letter queues
5. Authentication with Cognito, validation and structured logging
6. CI/CD with GitHub Actions
7. Observability: CloudWatch dashboards, alarms and X-Ray tracing
8. A minimal Next.js front end

## Run it locally

Requires Node.js 26 or later.

```bash
git clone https://github.com/asif-ali/serverless-shop.git
cd serverless-shop
npm install
npm test
```

## Tech

Node.js (ES modules), Vitest.