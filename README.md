# QwenAI Agent

A powerful AI assistant powered by QwenAI API with Supabase integration.

## Setup Custom Domain

To use a custom domain (like .com, .cn, .org), follow these steps:

1. Purchase a domain name from a domain registrar
2. Configure DNS settings to point to your server IP
3. Build the production version:
   ```bash
   pnpm build
   ```
4. Deploy the `dist` folder to your web server
5. Configure your web server (Nginx/Apache) to serve the application

## Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
# Access at http://localhost:4000 or your custom domain after configuration

# Build for production
pnpm build
```