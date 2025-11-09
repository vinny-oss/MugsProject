# Deployment Guide

This guide covers deploying the MugAI platform to production.

## Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Database is set up and migrated
- [ ] OpenAI API key is valid with sufficient credits
- [ ] Printful store is configured and products are synced
- [ ] Stripe account is in live mode (not test mode)
- [ ] Domain name is configured (if applicable)
- [ ] SSL certificate is set up

## Deploying to Vercel (Recommended)

### 1. Prepare Your Repository

```bash
# Ensure all changes are committed
git add .
git commit -m "Prepare for deployment"
git push origin main
```

### 2. Create Vercel Project

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your Git repository
4. Configure project settings:
   - Framework Preset: Next.js
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: `.next`

### 3. Configure Environment Variables

In Vercel dashboard, add all environment variables from `.env`:

**Database**
```
DATABASE_URL=postgresql://...
```

**Authentication**
```
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your-production-secret
```

**OpenAI**
```
OPENAI_API_KEY=sk-prod-...
```

**Printful**
```
PRINTFUL_API_KEY=your-production-key
PRINTFUL_STORE_ID=your-store-id
```

**Stripe**
```
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

**App**
```
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

### 4. Deploy

Click "Deploy" and wait for the build to complete.

## Database Setup

### Option 1: Vercel Postgres

1. Go to Storage → Postgres in Vercel dashboard
2. Create a new database
3. Copy the connection string
4. Add to environment variables

### Option 2: External PostgreSQL (Recommended for Production)

Use a managed PostgreSQL service:
- **Supabase**: Great for Next.js apps
- **Railway**: Simple and affordable
- **Neon**: Serverless Postgres
- **AWS RDS**: Enterprise solution

#### Example with Supabase:

1. Create a Supabase project
2. Get your connection string
3. Run migrations:

```bash
# Set DATABASE_URL locally
export DATABASE_URL="postgresql://..."

# Run migrations
npm run db:migrate

# Seed database (optional)
npm run db:seed
```

## Post-Deployment Configuration

### 1. Configure Stripe Webhooks

1. Go to Stripe Dashboard → Developers → Webhooks
2. Add endpoint: `https://your-domain.com/api/webhooks/stripe`
3. Select events:
   - `checkout.session.completed`
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
4. Copy webhook signing secret
5. Update `STRIPE_WEBHOOK_SECRET` in Vercel

### 2. Configure Printful Webhooks

1. Go to Printful Dashboard → Settings → API
2. Set webhook URL: `https://your-domain.com/api/printful/webhook`
3. Enable notifications for:
   - Package shipped
   - Package returned
   - Order failed
   - Order canceled

### 3. Test the Integration

1. Create a test order using Stripe test mode
2. Verify webhook delivery
3. Check order creation in Printful
4. Verify email notifications

### 4. Switch to Production Mode

1. Update Stripe keys to live mode
2. Update Printful to production mode
3. Test with a real order (small amount)
4. Verify entire flow works

## Custom Domain Setup

### In Vercel:

1. Go to Settings → Domains
2. Add your custom domain
3. Configure DNS records as instructed
4. Wait for SSL certificate (automatic)
5. Update `NEXTAUTH_URL` and `NEXT_PUBLIC_APP_URL`

## Monitoring and Maintenance

### Error Tracking

Consider adding error tracking:

```bash
npm install @sentry/nextjs
```

Configure Sentry in `next.config.js`:

```javascript
const { withSentryConfig } = require('@sentry/nextjs')

module.exports = withSentryConfig(nextConfig, {
  silent: true,
  org: 'your-org',
  project: 'mugai',
})
```

### Performance Monitoring

Use Vercel Analytics:

```bash
npm install @vercel/analytics
```

Add to `app/layout.tsx`:

```typescript
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

### Database Monitoring

- Set up database backups (daily recommended)
- Monitor connection pool usage
- Set up alerts for slow queries
- Regular database maintenance

### API Usage Monitoring

**OpenAI:**
- Monitor API usage in OpenAI dashboard
- Set up billing alerts
- Track generation costs

**Printful:**
- Monitor order volume
- Track fulfillment times
- Check for failed orders

**Stripe:**
- Monitor transaction volume
- Set up fraud detection
- Review failed payments

## Scaling Considerations

### Database

- Add read replicas for heavy traffic
- Implement connection pooling (Prisma Accelerate)
- Cache frequently accessed data

### Image Storage

For production, use cloud storage instead of Printful URLs:

**Option 1: Cloudinary**
```bash
npm install cloudinary
```

**Option 2: AWS S3**
```bash
npm install @aws-sdk/client-s3
```

### Caching

Implement caching for:
- Product catalog
- Design thumbnails
- Shipping rates

Use Vercel Edge Config or Redis:

```bash
npm install @vercel/edge-config
```

### Rate Limiting

Implement proper rate limiting:

```bash
npm install @upstash/ratelimit @upstash/redis
```

## Backup Strategy

### Database Backups

1. Daily automated backups
2. Weekly full backups
3. Test restore procedure monthly
4. Store backups in multiple locations

### Code Backups

1. Git repository (primary)
2. Regular git tags for releases
3. Archive production builds

## Security Checklist

- [ ] All API keys are in environment variables
- [ ] Database uses SSL connections
- [ ] CORS is properly configured
- [ ] Rate limiting is implemented
- [ ] Input validation on all endpoints
- [ ] Webhook signatures are verified
- [ ] HTTPS is enforced
- [ ] Security headers are configured
- [ ] Dependencies are up to date
- [ ] Secrets are rotated regularly

## Rollback Procedure

If issues occur in production:

1. Revert to previous deployment in Vercel dashboard
2. Or redeploy specific commit:
   ```bash
   git revert HEAD
   git push origin main
   ```
3. Check database migrations (may need to rollback)
4. Verify webhooks are functioning
5. Test critical paths

## Support and Troubleshooting

### Common Issues

**Database Connection Errors**
- Check connection string
- Verify IP whitelist
- Check connection pool limits

**Webhook Failures**
- Verify endpoint URLs
- Check webhook signatures
- Review webhook logs

**Image Generation Fails**
- Check OpenAI API key
- Verify billing status
- Check rate limits

**Order Creation Fails**
- Verify Printful API key
- Check product IDs
- Review Printful logs

### Getting Help

- Check application logs in Vercel
- Review error tracking (Sentry)
- Check third-party API status pages
- Contact support for integrations

## Performance Optimization

### Images

```javascript
// next.config.js
module.exports = {
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60,
  },
}
```

### Edge Functions

Move API routes to Edge Runtime for better performance:

```typescript
export const runtime = 'edge'
```

### Database Queries

- Use Prisma query optimization
- Implement proper indexes
- Use connection pooling
- Cache frequent queries

## Cost Optimization

### OpenAI
- Implement user limits
- Cache generated images
- Use standard quality (not HD)

### Hosting
- Optimize images
- Implement proper caching
- Use CDN for static assets

### Database
- Right-size database instance
- Clean up old data
- Optimize queries

## Maintenance Schedule

**Daily:**
- Monitor error rates
- Check order processing
- Review webhook deliveries

**Weekly:**
- Review API usage
- Check database performance
- Update dependencies (if needed)

**Monthly:**
- Security updates
- Performance review
- Cost analysis
- Backup verification

**Quarterly:**
- Full security audit
- Performance optimization
- Feature review
- User feedback analysis

---

For questions or issues, refer to the main README or open an issue on GitHub.
