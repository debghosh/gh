# The Golden Hues - Digital Portal System

A modular, responsive React-based portal system for The Golden Hues cafe, honoring Sudhin Dasgupta and Bengal's Golden Era.

## 🚀 Quick Start

1. Extract the ZIP file
2. Open `index.html` in your browser for the landing page
3. Click "Login" or navigate to `portals.html` for the portal system

**That's it!** No build process, no installation required.

---

## 📁 Project Structure

```
golden-hues-modular/
├── index.html                          # Landing page
├── portals.html                        # Portal system entry point
├── README.md                           # This file
├── css/
│   └── styles.css                      # All styles for landing page
├── js/
│   ├── main.js                         # Landing page JavaScript
│   ├── data.js                         # Sample data constants
│   ├── app.js                          # Main App component & routing
│   └── components/
│       ├── common.js                   # Shared components (Icon, StatCard, etc.)
│       ├── customer-portal.js          # Customer Portal (all components)
│       ├── admin-portal.js             # Admin Portal (all components)
│       ├── partner-portal.js           # Partner Portal (all components)
│       ├── performer-portal.js         # Performer Portal
│       ├── staff-portal.js             # Staff Portal
│       └── curator-portal.js           # Curator Portal
```

---

## 🎨 Portal System

### Six Portals:

1. **Customer Portal** (Amber) - For cafe visitors and loyalty members
2. **Admin Portal** (Blue) - Administrative dashboard and management
3. **Performer Portal** (Purple) - For artists and performers
4. **Staff Portal** (Green) - For cafe staff and employees
5. **Curator Portal** (Pink) - For exhibition curators and artists
6. **Partner Portal** (Indigo) - For suppliers and business partners

---

## 📱 Features

### Fully Responsive
- Mobile-first design approach
- Sliding sidebars on mobile (<768px)
- Touch-friendly interface
- Responsive grids and typography

### Modular Architecture
- Each portal in its own file (100-500 lines)
- Shared components in common.js
- Easy to maintain and extend
- Clear separation of concerns

### No Build Process Required
- Uses React from CDN
- Babel standalone for JSX
- Tailwind CSS from CDN
- Just open HTML files in browser

---

## 🔧 How It Works

### Script Loading Order

The `portals.html` file loads scripts in this specific order:

```html
1. React & Dependencies (CDN)
2. js/data.js (Sample data)
3. js/components/common.js (Shared components)
4. js/components/customer-portal.js
5. js/components/admin-portal.js
6. js/components/partner-portal.js
7. js/components/performer-portal.js
8. js/components/staff-portal.js
9. js/components/curator-portal.js
10. js/app.js (Main App & ReactDOM.render)
```

**Important:** This order must be maintained! Components depend on shared components being loaded first.

---

## 🛠️ Customization Guide

### Adding a New Component

1. **To Customer Portal:**
   - Open `js/components/customer-portal.js`
   - Add your component function
   - Update the `CustomerPortal` component to route to it

2. **To Admin Portal:**
   - Open `js/components/admin-portal.js`
   - Add your component function
   - Update the `AdminPortal` component's tab routing

3. **New Shared Component:**
   - Add to `js/components/common.js`
   - It will be available to all portals

### Changing Colors

Each portal has a color scheme:
- Customer: `bg-amber-500` / `bg-amber-100`
- Admin: `bg-blue-500` / `bg-blue-100`
- Performer: `bg-purple-500` / `bg-purple-100`
- Staff: `bg-green-500` / `bg-green-100`
- Curator: `bg-pink-500` / `bg-pink-100`
- Partner: `bg-indigo-500` / `bg-indigo-100`

Search and replace the color classes in the respective portal file.

### Adding Sample Data

Edit `js/data.js`:

```javascript
const SAMPLE_DATA = {
    customer: {
        // Add your data here
    },
    stats: {
        // Add your stats here
    }
};
```

---

## 📊 Current Implementation Status

### Fully Implemented Portals:

**Customer Portal** (50% complete):
- ✅ Dashboard - Stats, activities, bookings, achievements
- ⚠️ Earn Points - Placeholder
- ✅ Rewards - Full reward redemption interface
- ⚠️ Book Spaces - Placeholder
- ✅ Events - Event listings and featured events
- ✅ Quizzes - Daily quiz with streak tracking
- ⚠️ Gallery - Placeholder
- ⚠️ Profile - Placeholder

**Admin Portal** (11% complete):
- ✅ Overview - Full dashboard with stats, occupancy, actions
- ⚠️ Other tabs - Placeholders

**Partner Portal** (62% complete):
- ✅ Dashboard - Stats, orders, quick actions
- ✅ Orders & Supplies - Full order management
- ✅ Invoices - Invoice stats and management
- ⚠️ Contracts - Placeholder
- ⚠️ Performance - Placeholder
- ⚠️ Communications - Placeholder
- ✅ Opportunities - Business opportunity cards
- ✅ Profile - Full company profile

**Other Portals:**
- Performer, Staff, Curator - Use generic template (all placeholders)

---

## 🚦 Extending the System

### To Add Content to a Placeholder Tab:

1. **Locate the portal file** (e.g., `js/components/customer-portal.js`)

2. **Find the placeholder function**:
```javascript
function EarnPoints({ isMobile }) {
    return <PlaceholderPage title="Earn Points" description="..." isMobile={isMobile} />;
}
```

3. **Replace with your implementation**:
```javascript
function EarnPoints({ isMobile }) {
    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl md:text-4xl font-bold mb-8">Earn Points</h1>
            {/* Your content here */}
        </div>
    );
}
```

4. **Refresh the browser** - Changes appear immediately!

---

## 📱 Responsive Breakpoints

```css
Mobile: < 768px
Tablet: 768px - 1024px
Desktop: > 1024px
```

Use Tailwind responsive classes:
- `md:` for tablet and up (768px+)
- `lg:` for desktop (1024px+)

Example:
```jsx
<div className="text-sm md:text-base lg:text-lg">
    Responsive text size
</div>
```

---

## 🐛 Troubleshooting

### Portal not showing/White screen
- Check browser console for JavaScript errors
- Verify all script files are loading (Network tab)
- Ensure scripts are in correct order in portals.html

### Components not working
- Make sure `common.js` loads before portal files
- Check that `SAMPLE_DATA` is defined (in data.js)
- Verify React hooks (`useState`, `useEffect`) are available

### Styles not applying
- Tailwind CSS must load from CDN
- Check internet connection
- Inline styles in portals.html should be present

### Mobile sidebar not working
- CSS in `<style>` tag must be present
- Mobile overlay class should exist
- JavaScript for sidebar toggle should be in portal components

---

## 🎯 Best Practices

1. **Keep Files Small**: Each portal file should stay under 500 lines
2. **Use Shared Components**: Add reusable components to common.js
3. **Follow Naming Conventions**: Component functions use PascalCase
4. **Maintain Responsive Design**: Always test on mobile sizes
5. **Comment Your Code**: Especially for complex logic
6. **Test Cross-Browser**: Works best in Chrome, Firefox, Safari, Edge

---

## 🔒 Security Note

This is a frontend-only demonstration. For production:
- Add proper authentication
- Implement backend API
- Secure sensitive data
- Add CSRF protection
- Use environment variables

---

## 📝 Future Enhancements

Suggested improvements:
- Complete all placeholder tabs
- Add real data integration
- Implement user authentication
- Add booking calendar system
- Create photo upload gallery
- Build reporting dashboards
- Add export functionality
- Create mobile app version

---

## 💡 Tips for Development

### Quick Edit Cycle:
1. Edit a portal file (e.g., `customer-portal.js`)
2. Save the file
3. Refresh browser (F5)
4. See changes immediately!

### Finding Components:
- All customer components: `customer-portal.js`
- All admin components: `admin-portal.js`
- Shared components: `common.js`
- Main routing: `app.js`

### Adding Icons:
Icons are emojis defined in `common.js`:
```javascript
const icons = {
    home: "🏠", user: "👤", coffee: "☕", // Add more here
};
```

---

## 📧 Support

For questions or issues:
1. Check this README first
2. Review component code comments
3. Check browser console for errors
4. Verify file structure matches above

---

## ⭐ Credits

**The Golden Hues** - A tribute to Bengal's Golden Era
Honoring Sudhin Dasgupta and legendary composers

Built with:
- React 18
- Tailwind CSS
- Babel Standalone
- ❤️ and ☕

---

## 📄 License

This is a demonstration project for The Golden Hues cafe system.

---

**Version:** 1.0  
**Last Updated:** November 2025  
**Status:** Modular Architecture Implemented ✅
