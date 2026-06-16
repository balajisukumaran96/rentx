# Environment Variables Setup Guide

## Overview
This project uses environment variables to manage sensitive configuration like API keys, database credentials, and encryption keys. **Never commit `.env` files or actual secrets to version control.**

## UI Setup (rentx/ui)

### 1. Create `.env.local` file
Copy the `.env.example` file to `.env.local`:
```bash
cp .env.example .env.local
```

### 2. Configure Environment Variables
Edit `.env.local` and fill in your actual values:

```env
VITE_API_HOST=http://localhost:8080
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_actual_key
VITE_STRIPE_SECRET_KEY=sk_test_your_actual_key
```

### 3. Obtaining Stripe Keys
- Go to [Stripe Dashboard](https://dashboard.stripe.com)
- Navigate to Developers → API keys
- Copy your test/live keys
- **IMPORTANT**: Only use test keys for development

## Server Setup (rentx/server/com.rentx.api)

### 1. Create `.env.local` file
```bash
cd server/com.rentx.api
cp .env.example .env.local
```

### 2. Configure `application.properties`
Create `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/RentX?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=your_mysql_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

security.jwt.token.secret-key=your-secret-key-min-32-characters
web.cors.allowed-origin=http://localhost:8000
```

### 3. JWT Secret Key
Generate a secure secret key:
```bash
# macOS/Linux
openssl rand -base64 32

# Or use any strong password generator with at least 32 characters
```

## Environment Variables Reference

### UI (VITE_* prefix)
| Variable | Description | Example |
|----------|-----------|---------|
| `VITE_API_HOST` | Backend API URL | `http://localhost:8080` |
| `VITE_STRIPE_PUBLISHABLE_KEY` | Stripe public key | `pk_test_*` |
| `VITE_STRIPE_SECRET_KEY` | Stripe secret key | `sk_test_*` |

### Server (Spring properties)
| Property | Environment Variable | Description |
|----------|-------------------|-------------|
| `spring.datasource.url` | DB connection URL | `jdbc:mysql://...` |
| `spring.datasource.username` | Database user | `root` |
| `spring.datasource.password` | Database password | `***` |
| `security.jwt.token.secret-key` | JWT signing key | 32+ char string |
| `web.cors.allowed-origin` | CORS origin | `http://localhost:8000` |

## Security Best Practices

✅ **DO:**
- Keep `.env` and `.env.local` in `.gitignore` (already configured)
- Use environment-specific values (test keys for dev, live keys for production)
- Rotate credentials regularly
- Use strong, random secrets (especially JWT secret key)
- Document required environment variables in `.env.example`

❌ **DON'T:**
- Commit `.env` files to version control
- Share credentials via email or chat
- Use the same credentials across environments
- Use weak or easily guessable secrets
- Hardcode API keys in source code

## CI/CD Deployment

For deployment to production:
1. Set environment variables in your CI/CD platform (GitHub Actions, GitLab CI, etc.)
2. Use secrets/environment variables manager in your deployment platform
3. Never add production keys to `.env.example`
4. Use different keys for staging/production

## Troubleshooting

### "API keys are empty" error
- Ensure `.env.local` exists and is properly formatted
- Verify environment variables are loaded by Vite dev server
- Check that variable names match (case-sensitive)

### "Database connection failed"
- Verify MySQL is running
- Check credentials in `application.properties`
- Ensure database exists: `RentX` (or custom name)

### "JWT validation failed"
- Ensure `security.jwt.token.secret-key` matches between requests
- Regenerate if changed, which will invalidate all existing tokens
