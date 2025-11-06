# Career Portal - Clean Code Structure

## 📁 New Folder Structure

```
client/src/
├── api/
│   └── axiosInstance.ts
├── components/
│   └── ui/                       # Reusable UI components
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── table.tsx
│       └── textarea.tsx
├── contexts/
│   ├── AuthContext.tsx
│   └── JobContext.tsx
├── pages/
│   ├── admin/
│   │   ├── components/            # Shared admin components
│   │   ├── dashboard/
│   │   │   ├── Dashboard.tsx
│   │   │   └── components/
│   │   │       └── DashboardHeader.tsx
│   │   ├── jobs/
│   │   │   ├── JobListPage.tsx
│   │   │   ├── CreateEditJobPage.tsx (to be moved)
│   │   │   ├── ViewApplicantsPage.tsx (to be moved)
│   │   │   └── components/
│   │   │       ├── JobCard.tsx
│   │   │       ├── JobListHeader.tsx
│   │   │       ├── JobListPagination.tsx
│   │   │       ├── EmptyJobList.tsx
│   │   │       ├── ApplicantCard.tsx (to be created)
│   │   │       ├── JobInfoHeader.tsx (to be created)
│   │   │       └── JobForm.tsx (to be created)
│   │   └── index.ts              # Barrel export
│   ├── user/
│   │   ├── components/           # Shared user components
│   │   ├── jobs/
│   │   │   ├── UserJobPortal.tsx (to be moved)
│   │   │   ├── ApplicationFormPage.tsx (to be moved)
│   │   │   └── components/
│   │   │       ├── JobListings.tsx (moved from components/user)
│   │   │       ├── JobCard.tsx
│   │   │       ├── ApplicationForm.tsx (moved from components/user)
│   │   │       └── JobSearchBar.tsx (to be created)
│   │   └── index.ts
│   └── auth/
│       ├── login/
│       │   ├── LoginPage.tsx (to be moved)
│       │   └── components/
│       └── index.ts
├── styles/
│   └── globals.css
├── utils/
│   └── cn.ts
├── App.tsx
└── main.tsx
```

## 🎯 Key Principles

### 1. **Component Co-location**
- Components are placed close to where they're used
- Each feature has its own folder with its components

### 2. **Clear Separation of Concerns**
- **pages/**: Top-level routes and page components
- **components/**: Reusable UI components and feature-specific components
- **contexts/**: Global state management
- **utils/**: Helper functions and utilities

### 3. **Component Hierarchy**
```
Page Component (Container)
  ├── Layout Components
  ├── Feature Components
  │   └── Sub-components (specific to that feature)
  └── UI Components (reusable)
```

## 📝 Naming Conventions

### Files
- **Components**: PascalCase (e.g., `JobCard.tsx`)
- **Pages**: PascalCase with descriptive suffix (e.g., `Dashboard.tsx`, `LoginPage.tsx`)
- **Utilities**: camelCase (e.g., `cn.ts`, `formatDate.ts`)
- **Contexts**: PascalCase with "Context" suffix (e.g., `AuthContext.tsx`)

### Folders
- **lowercase with hyphens** for multi-word (not needed in this project)
- **camelCase** for single-word feature folders

## 🔄 Migration Status

### ✅ Completed
1. **Admin Dashboard Structure**
   - ✅ Created `pages/admin/dashboard/Dashboard.tsx`
   - ✅ Created `pages/admin/dashboard/components/DashboardHeader.tsx`
   
2. **Admin Jobs Structure**
   - ✅ Created `pages/admin/jobs/JobListPage.tsx`
   - ✅ Created `pages/admin/jobs/components/JobCard.tsx`
   - ✅ Created `pages/admin/jobs/components/JobListHeader.tsx`
   - ✅ Created `pages/admin/jobs/components/JobListPagination.tsx`
   - ✅ Created `pages/admin/jobs/components/EmptyJobList.tsx`

### 🔄 To Do
1. **Admin Jobs - Remaining Pages**
   - ⏳ Move `CreateEditJobPage.tsx` → `pages/admin/jobs/CreateEditJobPage.tsx`
   - ⏳ Extract form components → `pages/admin/jobs/components/JobForm.tsx`
   - ⏳ Move `ViewApplicantsPage.tsx` → `pages/admin/jobs/ViewApplicantsPage.tsx`
   - ⏳ Extract applicant card → `pages/admin/jobs/components/ApplicantCard.tsx`
   - ⏳ Extract job info header → `pages/admin/jobs/components/JobInfoHeader.tsx`

2. **User Jobs Structure**
   - ⏳ Move `UserJobPortal.tsx` → `pages/user/jobs/UserJobPortal.tsx`
   - ⏳ Move `JobListings.tsx` → `pages/user/jobs/components/JobListings.tsx`
   - ⏳ Extract job card → `pages/user/jobs/components/JobCard.tsx`
   - ⏳ Extract search bar → `pages/user/jobs/components/JobSearchBar.tsx`
   - ⏳ Move `ApplicationForm.tsx` → `pages/user/jobs/components/ApplicationForm.tsx`

3. **Auth Pages**
   - ⏳ Move `LoginPage.tsx` → `pages/auth/login/LoginPage.tsx`
   - ⏳ Extract login form → `pages/auth/login/components/LoginForm.tsx`

4. **Cleanup**
   - ⏳ Remove old component files
   - ⏳ Update all imports across the application
   - ⏳ Create barrel exports (index.ts files)

## 🚀 Benefits of This Structure

1. **Scalability**: Easy to add new features without cluttering existing structure
2. **Maintainability**: Components are logically grouped and easy to find
3. **Reusability**: Clear separation between reusable and feature-specific components
4. **Collaboration**: Team members can work on different features without conflicts
5. **Testing**: Easier to write unit tests for isolated components

## 📦 Component Breakdown Examples

### Admin Job List Page
```
JobListPage.tsx (Container)
├── JobListHeader.tsx (Header with actions)
├── EmptyJobList.tsx (Empty state)
├── JobCard.tsx (Individual job item)
│   └── Job badges, actions, status
└── JobListPagination.tsx (Pagination controls)
```

### User Job Portal
```
UserJobPortal.tsx (Container)
├── DashboardHeader.tsx
└── JobListings.tsx
    ├── JobSearchBar.tsx
    ├── JobCard.tsx
    └── LoadMoreButton.tsx
```

## 🔗 Import Path Updates

All imports now use TypeScript path aliases:
- `@components/`: Maps to `src/components/`
- `@pages/`: Maps to `src/pages/`
- `@contexts/`: Maps to `src/contexts/`
- `@api/`: Maps to `src/api/`
- `@utils/`: Maps to `src/utils/`

## 📚 Next Steps

1. Continue migrating remaining pages
2. Extract more granular components from large pages
3. Add index.ts barrel exports for cleaner imports
4. Update App.tsx routing to use new page locations
5. Delete old component files after migration complete
