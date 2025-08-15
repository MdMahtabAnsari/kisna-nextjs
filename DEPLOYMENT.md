# Kisna Reward Card System - Deployment Guide

## Quick Start

### 1. Development Setup

```bash
# Clone or navigate to project
cd kisna-reward-system

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Set up Supabase (see database/README.md)
# Fill in your .env.local with Supabase credentials

# Run development server
npm run dev
```

### 2. Production Deployment

#### Option A: Vercel (Recommended)

1. **Prepare for Deployment**
   ```bash
   npm run build
   npm run lint
   ```

2. **Deploy to Vercel**
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Login and deploy
   vercel login
   vercel --prod
   ```

3. **Set Environment Variables**
   - Go to Vercel Dashboard → Project → Settings → Environment Variables
   - Add all variables from `.env.local`
   - Set `NEXTAUTH_URL` to your production domain

#### Option B: Docker Deployment

1. **Build Docker Image**
   ```bash
   docker build -t kisna-reward-system .
   ```

2. **Run Container**
   ```bash
   docker run -p 3000:3000 \
     -e NEXT_PUBLIC_SUPABASE_URL=your_url \
     -e NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key \
     -e NEXTAUTH_SECRET=your_secret \
     -e NEXTAUTH_URL=https://yourdomain.com \
     kisna-reward-system
   ```

#### Option C: Manual Server Deployment

1. **Build Application**
   ```bash
   npm run build
   ```

2. **Start Production Server**
   ```bash
   npm start
   ```

## Environment Configuration

### Required Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | `https://abc123.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | `eyJ0eXAiOiJKV1QiLCJhbGciOiJ...` |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | `eyJ0eXAiOiJKV1QiLCJhbGciOiJ...` |
| `NEXTAUTH_SECRET` | NextAuth.js secret | Generate with: `openssl rand -base64 32` |
| `NEXTAUTH_URL` | Application base URL | `https://yourdomain.com` |

### Optional Variables

| Variable | Description | When to Add |
|----------|-------------|-------------|
| `DATABASE_URL` | Direct database connection | Advanced querying |
| `RAZORPAY_KEY_ID` | Razorpay payment key | Payment integration |
| `STRIPE_PUBLISHABLE_KEY` | Stripe payment key | Payment integration |
| `SMTP_HOST` | Email server host | Email notifications |
| `TWILIO_ACCOUNT_SID` | SMS service ID | OTP functionality |

## Security Checklist

### Pre-Production

- [ ] Change all default passwords
- [ ] Update admin email and credentials
- [ ] Review and update RLS policies
- [ ] Enable database backups
- [ ] Set up SSL certificates
- [ ] Configure CORS settings
- [ ] Review API rate limiting
- [ ] Enable audit logging
- [ ] Set up monitoring alerts
- [ ] Configure error tracking

### Supabase Security

1. **Database Security**
   - Enable Row Level Security on all tables
   - Review and test all RLS policies
   - Set up proper database roles
   - Enable database encryption

2. **Authentication Security**
   - Configure strong password policies
   - Set up proper session management
   - Enable email verification
   - Set up proper redirect URLs

3. **API Security**
   - Use service role key only for server-side operations
   - Implement proper API rate limiting
   - Set up CORS policies
   - Enable audit logs

## Performance Optimization

### Database

1. **Indexing**
   ```sql
   -- The setup script already includes these indexes
   CREATE INDEX IF NOT EXISTS idx_cards_customer_id ON cards(customer_id);
   CREATE INDEX IF NOT EXISTS idx_transactions_card_id ON transactions(card_id);
   CREATE INDEX IF NOT EXISTS idx_transactions_created_at ON transactions(created_at);
   ```

2. **Connection Pooling**
   - Configure Supabase connection pooling
   - Use transaction pooling for read operations
   - Use session pooling for write operations

### Frontend

1. **Caching**
   ```bash
   # Build with optimizations
   npm run build
   
   # Enable caching headers in production
   ```

2. **Code Splitting**
   - The app already uses Next.js automatic code splitting
   - Implement dynamic imports for large components
   - Use React.lazy for component-level splitting

## Monitoring and Maintenance

### Supabase Dashboard

1. **Monitor Performance**
   - Check database performance metrics
   - Monitor API usage and response times
   - Review error logs regularly

2. **Database Maintenance**
   - Set up automated backups
   - Monitor storage usage
   - Clean up old logs periodically

### Application Monitoring

1. **Error Tracking**
   ```bash
   # Install Sentry for error tracking
   npm install @sentry/nextjs
   ```

2. **Analytics**
   ```bash
   # Install analytics (optional)
   npm install @vercel/analytics
   ```

## Backup and Recovery

### Database Backups

1. **Automated Backups**
   - Supabase provides automated daily backups
   - Configure backup retention period
   - Test backup restoration process

2. **Manual Backups**
   ```bash
   # Create manual backup
   pg_dump -h db.xxx.supabase.co -U postgres -d postgres > backup.sql
   ```

### Application Backups

1. **Code Repository**
   - Ensure code is pushed to Git repository
   - Tag releases for easy rollback
   - Document deployment procedures

2. **Environment Configuration**
   - Keep environment variables backed up securely
   - Document all configuration changes
   - Maintain deployment scripts

## Troubleshooting

### Common Issues

1. **Database Connection Errors**
   - Check Supabase project status
   - Verify environment variables
   - Check network connectivity
   - Review RLS policies

2. **Authentication Issues**
   - Verify NextAuth configuration
   - Check callback URLs
   - Review session settings
   - Test with different user roles

3. **Performance Issues**
   - Check database query performance
   - Review API response times
   - Monitor memory usage
   - Check for N+1 queries

### Debug Mode

```bash
# Enable debug logging
DEBUG=nextauth* npm run dev

# Check database queries
NEXT_PUBLIC_DEBUG=true npm run dev
```

## Scaling Considerations

### Database Scaling

1. **Vertical Scaling**
   - Upgrade Supabase plan for more resources
   - Enable connection pooling
   - Optimize queries and indexes

2. **Horizontal Scaling**
   - Use read replicas for read-heavy operations
   - Implement database sharding if needed
   - Cache frequently accessed data

### Application Scaling

1. **CDN and Caching**
   - Use Vercel's global CDN
   - Implement Redis for session storage
   - Cache API responses appropriately

2. **Load Balancing**
   - Deploy multiple instances
   - Use application load balancer
   - Implement health checks

## Support and Documentation

### Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [NextAuth.js Documentation](https://next-auth.js.org)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

### Getting Help

1. **Check Logs**
   - Application logs in Vercel/server
   - Database logs in Supabase
   - Browser console for client errors

2. **Debug Tools**
   - Supabase Dashboard for database issues
   - Vercel Dashboard for deployment issues
   - Browser DevTools for frontend issues

3. **Community Support**
   - Next.js Discord community
   - Supabase Discord community
   - Stack Overflow for specific issues
