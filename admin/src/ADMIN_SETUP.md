> LEGACY FIGMA EXPORT DOCUMENTATION. Some routes and configuration are superseded by the root README.md. Do not deploy from these older instructions.

# Setting Up Your First Admin User
## Anubhav Raval Admin System

---

## 🎯 The Challenge

When you register your first user, they are created with role: `"user"` by default.  
You need to manually promote them to `"admin"` to access the dashboard.

---

## ✅ Solution: Promote Your First User

### **Method 1: Via Supabase Dashboard** (Recommended)

If you have access to your Supabase project:

1. **Login to Supabase Dashboard**
   - Go to https://supabase.com
   - Select your project

2. **Navigate to Table Editor**
   - Click "Table Editor" in sidebar
   - Find the KV Store table (usually `kv_store_496a46c9`)

3. **Find Your User Record**
   - Look for a key starting with `user:`
   - Example: `user:a1b2c3d4-e5f6-7890-abcd-ef1234567890`
   - This is your user ID

4. **Edit the Record**
   - Click on the user record
   - Find the `value` field (JSON)
   - It looks like:
     ```json
     {
       "id": "...",
       "email": "your@email.com",
       "name": "Your Name",
       "role": "user",
       "membershipActive": false,
       ...
     }
     ```

5. **Change the Role**
   - Change `"role": "user"` to `"role": "admin"`
   - Save the record

6. **Verify**
   - Logout from your app
   - Login again
   - You should now see the Admin Dashboard!

---

### **Method 2: Via SQL Query** (Advanced)

If you have SQL access:

```sql
-- Find your user record
SELECT * FROM kv_store_496a46c9 WHERE key LIKE 'user:%';

-- Update the role to admin
UPDATE kv_store_496a46c9
SET value = jsonb_set(value, '{role}', '"admin"')
WHERE key = 'user:YOUR_USER_ID_HERE';
```

Replace `YOUR_USER_ID_HERE` with your actual user ID.

---

### **Method 3: Temporary Code Modification** (Quick Fix)

If you need immediate access and can't access the database:

1. **Modify Registration Endpoint**

Open `/supabase/functions/server/index.tsx` and find the registration endpoint.

Temporarily change this line:
```typescript
role: "user", // Default role
```

To:
```typescript
role: "admin", // TEMPORARY: First user will be admin
```

2. **Register a New Account**
   - Use a different email
   - This account will be created as admin

3. **Revert the Code**
   - Change it back to `role: "user"`
   - This ensures future users are regular users

⚠️ **Warning:** Remember to revert the code after creating your admin account!

---

## 🔐 Security Best Practices

### **After Setting Up Admin**

1. **Only promote trusted users to admin**
   - Admin has full access to everything
   - Can delete all content
   - Can manage all users

2. **Keep admin accounts secure**
   - Use strong passwords (12+ characters)
   - Don't share admin credentials
   - Consider 2FA in the future

3. **Limit number of admins**
   - Only create admin accounts when necessary
   - Most users should be regular users

4. **Regular security audits**
   - Periodically review who has admin access
   - Remove admin role from inactive users

---

## 🎯 Verification Checklist

After promoting to admin, verify you can:

- [ ] Access `/admin` route without errors
- [ ] See the Dashboard with all tabs
- [ ] Click "Books" and see "Add Book" button
- [ ] Click "Stories" and see "Add Story" button
- [ ] Click "Products" and see "Add Product" button
- [ ] Click "Codes" and see "Generate Codes" button
- [ ] Click "Members" and see users list
- [ ] Click "Settings" and see your account info
- [ ] See all stats on Dashboard

If you can do all of these → ✅ **You're all set!**

---

## 🐛 Troubleshooting

### **Problem: Still seeing "Access Denied" after promotion**

**Solutions:**
1. Make sure you **logged out** after changing role
2. Clear browser cache and localStorage
3. Login again with same credentials
4. Check database to confirm role is "admin"

---

### **Problem: Can't find user record in database**

**Solutions:**
1. Make sure you registered an account first
2. Check the correct table name
3. Look for keys with prefix `user:`
4. Your user ID is in the JWT token

---

### **Problem: Database changes not saving**

**Solutions:**
1. Verify you have write permissions
2. Check for JSON syntax errors
3. Make sure you clicked "Save"
4. Refresh the database view

---

## 📝 Understanding User Records

### **What's in a User Record?**

```json
{
  "id": "unique-user-id",
  "email": "admin@example.com",
  "name": "Admin User",
  "role": "admin",              // ← This is what you change
  "membershipActive": false,
  "membershipExpiry": null,
  "redeemedCodes": [],
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### **Key Fields:**

- **id** - Unique user identifier (don't change)
- **email** - User's email (can update)
- **name** - User's display name (can update)
- **role** - "user" or "admin" (change to "admin")
- **membershipActive** - Has active membership?
- **membershipExpiry** - When membership expires
- **redeemedCodes** - Array of redeemed codes
- **createdAt** - Registration timestamp

---

## 🎓 Creating Additional Admins

### **Option 1: Promote Existing User**

1. Go to "Members" tab in admin dashboard
2. Find the user you want to promote
3. Note their user ID
4. Go to database and change their role to "admin"
5. User must logout and login to see changes

### **Option 2: Via User Update API** (Future Enhancement)

You could add an API endpoint to promote users:

```typescript
// Future enhancement
app.post("/admin/users/:id/promote", async (c) => {
  // Verify admin making request
  // Update user role to admin
  // Return success
});
```

---

## 🔄 Switching Between Accounts

To test both admin and user experiences:

### **Testing as Admin:**
1. Login with admin account
2. See full dashboard
3. Access all features

### **Testing as Regular User:**
1. Logout from admin
2. Register new account (different email)
3. This user will be regular "user" role
4. Test limited features
5. Test membership code redemption

### **Switching Back:**
1. Logout from user account
2. Login with admin credentials
3. Back to full access

---

## 📊 Role Comparison

| Feature | Admin | Regular User |
|---------|-------|--------------|
| View Dashboard | ✅ Yes | ❌ No |
| Create Books | ✅ Yes | ❌ No |
| Create Stories | ✅ Yes | ❌ No |
| Create Products | ✅ Yes | ❌ No |
| Generate Codes | ✅ Yes | ❌ No |
| View All Users | ✅ Yes | ❌ No |
| Edit Content | ✅ Yes | ❌ No |
| Delete Content | ✅ Yes | ❌ No |
| View Public Stories | ✅ Yes | ✅ Yes |
| Redeem Codes | ✅ Yes | ✅ Yes |
| View Premium Stories | ✅ Yes* | ✅ If Member |
| View Settings | ✅ Yes | ✅ Yes |

*Admin always has access to all content

---

## ✨ Quick Reference

### **Find User ID from JWT Token**

Your user ID is embedded in the JWT token. To see it:

1. Open browser DevTools (F12)
2. Go to "Application" or "Storage" tab
3. Look for `localStorage`
4. Find `accessToken`
5. Copy the token
6. Go to https://jwt.io
7. Paste the token
8. Look in the payload for `sub` field
9. That's your user ID!

---

## 🎉 Success!

Once you've promoted your first user to admin, you're ready to:

✅ Access the full admin dashboard  
✅ Create and manage all content  
✅ Generate membership codes  
✅ Manage users  
✅ View analytics  

**Welcome to your admin panel!** 🚀

---

## 📞 Still Having Issues?

If you're still stuck:

1. **Check browser console** - Press F12 and look for errors
2. **Verify registration worked** - Can you login?
3. **Check database** - Is your user record there?
4. **Try different browser** - Rule out cache issues
5. **Review logs** - Check Supabase function logs

---

**Remember:** This is a one-time setup. Once you have one admin account, you can use the dashboard to manage everything else!
