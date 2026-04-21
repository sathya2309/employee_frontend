# Employee Management App — Angular

A full CRUD Employee Management Table built with Angular 20, Reactive Forms, RxJS, and Angular Material.

## Features
- ✅ List employees with search (debounced), sorting, and pagination
- ✅ Add employee with Reactive Form validation
- ✅ Edit employee with pre-filled form (shared component)
- ✅ Delete with confirmation prompt
- ✅ Loading spinners on all async actions
- ✅ Toast notifications (ngx-toastr) for all CRUD outcomes
- ✅ JWT-based login with auth guard
- ✅ Empty state and error state handling

## Tech Stack
- Angular 20 (standalone components)
- Angular Material (Paginator, Progress Spinner)
- RxJS (`debounceTime` for search)
- ngx-toastr for notifications
- Node.js / Express backend (localhost:3000)

## Setup

### Prerequisites
- Node.js ≥ 18
- Angular CLI: `npm install -g @angular/cli`

### Install & Run
```bash
npm install
ng serve
```

App runs at **http://localhost:4200**

> Make sure your backend API is running at `http://localhost:3000`

## API Endpoints Expected
| Method | Endpoint              | Description         |
|--------|-----------------------|---------------------|
| POST   | /login                | Login → returns JWT |
| GET    | /employees            | List with pagination, search, sort |
| POST   | /employees            | Add employee        |
| PUT    | /employees/:id        | Update employee     |
| DELETE | /employees/:id        | Delete employee     |
| GET    | /employees/:id        | Get single employee |

## Improvements Made (v2)
- Removed all `debugger` statements from production code
- Removed unused FormGroup/FormBuilder code from EmployeeList component
- Replaced plain "Loading..." text with animated CSS spinner in table
- Fixed overly broad `div` CSS selector that broke paginator layout
- Added Back button on form page
- `markAllAsTouched()` on invalid submit — shows all validation errors at once
- Consistent dark gradient theme across all pages
- Role displayed as styled badge pill
- Improved empty state with icon and description
- Accessible input labels on all forms
