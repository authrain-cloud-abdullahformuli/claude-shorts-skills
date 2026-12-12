# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability or credential leak in this repository, contact Abdullah Formuli directly at `authrainmedia@gmail.com`.

## Asset & Credential Guardrails

- Never commit `.env` files, `ELEVENLABS_API_KEY`, or Hugging Face / API credentials.
- Never commit extracted Minecraft client `.jar` textures (`mc-assets/` and `public/mc-preview/` stay local and gitignored).
- Keep sound effects recorded and properly licensed (CC0 / free license) with attribution documented inside local project manifests.
