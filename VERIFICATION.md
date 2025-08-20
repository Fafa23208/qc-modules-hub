# QC Modules Hub - Verification Checklist

This document provides a step-by-step verification process to ensure the QC Modules Hub is working correctly.

## ✅ Verification Steps

### 1. Initial Setup

- [ ] **Environment Setup**
  ```bash
  # Copy environment configuration
  cp env.example .env
  
  # Edit .env with your settings (optional for testing)
  # The defaults will work for local development
  ```

- [ ] **Run Setup Script**
  ```bash
  ./scripts/setup.sh
  ```
  - Should create SSL certificates
  - Should build and start all Docker containers
  - Should display success message with URLs

### 2. Service Health Check

- [ ] **Check Docker Services**
  ```bash
  docker-compose ps
  ```
  Expected: All services should show "Up" status

- [ ] **Test Database Connection**
  ```bash
  docker-compose exec db psql -U qc_user -d qc_modules_hub -c "SELECT COUNT(*) FROM users;"
  ```
  Expected: Should return a count (at least 1 for admin user)

- [ ] **Test MinIO Storage**
  - Visit: http://localhost:9001
  - Login: minioadmin / minioadmin
  - Check: "qc-modules" bucket exists

### 3. Web Application Access

- [ ] **Homepage Load**
  - Visit: http://localhost:3000
  - Expected: Homepage loads with hero section, features, and sample modules

- [ ] **Navigation Test**
  - [ ] Introduction page: http://localhost:3000/intro
  - [ ] Download page: http://localhost:3000/download
  - [ ] Backends: http://localhost:3000/modules/backends
  - [ ] Analysers: http://localhost:3000/modules/analysers
  - [ ] Contact: http://localhost:3000/contact

### 4. Authentication System

- [ ] **Admin Login**
  - Visit: http://localhost:3000/auth/login
  - Login with: admin@qc-modules.com / admin123
  - Expected: Successful login, redirect to homepage with admin menu

- [ ] **User Registration**
  - Visit: http://localhost:3000/auth/register
  - Create new user account
  - Expected: Successful registration and login

- [ ] **Protected Routes**
  - [ ] Upload page (requires login): http://localhost:3000/modules/upload
  - [ ] Admin dashboard (requires admin): http://localhost:3000/admin

### 5. Module Management

- [ ] **Browse Modules**
  - Visit backends/analysers pages
  - Expected: Sample modules display (ORCA Classic, Molden Analyzer, VASP Pro)
  - Check filters and search functionality

- [ ] **Module Details**
  - Click on any sample module
  - Expected: Detailed view with versions, README, download options

- [ ] **Module Upload** (as contributor/admin)
  - Visit upload page
  - Try uploading a test archive
  - Expected: File validation and upload process works

### 6. API Endpoints

- [ ] **Public API**
  ```bash
  # Get releases
  curl http://localhost:3000/api/releases
  
  # Get latest release
  curl http://localhost:3000/api/releases/latest
  
  # Get modules
  curl http://localhost:3000/api/modules?kind=backend
  ```

- [ ] **Authentication Required**
  ```bash
  # Should require authentication
  curl -X POST http://localhost:3000/api/modules \
    -H "Content-Type: application/json" \
    -d '{"name":"test","kind":"BACKEND"}'
  ```

### 7. Admin Dashboard

- [ ] **Access Admin Panel** (as admin user)
  - Visit: http://localhost:3000/admin
  - Expected: Statistics dashboard with module/user counts

- [ ] **Module Approval Workflow**
  - Upload a module as contributor
  - Approve/reject as admin
  - Expected: Module status changes appropriately

### 8. File Upload & Storage

- [ ] **File Upload Test**
  - Create a simple test archive with module.toml
  - Upload through web interface
  - Expected: File validation, storage, and database record creation

- [ ] **Download Test**
  - Download any sample module
  - Expected: File downloads correctly with download count increment

### 9. Security Features

- [ ] **Rate Limiting**
  ```bash
  # Test API rate limiting (may need multiple requests)
  for i in {1..10}; do curl http://localhost:3000/api/modules; done
  ```

- [ ] **CSRF Protection**
  ```bash
  # POST requests without CSRF token should fail
  curl -X POST http://localhost:3000/api/modules \
    -H "Content-Type: application/json" \
    -d '{"name":"test"}'
  ```

- [ ] **Input Validation**
  - Try invalid data in forms
  - Expected: Proper validation error messages

### 10. Performance & Reliability

- [ ] **Page Load Times**
  - All pages should load within 2-3 seconds
  - Large file uploads should handle gracefully

- [ ] **Error Handling**
  - Visit non-existent URLs
  - Expected: Proper 404 pages

- [ ] **Responsive Design**
  - Test on mobile/tablet screen sizes
  - Expected: Proper responsive layout

## 🔧 Troubleshooting

### Common Issues

**Services won't start:**
```bash
# Check logs
docker-compose logs

# Restart services
docker-compose down
docker-compose up -d
```

**Database connection errors:**
```bash
# Check database logs
docker-compose logs db

# Reset database
docker-compose down -v
docker-compose up -d
```

**File upload failures:**
- Check MinIO is running: `docker-compose ps minio`
- Verify bucket exists in MinIO console
- Check file size limits in .env

**Authentication issues:**
- Verify JWT_SECRET is set in .env
- Check browser cookies
- Try incognito mode

### Performance Issues

**Slow page loads:**
- Check Docker resource allocation
- Monitor container logs for errors
- Verify database indices are created

**High memory usage:**
- Restart containers: `docker-compose restart`
- Check for memory leaks in logs

## 📊 Success Criteria

The QC Modules Hub is successfully deployed when:

✅ All 10 verification sections pass  
✅ No critical errors in Docker logs  
✅ All sample data loads correctly  
✅ Authentication and authorization work  
✅ File upload and download function  
✅ Admin approval workflow operates  
✅ API endpoints respond correctly  
✅ Security measures are active  

## 🎯 Production Readiness

Before production deployment:

- [ ] Change all default passwords
- [ ] Configure real SSL certificates
- [ ] Set up proper backup procedures
- [ ] Configure monitoring and alerting
- [ ] Review and update security settings
- [ ] Test with production data volumes
- [ ] Set up log aggregation
- [ ] Configure proper DNS and domains

---

**Verification Complete!** 🎉

If all checks pass, your QC Modules Hub is ready for use. For production deployment, follow the additional production readiness checklist above.
