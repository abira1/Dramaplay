# Firebase Service API Reference

Complete documentation of all Firebase service functions available for DramaPlay Admin Panel.

## Table of Contents
1. [Content Management](#content-management)
2. [Ad Placement Management](#ad-placement-management)
3. [Admin User Management](#admin-user-management)
4. [Types & Interfaces](#types--interfaces)
5. [Error Handling](#error-handling)
6. [Usage Examples](#usage-examples)

---

## Content Management

### `addContentToFirebase(content, createdBy?)`

**Description:** Add new movie/series content to Firebase Realtime Database

**Parameters:**
```typescript
content: Omit<ContentItem, 'id'> // Content object without ID
createdBy?: string               // Admin email (default: 'admin')
```

**Returns:**
```typescript
Promise<string> // Generated content ID
```

**Example:**
```typescript
const newContent = {
  title: 'Avatar 2',
  year: 2022,
  rating: 8.3,
  type: 'Movie',
  poster: 'https://...',
  banner: 'https://...',
  country: 'USA',
  genres: ['Sci-Fi', 'Action'],
  description: 'Sci-fi action movie',
  videoUrl: '',
  views: 0
};

try {
  const contentId = await addContentToFirebase(
    newContent, 
    'admin@example.com'
  );
  console.log('Created:', contentId);
} catch (error) {
  console.error('Failed:', error.message);
}
```

**Error Handling:**
- Throws if content is incomplete
- Throws if Firebase connection fails
- Check console for detailed error logs

---

### `getAllContentsFromFirebase()`

**Description:** Fetch all content items from Firebase (one-time call)

**Parameters:** None

**Returns:**
```typescript
Promise<FirebaseContentItem[]> // Array of all content
```

**Example:**
```typescript
try {
  const allContent = await getAllContentsFromFirebase();
  console.log(`Found ${allContent.length} items`);
  
  // Filter by type
  const movies = allContent.filter(c => c.type === 'Movie');
  const series = allContent.filter(c => c.type === 'Series');
} catch (error) {
  console.error('Failed to fetch:', error.message);
}
```

**Performance Note:**
- Use `listenToContents()` for real-time updates instead
- This is for one-time bulk operations

---

### `getContentFromFirebase(contentId)`

**Description:** Get a single content item by ID

**Parameters:**
```typescript
contentId: string // Unique content identifier
```

**Returns:**
```typescript
Promise<FirebaseContentItem | null>
```

**Example:**
```typescript
const contentId = '1711000123_abc123def45';

try {
  const content = await getContentFromFirebase(contentId);
  if (content) {
    console.log('Title:', content.title);
  } else {
    console.log('Content not found');
  }
} catch (error) {
  console.error('Error:', error.message);
}
```

---

### `updateContentInFirebase(contentId, updates)`

**Description:** Update existing content with partial data

**Parameters:**
```typescript
contentId: string
updates: Partial<Omit<FirebaseContentItem, 'id' | 'createdAt' | 'createdBy'>>
```

**Returns:**
```typescript
Promise<void>
```

**Example:**
```typescript
try {
  await updateContentInFirebase(contentId, {
    rating: 8.7,
    views: 1500,
    description: 'Updated description'
  });
  console.log('Updated successfully');
} catch (error) {
  console.error('Update failed:', error.message);
}
```

**Note:** `updatedAt` is automatically set to current timestamp

---

### `deleteContentFromFirebase(contentId)`

**Description:** Permanently delete content from Firebase

**Parameters:**
```typescript
contentId: string // Content to delete
```

**Returns:**
```typescript
Promise<void>
```

**Example:**
```typescript
try {
  await deleteContentFromFirebase(contentId);
  console.log('Deleted successfully');
} catch (error) {
  console.error('Delete failed:', error.message);
}
```

**Warning:** This action cannot be undone. Content is permanently removed.

---

### `listenToContents(callback, onError?)`

**Description:** Set up real-time listener for content updates

**This is the recommended way to keep UI in sync with Firebase.**

**Parameters:**
```typescript
callback: (contents: FirebaseContentItem[]) => void
onError?: (error: Error) => void
```

**Returns:**
```typescript
() => void // Unsubscribe function - call to stop listening
```

**Example:**
```typescript
// Set up listener
const unsubscribe = listenToContents(
  (contents) => {
    console.log(`${contents.length} items in database`);
    // Update UI
    setMovies(contents);
  },
  (error) => {
    console.error('Listener error:', error.message);
  }
);

// Later, when component unmounts:
// Call unsubscribe() to stop listening
unsubscribe();
```

**React Example:**
```typescript
useEffect(() => {
  const unsubscribe = listenToContents(
    (contents) => setMovies(contents),
    (error) => setError(error.message)
  );
  
  return () => unsubscribe(); // Cleanup
}, []);
```

**Performance:**
- Automatically syncs when ANY data changes
- Updates delivered instantly across all clients
- Minimal bandwidth usage
- Handles disconnections gracefully

---

## Ad Placement Management

### `addAdPlacementToFirebase(placement)`

**Description:** Create new ad placement configuration

**Parameters:**
```typescript
placement: Omit<AdPlacementFirebase, 'id' | 'createdAt' | 'updatedAt'>
```

**Example:**
```typescript
const newAd = {
  name: 'Homepage Banner',
  provider: 'adsterra',
  scriptCode: '<script src="..."></script>',
  location: 'homepage-top',
  isActive: true,
  impressions: 0,
  clicks: 0
};

try {
  const placementId = await addAdPlacementToFirebase(newAd);
  console.log('Ad created:', placementId);
} catch (error) {
  console.error('Failed:', error.message);
}
```

---

### `getAllAdPlacementsFromFirebase()`

**Description:** Fetch all ad placements

**Returns:**
```typescript
Promise<AdPlacementFirebase[]>
```

**Example:**
```typescript
const placements = await getAllAdPlacementsFromFirebase();
const activeAds = placements.filter(p => p.isActive);
```

---

### `updateAdPlacementInFirebase(placementId, updates)`

**Description:** Update ad placement settings

**Parameters:**
```typescript
placementId: string
updates: Partial<Omit<AdPlacementFirebase, 'id' | 'createdAt'>>
```

**Example:**
```typescript
await updateAdPlacementInFirebase(placementId, {
  isActive: false,
  impressions: 1000
});
```

---

### `deleteAdPlacementFromFirebase(placementId)`

**Description:** Remove ad placement

**Example:**
```typescript
await deleteAdPlacementFromFirebase(placementId);
```

---

### `listenToAdPlacements(callback, onError?)`

**Description:** Real-time sync for ad placements

**Example:**
```typescript
const unsubscribe = listenToAdPlacements(
  (placements) => setAds(placements),
  (error) => console.error(error)
);
```

---

## Admin User Management

### `addAdminUserToFirebase(email, addedBy, role?)`

**Description:** Add new admin user to system

**Parameters:**
```typescript
email: string                      // Admin email
addedBy: string                    // Email of admin who added this user
role?: 'admin' | 'super_admin'    // User role (default: 'admin')
```

**Example:**
```typescript
try {
  await addAdminUserToFirebase(
    'newadmin@example.com',
    'admin@example.com',
    'admin'
  );
  console.log('Admin user created');
} catch (error) {
  console.error('Failed:', error.message);
}
```

---

### `getAllAdminUsersFromFirebase()`

**Description:** Fetch all admin users

**Returns:**
```typescript
Promise<AdminUserFirebase[]>
```

---

### `removeAdminUserFromFirebase(email)`

**Description:** Revoke admin access

**Parameters:**
```typescript
email: string // Admin email to remove
```

---

### `listenToAdminUsers(callback, onError?)`

**Description:** Real-time admin user sync

**Example:**
```typescript
listenToAdminUsers(
  (admins) => console.log(`${admins.length} admins`),
  (error) => console.error(error)
);
```

---

## Types & Interfaces

### FirebaseContentItem

```typescript
interface FirebaseContentItem extends ContentItem {
  id: string;                    // Unique identifier
  createdAt: number;             // Creation timestamp
  updatedAt: number;             // Last update timestamp
  createdBy?: string;            // Admin email who created it
}
```

### AdPlacementFirebase

```typescript
interface AdPlacementFirebase {
  id: string;
  name: string;
  provider: 'adsterra' | 'custom' | 'starlink';
  scriptCode: string;
  location: 'homepage-top' | 'homepage-between' | 'player-pre' | 
            'player-sidebar' | 'footer' | 'sidebar';
  isActive: boolean;
  impressions: number;
  clicks: number;
  createdAt: number;
  updatedAt: number;
}
```

### AdminUserFirebase

```typescript
interface AdminUserFirebase {
  email: string;
  addedAt: number;
  addedBy: string;
  role: 'admin' | 'super_admin';
}
```

---

## Error Handling

All functions throw errors with descriptive messages.

### Common Errors

```typescript
// Network error
"Error adding content: Failed to connect to Firebase"

// Invalid data
"Error adding content: Missing required fields"

// Authentication error
"Error adding content: Permission denied"

// Listener setup error
"Failed to set up listener: Invalid reference"
```

### Best Practices

```typescript
try {
  const result = await addContentToFirebase(content);
  console.log('Success:', result);
} catch (error) {
  // Always check error type
  if (error instanceof Error) {
    console.error('Operation failed:', error.message);
    // Show user-friendly message
    setError(error.message);
  } else {
    console.error('Unknown error:', error);
    setError('An unexpected error occurred');
  }
}
```

---

## Usage Examples

### Example 1: Complete Add Content Flow

```typescript
async function addNewMovie() {
  try {
    setIsLoading(true);
    
    const movieData = {
      title: userInput.title,
      year: parseInt(userInput.year),
      rating: parseFloat(userInput.rating),
      type: 'Movie',
      poster: userInput.posterUrl,
      banner: userInput.posterUrl,
      country: userInput.country,
      genres: selectedGenres,
      description: userInput.description,
      videoUrl: '',
      views: 0,
      embedUrl: userInput.embedUrl,
      serverUrls: userInput.servers.filter(Boolean)
    };
    
    const contentId = await addContentToFirebase(
      movieData,
      currentUserEmail
    );
    
    showSuccess(`Movie added! ID: ${contentId}`);
    resetForm();
  } catch (error) {
    showError(error.message);
  } finally {
    setIsLoading(false);
  }
}
```

### Example 2: Real-time Content List

```typescript
function ContentDashboard() {
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = listenToContents(
      (newContents) => {
        setContents(newContents);
        setLoading(false);
      },
      (error) => {
        console.error('Failed to load:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h2>{contents.length} Items</h2>
      {contents.map(content => (
        <ContentCard key={content.id} content={content} />
      ))}
    </div>
  );
}
```

### Example 3: Delete with Confirmation

```typescript
async function handleDeleteContent(contentId, title) {
  const confirmed = window.confirm(
    `Delete "${title}"? This cannot be undone.`
  );

  if (!confirmed) return;

  try {
    await deleteContentFromFirebase(contentId);
    showSuccess('Content deleted');
    // List will auto-update via listener
  } catch (error) {
    showError(`Failed to delete: ${error.message}`);
  }
}
```

### Example 4: Batch Update

```typescript
async function updateMultipleContents(contentIds, updates) {
  const results = {
    success: [],
    failed: []
  };

  for (const id of contentIds) {
    try {
      await updateContentInFirebase(id, updates);
      results.success.push(id);
    } catch (error) {
      results.failed.push({ id, error: error.message });
    }
  }

  return results;
}
```

---

## Best Practices

1. **Always Unsubscribe:**
   ```typescript
   const unsubscribe = listenToContents(...);
   return () => unsubscribe(); // React cleanup
   ```

2. **Handle Errors Gracefully:**
   - Always use try-catch
   - Show user-friendly messages
   - Log detailed errors to console

3. **Validate Data:**
   - Check required fields before posting
   - Sanitize user inputs
   - Validate data types

4. **Use Real-time Listeners:**
   - Prefer `listenToContents()` over `getAllContentsFromFirebase()`
   - Listeners auto-sync across tabs
   - Better performance with many items

5. **Optimize Re-renders:**
   - Memoize callbacks
   - Split listeners into separate hooks
   - Update only changed fields

---

**Last Updated:** March 20, 2026
**API Version:** 1.0.0
**Firebase SDK:** ^12.10.0
