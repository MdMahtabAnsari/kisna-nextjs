# Kisna Reward Card System - Database Setup Guide

## Prerequisites

1. **Supabase Account**: Sign up at [supabase.com](https://supabase.com)
2. **Node.js**: Version 18+ installed
3. **Git**: For version control

## Step-by-Step Setup

### 1. Create Supabase Project

1. Log in to your Supabase dashboard
2. Click "New Project"
3. Choose your organization
4. Enter project details:
   - **Name**: `kisna-reward-system`
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose closest to your location
5. Click "Create new project"
6. Wait for project initialization (2-3 minutes)

### 2. Set Up Database Schema

1. In your Supabase project, go to **SQL Editor**
2. Click "New Query"
3. Copy and paste the entire content from `database/setup.sql`
4. Click "Run" to execute the script
5. Verify tables are created in **Table Editor**

### 3. Add Sample Data (Optional)

1. In SQL Editor, create another new query
2. Copy and paste content from `database/sample-data.sql`
3. Click "Run" to populate with test data
4. Check the verification query at the bottom shows correct counts

### 4. Configure Environment Variables

1. In your Supabase project, go to **Settings** → **API**
2. Copy the following values:
   - **Project URL**
   - **Project API Key** (anon/public key)
   - **Service Role Key** (for admin operations)

3. Create `.env.local` file in your project root:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# NextAuth Configuration
NEXTAUTH_SECRET=your_nextauth_secret_here
NEXTAUTH_URL=http://localhost:3000

# Database Configuration
DATABASE_URL=your_supabase_connection_string_here
```

### 5. Update Database Connection String

1. In Supabase Settings → **Database**
2. Copy the connection string
3. Replace the password placeholder with your actual database password
4. Add this as `DATABASE_URL` in your `.env.local`

### 6. Configure Authentication

1. In Supabase project, go to **Authentication** → **Settings**
2. Enable email authentication
3. Configure email templates if needed
4. Add your domain to allowed redirect URLs

### 7. Set Up Row Level Security (RLS)

The setup script already enables RLS policies. Verify in **Authentication** → **Policies** that policies are active for all tables.

### 8. Test Database Connection

Run the following command to test your connection:

```bash
npm run dev
```

Visit `http://localhost:3000` and try logging in with:
- **Email**: `admin@kisna.com`
- **Password**: `admin123`

## Default Login Credentials

### Admin Account
- **Email**: `admin@kisna.com`
- **Password**: `admin123`

### Sample Customer Accounts
- **Email**: `john@example.com` | **Password**: `customer123`
- **Email**: `jane@example.com` | **Password**: `customer123`
- **Email**: `mike@example.com` | **Password**: `customer123`

### Sample Shop Owner Accounts
- **Email**: `owner1@shop.com` | **Password**: `shop123`
- **Email**: `owner2@shop.com` | **Password**: `shop123`

## Database Schema Overview

### Core Tables
- **users**: User accounts with role-based access
- **shops**: Shop/merchant information
- **cards**: Reward cards issued to customers
- **transactions**: All card transactions and operations
- **recharge**: Card recharge/top-up records
- **payments**: Payment processing records
- **documents**: User document uploads and verification
- **system_logs**: System audit logs and user actions
- **otp**: One-time passwords for verification

### User Roles
- **ADMIN**: Full system access, user management
- **SHOP_OWNER**: Transaction processing, customer management
- **CUSTOMER**: Card management, transaction history

### Card Types
- **GOLD**: Premium rewards, higher point rates
- **SILVER**: Standard rewards
- **PLATINUM**: VIP rewards, maximum benefits

## Security Features

- Row Level Security (RLS) enabled on all tables
- Role-based access control
- Password hashing with bcrypt
- Session-based authentication
- Audit logging for all operations

## Next Steps

1. **Change Default Passwords**: Update admin and sample user passwords
2. **Configure Email**: Set up SMTP for email notifications
3. **Payment Gateway**: Integrate payment processing
4. **Customize UI**: Update branding and colors
5. **Deploy**: Set up production environment

## Troubleshooting

### Common Issues

1. **Connection Failed**: Check environment variables and network access
2. **RLS Errors**: Verify user roles and policy configurations
3. **Authentication Issues**: Check NextAuth configuration
4. **Migration Errors**: Ensure Supabase project is fully initialized

### Support

For issues with this setup:
1. Check Supabase documentation
2. Verify environment variables
3. Check browser console for errors
4. Review database logs in Supabase dashboard

## Production Considerations

Before deploying to production:

1. **Change all default passwords**
2. **Set up proper backup strategy**
3. **Configure monitoring and alerting**
4. **Set up SSL certificates**
5. **Review and update RLS policies**
6. **Configure proper logging levels**
7. **Set up database connection pooling**
8. **Enable database extensions as needed**

## Maintenance

Regular maintenance tasks:
- Monitor database performance
- Clean up old logs and temporary data
- Update user access permissions
- Backup database regularly
- Monitor security alerts
