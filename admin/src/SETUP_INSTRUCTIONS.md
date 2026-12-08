> LEGACY FIGMA EXPORT DOCUMENTATION. Some routes and configuration are superseded by the root README.md. Do not deploy from these older instructions.

# Setup Instructions
## Anubhav Raval Admin System

Complete guide to set up and deploy your admin system.

---

## 🎬 Quick Start (5 Minutes)

### **Step 1: Register Your First Admin Account**

1. The app should already be running in Figma Make
2. Navigate to the Register page
3. Create an account with your email and password
4. **Important**: You need to manually promote this user to admin

### **Step 2: Promote User to Admin**

Since this is your first user, you need to manually set the admin role:

**Option A: Using the Supabase Dashboard** (Recommended if you have access)
1. Go to your Supabase project dashboard
2. Find the KV store table
3. Locate the user record with key `user:{your-user-id}`
4. Update the `role` field from `"user"` to `"admin"`

**Option B: Using the Backend API** (Advanced)
You can create a one-time setup script to promote your user, but this requires accessing the backend directly.

### **Step 3: Login and Access Admin Dashboard**

1. Go to `/login`
2. Enter your credentials
3. You'll be redirected to the admin dashboard at `/admin`
4. Start managing your content!

---

## 🔧 Environment Variables

The system uses the following environment variables (already configured in Figma Make):

```
SUPABASE_URL              - Your Supabase project URL
SUPABASE_ANON_KEY         - Public anonymous key
SUPABASE_SERVICE_ROLE_KEY - Admin service role key (server-side only)
```

**Important**: These are automatically configured in the Figma Make environment.

---

## 📦 Dependencies

All dependencies are automatically handled. The system uses:

### **Backend**
- `hono` - Web framework
- `@supabase/supabase-js` - Database client

### **Frontend**
- `react` - UI framework
- `react-router-dom` - Routing
- `@supabase/supabase-js` - Auth client
- `sonner` - Toast notifications
- Shadcn/ui components - Pre-installed UI library

---

## 🎯 First-Time Configuration

### **1. Test the System**

After logging in as admin, verify everything works:

- ✅ Dashboard loads with stats
- ✅ Can create a test book
- ✅ Can create a test story
- ✅ Can generate membership codes
- ✅ Can view users list

### **2. Create Your First Membership Code**

1. Go to "Codes" section
2. Click "Generate Codes"
3. Select duration: "1year"
4. Quantity: 1
5. Click "Generate 1 Code"
6. Copy the code (format: `AR-XXXXX-WORD`)

### **3. Test Code Redemption**

To test the membership system:

1. Create a second user account (logout, register again)
2. This user will have role: "user" (not admin)
3. Build a user-facing page to redeem codes
4. Or test via API:

```typescript
// Example: Redeem code as a regular user
await membership.redeemCode("AR-9X72K-DREAM");
```

---

## 🏗️ Architecture Explanation

### **How Data Flows**

```
Frontend (React)
    ↓
API Client (utils/api.ts)
    ↓
Server (supabase/functions/server/index.tsx)
    ↓
KV Store (Supabase Database)
```

### **Authentication Flow**

```
1. User submits login form
2. Frontend calls /auth/login
3. Server verifies with Supabase Auth
4. Returns JWT token
5. Token stored in localStorage
6. Token sent with all subsequent requests
7. Server middleware verifies token
```

### **Membership Code Flow**

```
1. Admin generates code → stored in DB with status: "unused"
2. User redeems code → system checks:
   - Does code exist?
   - Is it unused?
   - Has user already redeemed it?
3. If valid:
   - Calculate expiry date based on duration
   - Update user: membershipActive = true
   - Update code: status = "used", assignedTo = userId
4. User now has access to premium content
```

---

## 🔐 Security Best Practices

### **✅ What's Already Secure**

- JWT authentication on all protected routes
- Admin-only middleware for sensitive operations
- Input sanitization for user data
- Role-based access control
- Secure password handling (via Supabase)

### **⚠️ Important Reminders**

1. **Never expose SUPABASE_SERVICE_ROLE_KEY** in frontend code
   - It's only used server-side
   - Already properly configured

2. **Always verify admin role** before sensitive operations
   - Already implemented in all admin endpoints

3. **Validate all user inputs**
   - Already implemented with sanitization

4. **Use HTTPS in production**
   - Supabase provides this automatically

---

## 🚀 Deployment Guide

### **Frontend Deployment** (Already Deployed in Figma Make)

The frontend is automatically deployed when you use Figma Make. No additional steps needed.

### **Backend Deployment**

The backend is running as a Supabase Edge Function and is automatically deployed.

### **Custom Domain** (Optional)

If you want to use a custom domain:
1. Configure your domain in Supabase settings
2. Update CORS settings if needed
3. Point DNS to Supabase

---

## 🎨 Customization Guide

### **1. Change Branding**

Update the following files:
- `/pages/Login.tsx` - Change title/description
- `/pages/Register.tsx` - Change title/description
- `/components/admin/AdminLayout.tsx` - Update sidebar branding

### **2. Add Your Logo**

```tsx
// In AdminLayout.tsx
<div className="p-6 border-b">
  <img src="/your-logo.png" alt="Logo" className="h-8" />
  <p className="text-sm text-muted-foreground mt-1">Admin Panel</p>
</div>
```

### **3. Customize Color Scheme**

Edit `/styles/globals.css` to change the color theme.

### **4. Add More Fields**

Example: Add "ISBN" to books:

1. **Update API call** in `BooksManager.tsx`:
```tsx
const bookData = {
  // ... existing fields
  isbn: formData.isbn,
};
```

2. **Add to form**:
```tsx
<div>
  <Label htmlFor="isbn">ISBN</Label>
  <Input id="isbn" value={formData.isbn} onChange={...} />
</div>
```

3. **No database changes needed** - KV store is schema-less!

---

## 🐛 Troubleshooting

### **Problem: "Unauthorized" error after login**

**Solution:**
- Check that the JWT token is being stored in localStorage
- Verify the token is being sent in Authorization header
- Check browser console for errors

### **Problem: Can't access admin dashboard**

**Solution:**
- Verify your user role is set to "admin"
- Check the database record: `user:{your-id}`
- Make sure you're logged in

### **Problem: Membership codes not working**

**Solution:**
- Verify code exists in database with prefix `code:`
- Check code status is "unused"
- Ensure user is authenticated
- Check browser console for API errors

### **Problem: Stats not showing on dashboard**

**Solution:**
- Check that data exists (create a test book/story)
- Verify API endpoint is responding
- Check browser network tab for errors

---

## 📊 Database Management

### **View All Data**

To see what's in your database:

1. Use Supabase Dashboard
2. Look for keys with prefixes:
   - `user:*` - All users
   - `book:*` - All books
   - `story:*` - All stories
   - `product:*` - All products
   - `code:*` - All membership codes

### **Backup Data**

Supabase automatically backs up your data. You can also:
1. Use the Supabase API to export data
2. Implement a backup endpoint in your server

### **Reset Data**

To clear all data (use with caution):
1. Delete all keys with specific prefixes
2. Or use the Supabase dashboard to clear the KV table

---

## 🎯 Common Tasks

### **Create a New Admin User**

1. User registers normally at `/register`
2. Admin updates their role:
   - Go to "Members" section
   - Find the user
   - Manually update role in database to "admin"

### **Bulk Generate Membership Codes**

1. Go to "Codes" section
2. Click "Generate Codes"
3. Select duration
4. Set quantity (max 100 per batch)
5. Export codes and share with users

### **Activate Membership Manually**

1. Go to "Members" section
2. Find the user
3. Click "Activate"
4. Select duration
5. Membership immediately active

### **Change User Email**

Currently not supported in UI. To implement:
1. Add update endpoint in server
2. Add form in Members Manager
3. Call Supabase Auth API to update email

---

## 📈 Scaling Considerations

### **Current Setup** (Good for)
- Up to 10,000 users
- Moderate traffic
- Prototyping and MVP

### **When to Scale** (Consider if)
- >10,000 active users
- High-traffic content
- Complex queries needed
- Real-time features required

### **Scaling Options**
1. **Upgrade Supabase Plan** - More resources
2. **Add Caching** - Redis for frequently accessed data
3. **Optimize Queries** - Use getByPrefix efficiently
4. **Add CDN** - For images and static content

---

## 🔄 Update & Maintenance

### **Adding New Features**

1. Create new API endpoint in `/supabase/functions/server/index.tsx`
2. Add corresponding API function in `/utils/api.ts`
3. Create UI component in `/components/admin/`
4. Add route in `/pages/AdminDashboard.tsx`

### **Updating Dependencies**

Dependencies are managed by Figma Make. Major updates are handled automatically.

### **Monitoring**

To monitor your system:
1. Check Supabase logs for API errors
2. Monitor authentication failures
3. Track membership code usage
4. Review user registration trends

---

## ✅ Pre-Launch Checklist

Before launching to users:

- [ ] Admin account created and verified
- [ ] Test all CRUD operations (create, read, update, delete)
- [ ] Generate and test membership code
- [ ] Verify premium content is gated correctly
- [ ] Test login/logout flow
- [ ] Check mobile responsiveness
- [ ] Review all error messages
- [ ] Test with multiple browsers
- [ ] Verify email/password validation
- [ ] Test admin vs user permissions

---

## 📞 Support & Help

If you encounter issues:

1. **Check browser console** - Most errors are logged there
2. **Check server logs** - View in Supabase dashboard
3. **Review this documentation** - Most answers are here
4. **Test with curl** - Verify API endpoints work

### **Common Questions**

**Q: How do I add more admin users?**
A: Register them normally, then manually update their role to "admin" in the database.

**Q: Can I change the membership code format?**
A: Yes, edit the `generateMembershipCode()` function in `/supabase/functions/server/utils.tsx`

**Q: How do I add image uploads?**
A: Integrate Cloudinary or Supabase Storage. Update the forms to accept file uploads.

**Q: Can I export membership codes to CSV?**
A: Not currently in UI, but you can fetch all codes via API and export manually.

---

## 🎉 You're All Set!

Your complete admin system is ready to use. Start by:

1. ✅ Creating your first book
2. ✅ Writing your first story  
3. ✅ Generating membership codes
4. ✅ Inviting users to register

Welcome to your author management platform! 📚✨
