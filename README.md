# OpsCore — AI Operations Stack

Complete AI operations infrastructure for agencies. One-command deployment of:

- **Paperclip** — AI agent platform (agents work autonomously on tasks)
- **n8n** — Workflow automation (email, CRM, webhooks)
- **Supabase** — Self-hosted database + auth
- **OpenClaw** — WhatsApp & Telegram bot gateway
- **OpsCore Dashboard** — Unified management UI (React)

## Quick Start

### Prerequisites
- Docker + Docker Compose
- A domain (or use sslip.io for testing)
- API keys (see `.env.example`)

### Deploy

```bash
git clone https://github.com/opscorecontrol-hub/opscore-ai-stack
cd opscore-ai-stack
cp .env.example .env
# Edit .env with your values
docker-compose up -d
```

### Access Services

| Service | Port | URL |
|---------|------|-----|
| OpsCore Dashboard | 3000 | http://localhost:3000 |
| Paperclip AI | 3100 | http://localhost:3100 |
| n8n Workflows | 5678 | http://localhost:5678 |
| Supabase API | 8000 | http://localhost:8000 |
| OpenClaw Gateway | 18789 | http://localhost:18789 |
| PostgreSQL | 5433 | localhost:5433 |

## Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                        OpsCore Stack                             │
│                                                                  │
│  ┌──────────┐  ┌──────────┐  ┌────────────────┐                │
│  │Paperclip │  │   n8n    │  │    Supabase    │                │
│  │ :3100    │  │  :5678   │  │    :8000       │                │
│  │ Agents   │  │Workflows │  │  DB + Auth     │                │
│  └────┬─────┘  └────┬─────┘  └───────┬────────┘                │
│       │              │                │                          │
│  ┌────▼──────────────▼────────────────▼────────┐                │
│  │           OpenClaw :18789                    │                │
│  │   Telegram & WhatsApp Bot Gateway            │                │
│  └──────────────────────────────────────────────┘                │
│                                                                  │
│  ┌──────────────────────────────────────────────┐                │
│  │         OpsCore Dashboard :3000              │                │
│  │   Unified React Management UI                │                │
│  └──────────────────────────────────────────────┘                │
└──────────────────────────────────────────────────────────────────┘
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

- `DB_PASSWORD` — PostgreSQL password
- `ANTHROPIC_API_KEY` — Anthropic API key for AI agents
- `N8N_HOST` — n8n hostname
- `N8N_ENCRYPTION_KEY` — 32-char encryption key
- `SUPABASE_URL` — Supabase API URL
- `SUPABASE_JWT_SECRET` — JWT secret (min 32 chars)
- `TELEGRAM_BOT_TOKEN` — Telegram bot token
- `JWT_SECRET` — Dashboard JWT secret

## SaaS Multi-Tenant Mode

For multi-tenant SaaS deployment, each tenant gets:
- Isolated PostgreSQL schema
- Custom subdomain (tenant.opscore.app)
- Branded dashboard
- Configurable agent roster

## License

MIT
