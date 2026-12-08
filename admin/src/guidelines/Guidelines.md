# Quick Start Guide
## Anubhav Raval Admin System

---

## ⚡ Get Started in 3 Steps

### **Step 1: Register First Admin** (2 minutes)

1. Click "Register" 
2. Create your account:
   - Email: `admin@anubhavraval.com` (or your email)
   - Password: Your secure password
   - Name: Your name
3. After registration, you'll auto-login

### **Step 2: Promote to Admin** (Manual)

⚠️ **Important**: The first user needs manual admin promotion.

Your user was created with role: `"user"`. You need to change it to `"admin"`.

**How to promote:**
- Access your Supabase dashboard
- Find the KV store table
- Locate key: `user:{your-user-id}`
- Update the record: change `"role": "user"` to `"role": "admin"`
- Logout and login again

### **Step 3: Start Managing** (Immediate)

Once you're admin, you can:
- ✅ Create books, stories, products
- ✅ Generate membership codes
- ✅ Manage users
- ✅ View analytics

---

## 🎯 Main Features

### **Dashboard**
- View stats: books, stories, products, users, codes
- Quick actions for common tasks
- Real-time membership tracking

### **Books**
- Add your published books
- Upload cover images
- Add buy links (Amazon, etc.)
- Categorize and tag

### **Stories/Blog**
- Write blog posts and stories
- Rich text content
- Public or Premium visibility
- Tag and organize

### **Shop**
- List products for sale
- Manage inventory
- Set prices
- Upload product images

### **Membership Codes**
- Generate unique codes
- Format: `AR-XXXXX-WORD`
- Choose duration: 30 days, 6 months, 1 year, lifetime
- Track usage: used vs unused
- Bulk generation (up to 100 at once)

### **Members**
- View all registered users
- Check membership status
- Manually activate/deactivate
- See redeemed codes

---

## 🔑 How Membership Works

1. **Admin generates code**
   - Go to "Codes" tab
   - Click "Generate Codes"
   - Select duration (e.g., 1 year)
   - Generate

2. **User receives code**
   - Share code via email/message
   - Format: `AR-9X72K-DREAM`

3. **User redeems code**
   - User logs in
   - Enters code in their account
   - Membership activates automatically

4. **User gets access**
   - Premium stories unlocked
   - Exclusive content available
   - Access until expiry date

---

## 🎨 Content Visibility

### **Public Stories**
- Visible to everyone
- No login required
- Great for marketing

### **Premium Stories**
- Requires active membership
- Automatically gated
- Users must redeem code first

---

## 📱 Navigation

### **Admin Sidebar**
- **Dashboard** - Stats and overview
- **Books** - Manage published books
- **Stories** - Blog/content management
- **Products** - Shop inventory
- **Codes** - Membership code generator
- **Members** - User management
- **Settings** - Your account info

### **Mobile**
- Tap menu icon (☰) to open sidebar
- All features responsive
- Works on phone and tablet

---

## ⚙️ Common Tasks

### **Add a Book**
1. Click "Books" in sidebar
2. Click "Add Book"
3. Fill in details:
   - Title
   - Tagline
   - Description
   - Cover image URL
   - Categories (comma-separated)
   - Buy links (JSON format)
   - Release date
4. Click "Create Book"

### **Write a Story**
1. Click "Stories" in sidebar
2. Click "Add Story"
3. Enter:
   - Title
   - Hook (excerpt)
   - Full content
   - Tags
   - Visibility (public/premium)
   - Published status
4. Click "Create Story"

### **Add a Product**
1. Click "Products" in sidebar
2. Click "Add Product"
3. Enter:
   - Product name
   - Price
   - Description
   - Image URL
   - Inventory count
   - Category
4. Click "Create Product"

### **Generate Codes**
1. Click "Codes" in sidebar
2. Click "Generate Codes"
3. Select:
   - Duration (30 days / 6 months / 1 year / lifetime)
   - Quantity (1-100)
4. Click "Generate"
5. Copy codes and share with users

### **Activate User Manually**
1. Click "Members" in sidebar
2. Find the user
3. Click "Activate"
4. Select duration
5. Click "Activate Membership"

---

## 🔒 Security Notes

- ✅ All admin routes protected
- ✅ JWT authentication
- ✅ Role-based access control
- ✅ Password validation (min 6 chars)
- ✅ Email validation
- ✅ Input sanitization

**Keep secure:**
- Your admin password
- JWT tokens (stored in browser)
- Supabase credentials (server-side only)

---

## 💡 Pro Tips

1. **Test with Second Account**
   - Create a regular user account
   - Test membership code redemption
   - Verify premium content access

2. **Use Categories**
   - Tag books with genres
   - Organize stories by theme
   - Categorize products by type

3. **Batch Operations**
   - Generate multiple codes at once
   - Use bulk actions when available

4. **Mobile First**
   - Test on mobile devices
   - Ensure forms work on small screens

5. **Premium Content Strategy**
   - Mix free and premium stories
   - Use free content for marketing
   - Premium for loyal members

---

## 🐛 Troubleshooting

### **Can't access admin?**
- Check your role is set to "admin"
- Logout and login again
- Clear browser cache

### **Codes not working?**
- Verify code exists
- Check it's not already used
- Ensure user is logged in

### **Can't create content?**
- Verify you're logged in as admin
- Check for error messages in console
- Refresh the page

### **Stats not showing?**
- Create some content first
- Refresh the page
- Check browser console for errors

---

## 📞 Need Help?

1. Check browser console for errors (F12)
2. Review the full documentation:
   - `/README.md` - Complete overview
   - `/SETUP_INSTRUCTIONS.md` - Detailed setup
   - `/README_BACKEND.md` - API reference
3. Test API endpoints directly with curl
4. Check Supabase logs for server errors

---

## ✅ Quick Checklist

Before inviting users:

- [ ] Admin account created and verified
- [ ] Created at least one test book
- [ ] Written at least one test story (public and premium)
- [ ] Added at least one product
- [ ] Generated test membership code
- [ ] Tested code redemption
- [ ] Verified premium content is gated
- [ ] Tested on mobile device
- [ ] All links working correctly

---

## 🎉 You're Ready!

Your complete admin system is live and ready to use.

**Next steps:**
1. ✅ Create your first book
2. ✅ Write your first story
3. ✅ Generate membership codes
4. ✅ Invite your first users

Welcome to your author platform! 📚✨

---

**Built for: Anubhav Raval – The Alchemist of Stories**
