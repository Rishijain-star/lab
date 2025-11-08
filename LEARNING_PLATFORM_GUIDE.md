# Cloud Learning Platform - Complete Guide

## Overview

This is a comprehensive cloud learning platform built with React, TypeScript, and Tailwind CSS. It provides a secure, interactive environment for delivering educational content with multiple content types and access control features.

## Architecture

### Type System
All data types are defined in `/shared/api.ts`:

- **Course**: Top-level container for learning materials
- **Lab**: Collection of lessons under a course  
- **Lesson**: Container for content sections
- **ContentSection**: Individual pieces of content (text, code, images, videos, PDFs, audio, notes, challenges)
- **ContentProtection**: Access control and security settings for each section

### Mock Data
Sample courses, labs, and lessons are defined in `/shared/mockData.ts`:

1. **AWS Fundamentals** (course-aws-1)
   - EC2 Basics Lab
   - S3 Storage Lab

2. **Kubernetes Essentials** (course-k8s-1)
   - Pods Lab
   - Deployments Lab

3. **Azure Basics** (course-azure-1)
   - Virtual Machines Lab

## Key Features

### 1. Content Hierarchy
```
Course
├── Lab
│   ├── Lesson
│   │   ├── Text Section
│   │   ├── Code Section
│   │   ├── Image Section
│   │   ├── Video Section
│   │   ├── PDF Section
│   │   ├── Audio Section
│   │   ├── Note Section
│   │   └── Challenge Section
```

### 2. Content Types

#### Text Sections
- Formatted text with customizable fonts, sizes, and colors
- Copy protection available
- Support for highlighted text

#### Code Blocks
- Multiple language support (JavaScript, Python, Java, Bash, YAML, SQL)
- Syntax highlighting
- Copy-to-clipboard functionality (can be disabled)
- File name display

#### Images
- Architecture diagrams and visual aids
- Download protection
- Watermarking support
- Thumbnail generation

#### Videos
- YouTube embed support
- Download and fullscreen restrictions
- Watermarking overlay

#### PDFs
- Embedded PDF viewer
- Download prevention
- Watermarking overlay

#### Audio
- Audio player with controls
- Download disabled
- Duration display

#### Notes
- Styled note sections (info, warning, success, error)
- Emphasis on important points
- Always public (not lockable)

#### Challenges
- Hands-on coding exercises
- Sample input/output display
- Difficulty levels (easy, medium, hard)
- Challenge launcher button

### 3. Access Control

Each content section has protection settings:

```typescript
interface ContentProtection {
  allowCopy: boolean;           // Enable/disable copying
  allowDownload: boolean;       // Enable/disable downloads
  allowPrint: boolean;          // Enable/disable printing
  requiresPurchase: boolean;    // Requires subscription
  applyWatermark: boolean;      // Add dynamic watermark
  accessLevel: "public" | "locked" | "instructor-only";
}
```

### 4. Security Features

#### Content Security (`/client/lib/contentSecurity.ts`)

- **Copy Prevention**: Disables text selection and copy operations
- **Download Blocking**: Prevents right-click downloads and keyboard shortcuts (Ctrl+S)
- **Dynamic Watermarks**: Displays user name and date on protected content
- **Image Protection**: Blocks drag-and-drop and right-click on images
- **Video Protection**: Removes download options and fullscreen restrictions
- **Keyboard Shortcuts**: Disables Ctrl+C, Ctrl+X, Ctrl+A, F12 for locked content
- **Browser Cache Prevention**: Adds cache control headers

## Routes and Pages

### Public Routes
- `/` - Home page
- `/courses` - All courses listing
- `/courses/:courseId` - Course detail with labs
- `/labs/:labId` - Lab detail with lessons
- `/lessons/:lessonId` - Lesson view with content

### Writer/Admin Routes
- `/editor` - Content editor for creating lessons
- `/content` - Writer content management
- `/admin` - Admin panel
- `/approval` - Approval queue
- `/support` - Support panel

## Components

### ContentViewer (`/client/components/ContentViewer.tsx`)
Main component for displaying lesson content with protection applied:

```typescript
interface ContentViewerProps {
  section: ContentSection;
  userName?: string;
  userId?: string;
  isLocked?: boolean;
}
```

Features:
- Renders different content types
- Applies protection settings
- Shows locked content overlay
- Handles user interactions safely

### Pages

#### Courses Page
- Browse all available courses
- Filter by category and skill level
- Search functionality
- Course card with pricing and stats

#### CourseDetail Page
- Course overview and statistics
- All labs in the course
- Navigation to individual labs
- Sidebar with pricing and enrollment CTA

#### LabDetail Page
- Lab information and details
- All lessons with section preview
- Lock warnings for premium content
- Lesson navigation
- Progress tracking

#### LessonView Page
- Full lesson content display
- Content protection applied
- Previous/Next lesson navigation
- Lesson list in sidebar
- Progress indicator

#### ContentEditor Page
- Create new lessons with sections
- Add multiple content types
- Configure protection settings
- Drag-to-reorder sections
- Save drafts

## How to Use

### For Learners

1. **Browse Courses**
   - Visit `/courses` to see all courses
   - Filter by category or skill level
   - Click on a course to see details

2. **Explore Labs**
   - View all labs in a course
   - Check lesson count and estimated time
   - Look for lock indicators on premium content

3. **Learn from Lessons**
   - Open a lesson to see content
   - Navigate between lessons with Previous/Next buttons
   - Check progress in the sidebar
   - View all content sections

### For Content Writers

1. **Create Content**
   - Go to `/editor` to access the content editor
   - Fill in lesson information (title, description, time)
   - Add content sections one by one

2. **Add Different Content Types**
   - Click "Add Section"
   - Choose content type from dropdown
   - Fill in content (text, code, media URL, etc.)
   - Configure access control

3. **Configure Protection**
   - Check "Lock content" to require purchase
   - Enable/disable copy and download
   - Add watermarks for premium content
   - Set access level (public, locked, instructor-only)

4. **Save Lesson**
   - Click "Save Lesson" to store in localStorage
   - Lessons are saved with unique ID
   - Can be deployed to backend later

### For Admins

1. **Manage Users** (via `/admin`)
   - View all users
   - Assign roles
   - Manage permissions

2. **Manage Content**
   - Review submissions in approval queue
   - Approve or reject content
   - Manage course structure

## Backend Integration

The system is designed to work with a backend API. To integrate:

### 1. Replace Mock Data
Replace the mock data imports in pages:

```typescript
// Before
import { ALL_COURSES } from "@shared/mockData";

// After
const [courses, setCourses] = useState([]);
useEffect(() => {
  fetch('/api/courses')
    .then(r => r.json())
    .then(setCourses);
}, []);
```

### 2. Create API Endpoints
```
GET  /api/courses
GET  /api/courses/:id
GET  /api/labs/:id
GET  /api/lessons/:id
POST /api/lessons (create new lesson)
PUT  /api/lessons/:id (update lesson)
DELETE /api/lessons/:id (delete lesson)
```

### 3. User Access Control
Check user permissions before displaying locked content:

```typescript
const [hasAccess, setHasAccess] = useState(false);

useEffect(() => {
  fetch(`/api/user/access/${lessonId}`)
    .then(r => r.json())
    .then(data => setHasAccess(data.hasAccess));
}, [lessonId]);
```

### 4. Watermark Integration
Add user data to watermarks:

```typescript
useEffect(() => {
  if (currentUser) {
    addDynamicWatermark('section-1', currentUser.name, currentUser.id);
  }
}, [currentUser]);
```

## Data Model Example

```typescript
// Course Structure
{
  id: "course-aws-1",
  title: "AWS Fundamentals",
  category: "AWS",
  skillLevel: "beginner",
  price: 99.99,
  labs: [
    {
      id: "lab-aws-1-1",
      title: "EC2 Basics",
      lessons: [
        {
          id: "lesson-aws-1-1",
          title: "Introduction to EC2",
          sections: [
            {
              id: "section-1",
              type: "text",
              title: "What is EC2?",
              content: "...",
              protection: {
                allowCopy: true,
                accessLevel: "public"
              }
            },
            {
              id: "section-2",
              type: "code",
              title: "Launch Instance",
              code: { language: "bash", code: "..." },
              protection: {
                allowCopy: false,
                accessLevel: "locked"
              }
            }
          ]
        }
      ]
    }
  ]
}
```

## Security Considerations

### Frontend Security
- Content protection is applied on the client side
- For true security, implement server-side verification
- Don't rely solely on client-side protections for sensitive content

### Best Practices
1. Always verify user access on the backend
2. Use HTTPS for all requests
3. Implement token-based authentication
4. Log user access to content
5. Add CAPTCHA for sensitive operations

### Limitations
- Client-side protections can be bypassed by determined users
- Always implement backend verification
- Use for content protection, not security-critical operations

## Customization

### Add New Content Types
1. Update `ContentSectionType` in `/shared/api.ts`
2. Add rendering in `ContentViewer.tsx`
3. Add form fields in `ContentEditor.tsx`

### Modify Protection Settings
1. Update `ContentProtection` interface
2. Add UI controls in `ContentEditor.tsx`
3. Apply protection in `ContentViewer.tsx`

### Add New Courses
1. Create course data in `/shared/mockData.ts`
2. Add to `ALL_COURSES` array
3. Use in pages automatically

## Performance Tips

- Lazy load heavy media content
- Use image thumbnails for preview
- Implement infinite scroll for course listings
- Cache lesson data after viewing
- Optimize watermark rendering

## Troubleshooting

### Content Not Loading
- Check `/lessons/:lessonId` route parameters
- Verify lesson ID in mock data
- Check browser console for errors

### Protection Not Working
- Ensure element ID is correct in `setupCopyProtection()`
- Check for CSS conflicts with `user-select`
- Verify protection settings are not "public"

### Watermark Not Showing
- Check `addDynamicWatermark()` is called
- Verify z-index isn't hidden by other elements
- Check CSS opacity and color settings

## Future Enhancements

- [ ] Real-time collaboration for content editing
- [ ] Interactive code playgrounds
- [ ] Quiz and assessment system
- [ ] Certificate generation
- [ ] Learning path recommendations
- [ ] Video playback tracking
- [ ] Content versioning and rollback
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Mobile app integration
