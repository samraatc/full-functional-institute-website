# API Documentation
**Project:** DCC Infotech — MERN Stack Rebuild  
**Base URL:** `https://api.dccinfotech.com/api`  
**Version:** v1 | **Date:** June 2026  

---

## 1. General Conventions

### Authentication
- Public endpoints: no header required
- Protected endpoints: `Authorization: Bearer <accessToken>` in header
- Admin endpoints: same as above + role check

### Response Envelope
```json
// Success
{ "success": true, "message": "...", "data": {}, "pagination": {...} }

// Error
{ "success": false, "message": "...", "errors": [{ "field": "...", "message": "..." }] }
```

### Pagination Query Parameters
```
GET /api/courses?page=1&limit=12&category=computer&isActive=true
```

---

## 2. Auth Endpoints

### POST /api/auth/login
**Public** — Admin login
```json
// Request
{ "email": "admin@dccinfotech.com", "password": "SecurePass@123" }

// Response 200
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiJ9...",
    "user": { "_id": "...", "name": "Admin", "email": "...", "role": "admin" }
  }
}
// Sets cookie: refresh_token (httpOnly, Secure, SameSite=Strict, 7d)
```

### POST /api/auth/refresh
**Cookie required** — Refresh access token
```json
// Response 200
{ "success": true, "data": { "accessToken": "eyJ..." } }
```

### POST /api/auth/logout
**Protected** — Clear refresh token
```json
// Response 200
{ "success": true, "message": "Logged out" }
// Clears refresh_token cookie
```

---

## 3. Course Endpoints

### GET /api/courses
**Public** — List courses
```
Query: page, limit, category[computer|university|vocational], isActive, isFeatured, search, sort[displayOrder|-createdAt]
```
```json
// Response 200
{
  "success": true,
  "data": [
    {
      "_id": "64abc...",
      "title": "Diploma in Computer Application",
      "slug": "dca",
      "code": "LT01",
      "category": "computer",
      "duration": "6 Months",
      "durationMonths": 6,
      "fees": { "lumpsum": 2000, "instalment": "2200+250" },
      "description": "...",
      "thumbnail": "https://res.cloudinary.com/.../dca.webp",
      "isFeatured": true,
      "isActive": true
    }
  ],
  "pagination": { "page": 1, "limit": 12, "total": 25, "pages": 3 }
}
```

### GET /api/courses/:slug
**Public** — Single course detail
```json
// Response 200
{
  "success": true,
  "data": {
    "_id": "64abc...",
    "title": "Diploma in Computer Application",
    "slug": "dca",
    "code": "LT01",
    "category": "computer",
    "duration": "6 Months",
    "durationMonths": 6,
    "fees": { "lumpsum": 2000, "instalment": "2200+250", "description": "In instalments: 2200 + 250 exam fee" },
    "modules": ["Fundamentals of Computer", "MS Windows", "MS Office 2007", "Internet & Email"],
    "eligibility": "10th pass",
    "description": "Full course description...",
    "thumbnail": "https://...",
    "seoMeta": { "title": "DCA Course in Jehanabad | DCC Infotech", "description": "..." }
  }
}
```

### POST /api/courses *(Admin)*
### PUT /api/courses/:id *(Admin)*
### DELETE /api/courses/:id *(Admin — soft delete)*
### PATCH /api/courses/:id/toggle *(Admin — toggle isActive)*

---

## 4. Admission Endpoints

### POST /api/admissions
**Public** — Submit new admission
```json
// Request (multipart/form-data)
{
  "studentName": "Riya Kumari",
  "fatherName": "Ramesh Kumar",
  "dob": "2005-03-15",
  "gender": "female",
  "email": "riya@example.com",
  "phone": "9876543210",
  "address": "Ward No. 5, Jehanabad",
  "district": "Jehanabad",
  "courseId": "64abc...",
  "photo": <File>,           // JPEG/PNG < 2MB
  "idProof": <File>          // JPEG/PNG/PDF < 5MB
}

// Response 201
{
  "success": true,
  "message": "Admission submitted successfully",
  "data": {
    "_id": "...",
    "regNo": "DCC-2026-0042",
    "studentName": "Riya Kumari",
    "status": "pending"
  }
}
```

### GET /api/admissions/verify/:regNo
**Public** — Verify admission
```json
// Response 200 (found)
{
  "success": true,
  "data": {
    "regNo": "DCC-2026-0042",
    "studentName": "Riya Kumari",
    "course": "Diploma in Computer Application",
    "admissionYear": 2026,
    "status": "enrolled"
  }
}

// Response 404 (not found)
{ "success": false, "message": "No admission found with this registration number" }
```

### GET /api/admissions *(Admin)*
```
Query: page, limit, status, courseId, search, sort
```

### PATCH /api/admissions/:id/status *(Admin)*
```json
// Request
{ "status": "enrolled", "remarks": "Fee received on 01 Jun 2026" }
```

---

## 5. Certificate Endpoints

### GET /api/certificates/verify/:certNo
**Public** — Verify certificate
```json
// Response 200 (valid)
{
  "success": true,
  "data": {
    "certNo": "DCC-CERT-2025-0123",
    "studentName": "Aakash Singh",
    "courseName": "Diploma in Computer Application",
    "issueDate": "2025-11-01",
    "isValid": true,
    "grade": "A",
    "qrCodeUrl": "https://res.cloudinary.com/.../qr.png",
    "verificationUrl": "https://www.dccinfotech.com/certificate/verify?cert=DCC-CERT-2025-0123"
  }
}

// Response 200 (revoked)
{ "success": true, "data": { "certNo": "...", "isValid": false, "revokeReason": "Duplicate issuance" } }
```

### POST /api/certificates *(Admin)*
```json
// Request
{
  "admissionId": "64abc...",
  "grade": "A",
  "issueDate": "2026-06-01"
}
// Auto-generates certNo, QR code, PDF
// Response 201 returns full certificate with qrCodeUrl and pdfUrl
```

### GET /api/certificates *(Admin)*
### PATCH /api/certificates/:id/revoke *(Admin)*

---

## 6. Blog Endpoints

### GET /api/blogs
**Public**
```
Query: page, limit, category, tag, search, sort[-publishedAt]
```

### GET /api/blogs/:slug
**Public** — Also increments viewCount

### POST /api/blogs *(Admin)*
```json
{
  "title": "How to Create a New Folder in Windows",
  "slug": "how-to-create-new-folder-windows",
  "content": "<p>Full HTML content from React Quill...</p>",
  "excerpt": "Learn the simplest way to create folders in Windows 10 and 11.",
  "category": "ms-windows",
  "tags": ["windows", "tutorial", "beginner"],
  "thumbnail": <File>,
  "isPublished": true,
  "seoMeta": { "title": "...", "description": "...", "ogImage": "..." }
}
```

### PUT /api/blogs/:id *(Admin)*
### DELETE /api/blogs/:id *(Admin)*
### PATCH /api/blogs/:id/publish *(Admin)*

---

## 7. Contact Endpoints

### POST /api/contacts
**Public** — Submit enquiry  
Rate limited: 3 requests per minute per IP
```json
// Request
{
  "name": "Sunil Kumar",
  "email": "sunil@example.com",
  "phone": "9876543210",
  "subject": "Course enquiry",
  "message": "I want to know about DCA course fees.",
  "source": "contact-page"
}
// Response 201
{ "success": true, "message": "Enquiry submitted. We'll get back to you soon!" }
```

### GET /api/contacts *(Admin)*
```
Query: page, limit, status[new|read|replied], search
```

### PATCH /api/contacts/:id/status *(Admin)*
```json
{ "status": "replied" }
```

---

## 8. Franchise Endpoints

### POST /api/franchise/apply
**Public**
```json
{
  "ownerName": "Vijay Sharma",
  "orgName": "Sharma Computer Centre",
  "email": "vijay@example.com",
  "phone": "9876543210",
  "district": "Gaya",
  "state": "Bihar",
  "message": "Interested in franchise opportunity"
}
```

### GET /api/franchise *(Admin)*
### PATCH /api/franchise/:id/approve *(Admin)*
```json
{ "centreCode": "DCC-GAYA-001", "coordinates": { "lat": 24.7954, "lng": 85.0002 } }
```

### GET /api/franchise/centres
**Public** — Active verified centres for map
```json
{
  "success": true,
  "data": [
    { "orgName": "...", "district": "...", "centreCode": "...", "coordinates": { "lat": ..., "lng": ... } }
  ]
}
```

### GET /api/franchise/verify/:centreCode
**Public** — Verify a franchise centre
```json
{
  "success": true,
  "data": { "orgName": "...", "ownerName": "...", "district": "...", "status": "approved", "isActive": true }
}
```

---

## 9. Gallery Endpoints

### GET /api/gallery
**Public**
```
Query: category[events|lab|classroom|ceremonies|awards|other], page, limit
```

### POST /api/gallery *(Admin)*
```
multipart/form-data: image file + { title, category, altText }
```

### DELETE /api/gallery/:id *(Admin)*
Also deletes from Cloudinary by publicId.

---

## 10. Placement Endpoints

### GET /api/placement/students
**Public**
```
Query: page, limit, batch, search
```

### POST /api/placement/resume
**Public** — Submit resume  
Rate limited: 2 per hour per IP
```
multipart/form-data: resume (PDF < 5MB) + { name, email, phone, courseId, message }
```

---

## 11. Testimonial Endpoints

### GET /api/testimonials
**Public** — Only `isActive: true`, sorted by `displayOrder`

### POST /api/testimonials *(Admin)*
### PATCH /api/testimonials/:id *(Admin — approve/reorder)*

---

## 12. Settings Endpoints

### GET /api/settings/public
**Public** — Returns only non-sensitive settings (site_title, contact_phone, social links, announcement_bar)

### GET /api/settings *(Admin — all)*
### PUT /api/settings/:key *(Admin)*

---

## 13. Health Check

### GET /api/health
**Public** — Used by UptimeRobot
```json
{
  "success": true,
  "status": "ok",
  "timestamp": "2026-06-01T10:00:00.000Z",
  "uptime": 86400,
  "db": "connected"
}
```

---

## 14. Error Codes

| HTTP Code | When Used |
|-----------|----------|
| 200 | Successful GET / PATCH |
| 201 | Successful POST (resource created) |
| 400 | Validation error (Joi) |
| 401 | Missing or invalid access token |
| 403 | Valid token but insufficient role |
| 404 | Resource not found |
| 409 | Conflict (duplicate email, regNo, etc.) |
| 413 | File size exceeds limit |
| 415 | Unsupported media type (wrong file type) |
| 429 | Rate limit exceeded |
| 500 | Internal server error (logged; generic message to client) |
