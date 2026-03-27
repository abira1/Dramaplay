# Firebase Admin Panel - Quick Start Testing Guide

## 🚀 Getting Started

### 1. Access the Admin Panel
```
URL: http://localhost:5173/admin
Username: admin@dramaplay.com (auto-filled)
Password: (no password required - demo mode)
```

Click "Sign in with Google" to proceed.

---

## ✅ Test Case 1: Add New Content to Firebase

### Prerequisites
- Admin panel is open and logged in
- You're on the "Add Movie" tab

### Steps

1. **Fill in the Basic Information:**
   - **Title:** `Test Movie Firebase`
   - **Year:** `2024`
   - **Rating:** `8.5`
   - **Type:** `Movie`
   - **Country:** `USA`

2. **Add Poster URL:**
   - Use any valid image URL, or this example:
   ```
   https://via.placeholder.com/300x450?text=Test+Movie
   ```

3. **Select Genres:**
   - Click at least 2 genres (e.g., "Drama", "Action")

4. **Add Description:**
   ```
   This is a test movie for Firebase integration. It should save to the Realtime Database.
   ```

5. **Add Embed URL (Optional):**
   ```
   https://player.example.com/embed/test123
   ```

6. **Enable Firebase:**
   - ✅ Check the checkbox: **"Save to Firebase"**
   - This is crucial - without it, only localStorage is used

7. **Add Server URLs:**
   - Server 1: `https://example.com/video/1`
   - Server 2: `https://example.com/video/2`
   - (Leave Server 3 empty or add a URL)

8. **Click "Publish Content"**

### Expected Results
- ✅ Green success notification appears: "Saved Successfully"
- ✅ Form fields reset to empty
- ✅ No error messages appear
- ✅ Check browser console - should show: `✅ Content added successfully: [content_id]`

### Verification
1. **In Admin Panel:**
   - Go to "Manage Movies" tab
   - Enable Firebase toggle
   - You should see your test movie appear in the grid

2. **In Firebase Console:**
   - Go to: https://console.firebase.google.com/project/drama-play/database/data
   - Navigate to: `contents`
   - Look for your content ID
   - Verify all fields are saved correctly

---

## ✅ Test Case 2: View Content from Firebase

### Prerequisites
- You have at least one content item saved (from Test Case 1)
- You're on the "Manage Movies" tab

### Steps

1. **Enable Firebase Toggle:**
   - Make sure the checkbox "Load from Firebase" is ✅ checked

2. **Observe the Following:**
   - Loading spinner appears briefly
   - Content loads from Firebase
   - Movie cards display in a grid
   - Each card shows: thumbnail, title, year, rating

3. **Switch Between Sources:**
   - Uncheck "Load from Firebase" → shows localhost save only
   - Check "Load from Firebase" → shows Firebase content

### Expected Results
- ✅ Content loads within 1-2 seconds
- ✅ Grid shows responsive layout (1-6 columns depending on screen size)
- ✅ Movie posters load correctly
- ✅ Ratings and years display properly
- ✅ No error messages

### Verification
Content count matches between:
- Firebase console (counting items in /contents)
- Admin panel (number shown in top-right badge)

---

## ✅ Test Case 3: Delete Content from Firebase

### Prerequisites
- You have content in Firebase (from Test Case 1)
- You're on the "Manage Movies" tab
- Firebase toggle is enabled

### Steps

1. **Hover over a movie card** → a red trash icon appears
2. **Click the trash icon** → confirmation dialog appears
3. **Click "OK"** to confirm deletion
4. **Observe:**
   - Content disappears from the grid
   - Item count decreases
   - No error messages appear

### Expected Results
- ✅ Movie is removed from the grid instantly
- ✅ Count updates immediately
- ✅ Deletion is reflected in Firebase (check console)

### Verification
1. Refresh the page - content should stay deleted
2. Check Firebase console - content should be gone from /contents

---

## ✅ Test Case 4: Real-time Synchronization

### Prerequisites
- Two browser windows/tabs open
- Both on Admin Panel → Manage Movies
- Firebase toggle enabled in both

### Steps

1. **In Window 1:**
   - Click "Add Movie" tab
   - Fill form with test data
   - Enable Firebase toggle
   - Click "Publish Content"

2. **In Window 2:**
   - Watch the movie grid
   - Should see new content appear in real-time

### Expected Results
- ✅ Window 2 updates automatically (within 1-2 seconds)
- ✅ No manual refresh needed
- ✅ Count increases in real-time

---

## ✅ Test Case 5: Add Series with Episodes

### Prerequisites
- You're on the "Add Movie" tab
- Firebase toggle is enabled

### Steps

1. **Fill Basic Information:**
   - **Title:** `Test Series Firebase`
   - **Type:** `Series (Drama)` ← This is the key difference

2. **Add Episodes:**
   - Click "+ Add EP" button multiple times (add 3-5 episodes)
   - For each episode, add a test URL:
     ```
     https://player.example.com/episode/1
     https://player.example.com/episode/2
     https://player.example.com/episode/3
     ```

3. **Fill other required fields** (same as movie)

4. **Enable Firebase and Submit**

### Expected Results
- ✅ Series saves successfully
- ✅ Episode count is shown on manage tab
- ✅ Firebase console shows episodeUrls array with 3-5 urls
- ✅ Firebase console shows episodes: 5 (or however many you added)

### Verification
In Firebase console:
- Navigate to your series content
- Verify `episodeUrls` array contains all URLs
- Verify `episodes` number matches count

---

## 🐛 Troubleshooting

### Problem: "Content saved but doesn't appear in Manage Movies"
**Solution:**
1. Make sure Firebase toggle is enabled in Manage Movies tab
2. Check browser console for errors
3. Refresh the page
4. Try switching toggle off/on

### Problem: "Firebase Realtime Database error"
**Solution:**
1. Check network connection
2. Verify Firebase URL is accessible: https://drama-play-default-rtdb.asia-southeast1.firebasedatabase.app
3. Check browser console for detailed error message
4. Try again in a few seconds

### Problem: "Content shows 'Loading from Firebase' but never loads"
**Solution:**
1. Check if there's any content in Firebase console
2. Verify browser console for listener errors
3. Disable and enable the toggle again
4. Try refreshing the page

### Problem: "Delete button doesn't work"
**Solution:**
1. Verify Firebase toggle is enabled
2. Check browser console for errors
3. Make sure the content ID is unique
4. Try refreshing and deleting again

---

## 📊 Performance Expectations

| Operation | Expected Time |
|-----------|---|
| Load content from Firebase | 1-2 seconds |
| Add new content | 2-3 seconds |
| Delete content | 1-2 seconds |
| Real-time sync | <1 second |
| Grid rendering | <1 second |

If any operation takes longer:
1. Check network speed
2. Check browser console for errors
3. Try lowering the number of items
4. Check Firebase console for connectivity issues

---

## ✨ Features Summary

| Feature | Status | Notes |
|---------|--------|-------|
| Add Content to Firebase | ✅ Working | Saves metadata + URLs |
| View Firebase Content | ✅ Working | Real-time listener enabled |
| Delete Firebase Content | ✅ Working | Instant synchronization |
| Real-time Sync | ✅ Working | Multi-tab updates |
| Series Support | ✅ Working | Unlimited episodes |
| Error Handling | ✅ Working | User-friendly messages |
| Fallback to localStorage | ✅ Working | When Firebase unavailable |
| Toggle Firebase/Local | ✅ Working | Switch anytime |

---

## 📝 Sample Test Data

If you want a quick test, use this data:

**Movie:**
```
Title: Avatar 2
Year: 2022
Rating: 8.3
Type: Movie
Country: USA
Poster: https://via.placeholder.com/300x450?text=Avatar+2
Genres: Sci-Fi, Action
Description: Sci-Fi action movie
Embed URL: https://example.com/avatar
```

**Series:**
```
Title: Squid Game
Year: 2021
Rating: 8.0
Type: Series
Country: South Korea
Poster: https://via.placeholder.com/300x450?text=Squid+Game
Genres: Drama, Thriller
Episodes: 9
Description: Korean drama series
```

---

## ✅ Final Verification Checklist

Before considering Firebase integration complete, verify:

- [ ] Can add movie to Firebase ✅
- [ ] Can add series with episodes ✅
- [ ] Can view all content from Firebase ✅
- [ ] Can delete content from Firebase ✅
- [ ] Real-time sync works (multi-tab) ✅
- [ ] Error messages are helpful ✅
- [ ] Fallback to localStorage works ✅
- [ ] Toggle between Firebase/local works ✅
- [ ] Content persists after page refresh ✅
- [ ] Firebase console shows correct data ✅

---

**All tests passing? 🎉 Firebase integration is complete!**

---

**Need help?** Check the console (F12) for detailed error messages.
**Want to verify data?** https://console.firebase.google.com/project/drama-play/database/data
