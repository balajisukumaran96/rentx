# Security Checklist Before Pushing to GitHub

## ✅ Completed Actions

The following security improvements have been made to your repository:

### 1. **Updated .gitignore files**
   - ✅ Root `./.gitignore` - Ignores environment files and properties
   - ✅ `./ui/.gitignore` - Ignores `.env` and `.env.local`
   - ✅ `./server/com.rentx.api/.gitignore` - Ignores `application.properties`

### 2. **Removed Hardcoded Secrets**
   - ✅ Updated `ui/vite.config.ts` - Stripe keys now read from environment variables
   - ✅ API host now configurable via `VITE_API_HOST` environment variable

### 3. **Created Environment Templates**
   - ✅ `ui/.env.example` - Shows required UI variables
   - ✅ `server/com.rentx.api/.env.example` - Shows required server variables
   - ✅ `/.env.example` - Root level example
   - ✅ `ENV_SETUP.md` - Complete setup documentation

## 📋 Pre-Push Checklist

Before pushing to GitHub, complete these steps:

### Local Development Setup

- [ ] Copy `ui/.env.example` to `ui/.env.local`
  ```bash
  cd ui && cp .env.example .env.local
  ```

- [ ] Copy `server/com.rentx.api/.env.example` to `server/com.rentx.api/.env.local`
  ```bash
  cd server/com.rentx.api && cp .env.example .env.local
  ```

- [ ] Create `server/com.rentx.api/src/main/resources/application.properties` with your actual values

- [ ] Fill in actual values in both `.env.local` files:
  - Stripe keys (from Stripe dashboard)
  - Database credentials
  - JWT secret key (use `openssl rand -base64 32` to generate)
  - API host URL

### Verify Secrets Are Hidden

- [ ] Run this command to verify no secrets in git history:
  ```bash
  git log --all --source --full-history -S "sk_test" -- || echo "No Stripe secret keys found ✓"
  git log --all --source --full-history -S "pk_test" -- || echo "No Stripe publishable keys found ✓"
  ```

- [ ] Check for any hardcoded passwords:
  ```bash
  grep -r "password.*=" --include="*.ts" --include="*.tsx" --include="*.java" . || echo "No hardcoded passwords found ✓"
  ```

- [ ] Verify vite.config.ts uses env variables (not hardcoded keys):
  ```bash
  grep "process.env" ui/vite.config.ts
  ```

### Git Operations

- [ ] Ensure `.env.local` files are NOT tracked:
  ```bash
  git status | grep ".env.local" && echo "ERROR: .env.local is tracked!" || echo "✓ .env.local is properly ignored"
  ```

- [ ] Check that `application.properties` is NOT tracked:
  ```bash
  git status | grep "application.properties" && echo "ERROR: application.properties is tracked!" || echo "✓ application.properties is properly ignored"
  ```

- [ ] Do a final review before committing:
  ```bash
  git diff --cached | grep -i "secret\|password\|sk_\|pk_" && echo "⚠️  WARNING: Found potential secrets!" || echo "✓ No secrets found in staging"
  ```

## 🔍 What Was Changed

### Files Modified:
- `.gitignore` - Added environment variable patterns
- `ui/.gitignore` - Added `.env` file patterns
- `server/com.rentx.api/.gitignore` - Specific ignore for properties files
- `ui/vite.config.ts` - **Removed hardcoded Stripe keys** ⚠️

### Files Created:
- `ui/.env.example`
- `server/com.rentx.api/.env.example`
- `.env.example`
- `ENV_SETUP.md`
- `SECURITY_CHECKLIST.md` (this file)

## ⚠️ Critical Security Issues Fixed

### 🔴 CRITICAL: Hardcoded Stripe Secret Key
**Status**: ✅ **FIXED**
- **Location**: `ui/vite.config.ts` (line 18)
- **Was**: `__STRIPE_SECRET_KEY__: "sk_test_51OCRv0C..."`
- **Now**: Reads from `VITE_STRIPE_SECRET_KEY` environment variable

**Why This Matters**: Stripe secret keys (sk_*) can be used to access your Stripe account and process charges. Never expose these in code.

## 📚 Additional Resources

1. **[ENV_SETUP.md](ENV_SETUP.md)** - Detailed setup instructions
2. **[OWASP Secrets Management](https://owasp.org/www-project-secure-coding-practices/)**
3. **[Stripe API Key Security](https://stripe.com/docs/keys)**
4. **[GitHub: Removing Sensitive Data](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)**

## 🚀 After Pushing to GitHub

1. Create `.env.local` files locally (not committed to repo)
2. Share setup instructions with team members via wiki or confluence
3. Use GitHub Actions/GitLab CI secrets for automatic deployments
4. Monitor commit activity for any accidental secret commits

## 🆘 If You Accidentally Committed Secrets

If a secret was already pushed to GitHub:

1. **Immediately rotate the secret** (e.g., regenerate Stripe keys)
2. Remove from git history:
   ```bash
   git filter-branch --force --index-filter 'git rm --cached --ignore-unmatch "path/to/secret/file"' --prune-empty --tag-name-filter cat -- --all
   git push origin --force --all
   git push origin --force --tags
   ```
3. Or use [BFG Repo Cleaner](https://rtyley.github.io/bfg-repo-cleaner/) for easier cleanup

---

**Last Updated**: 2026-06-16
