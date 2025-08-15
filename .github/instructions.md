# Kisna Reward Card System - 



## Project Overview
This is a comprehensive digital loyalty and billing platform for local marts with the following key features:

### Technology Stack
- **Frontend**: Next.js 14+ with App Router, TypeScript
- **Authentication**: NextAuth with role-based access control
- **Database**: Supabase (PostgreSQL) with real-time subscriptions
- **UI Framework**: Shadcn UI with Tailwind CSS
- **Deployment**: Vercel/Netlify ready

### User Roles & Permissions
1. **Customer (USER)**: Can recharge own card, view transaction history, download Kisna Card PDF
2. **Shop Owner (SHOP_OWNER)**: Can add customers, recharge cards under their shop, view shop transactions
3. **Admin (ADMIN)**: Full access control, card approval, user management, ERP billing reports

### Core Features
- Authentication & Authorization with NextAuth
- Kisna Reward Card management with QR codes
- Recharge & Points System
- ERP Billing Dashboard with comprehensive reporting
- Activity logging and audit trails
- OTP-based password reset
- File upload for Aadhaar documents and photos

### Database Schema
The system uses Supabase with the following main entities:
- User (with roles: USER, ADMIN, SHOP_OWNER)
- Shop (linked to shop owners)
- Card (reward cards with QR codes and points)
- Recharge (card recharge history)
- Transaction (ERP billing transactions)
- Payment (payment gateway integration)
- Document (Aadhaar and photo uploads)
- Log (activity audit trail)
- OTP (password reset functionality)

### Code Conventions
- Use TypeScript with strict type checking
- Follow Next.js App Router patterns
- Implement proper error handling and loading states
- Use Supabase Row Level Security (RLS) for data protection
- Implement responsive design with mobile-first approach
- Use React Hook Form with Zod validation
- Follow the established folder structure in src/

### Security Guidelines
- All database operations should respect user roles and permissions
- Use Supabase RLS policies for data access control
- Validate all user inputs with Zod schemas
- Implement proper session management with NextAuth
- Secure file uploads with proper validation
- Log all critical user actions for audit purposes

### UI/UX Guidelines
- Use Shadcn UI components consistently
- Implement proper loading and error states
- Ensure accessibility compliance
- Use the established color scheme (Gray base)
- Implement responsive design for all screen sizes
- Follow the role-based navigation structure outlined in the requirements
