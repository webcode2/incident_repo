# Incident Reporting System Backend

A robust Node.js backend API for incident reporting with media file support, built with Express, PostgreSQL, and Drizzle ORM.

## Features

- 🔄 Full CRUD operations for incident reports
- 📸 Image and video file upload support
- 🗃️ PostgreSQL database with Drizzle ORM
- 🛡️ Input validation and error handling
- 📁 Local file storage for media files
- 🔐 CORS and security headers configured
- 📝 Comprehensive logging

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Update database connection string and other settings

3. Set up PostgreSQL database:
   - Create a PostgreSQL database
   - Update DATABASE_URL in `.env`

4. Generate and run database migrations:
```bash
npm run db:generate
npm run db:migrate
```

## Usage

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

## API Endpoints

### Incidents

- `GET /api/incidents` - Get all incidents
- `GET /api/incidents/:id` - Get incident by ID
- `POST /api/incidents` - Create new incident (supports file upload)
- `PUT /api/incidents/:id` - Update incident (supports file upload)
- `DELETE /api/incidents/:id` - Delete incident

### File Upload

The API supports uploading images and videos via multipart/form-data:

- **Image field**: `image` (JPEG, PNG, GIF)
- **Video field**: `video` (MP4, MPEG, MOV, AVI)
- **Max file size**: 10MB (configurable)

### Example Request

```bash
# Create incident with files
curl -X POST http://localhost:3000/api/incidents \
  -F "description=Traffic accident on Main Street" \
  -F "userId=123" \
  -F "image=@path/to/image.jpg" \
  -F "video=@path/to/video.mp4"
```

## Database Schema

```sql
CREATE TABLE incidents (
  id SERIAL PRIMARY KEY,
  description TEXT NOT NULL,
  user_id INTEGER NOT NULL,
  img_url TEXT,
  video_url TEXT,
  date TIMESTAMP DEFAULT NOW() NOT NULL,
  created_at TIMESTAMP DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMP DEFAULT NOW() NOT NULL
);
```

## File Storage

Uploaded files are stored in the `uploads/` directory and served statically at `/uploads/<filename>`.

## Environment Variables

- `DATABASE_URL` - PostgreSQL connection string
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)
- `UPLOAD_PATH` - File upload directory (default: ./uploads)
- `MAX_FILE_SIZE` - Maximum file size in bytes (default: 10MB)

