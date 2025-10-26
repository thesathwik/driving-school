# Driving School API Documentation

## Database Setup

The project uses Prisma ORM with SQLite database.

### Models:
- **User**: Stores all users (both drivers and instructors)
- **Instructor**: Extended profile for instructors
- **Booking**: Lesson bookings
- **Review**: Student reviews for instructors

### Sample Data:
The database has been seeded with:
- 8 instructors across different Brisbane suburbs
- 1 sample driver account

**Sample Login Credentials:**
- Instructor: `sarah.johnson@example.com` / `password123`
- Driver: `john.driver@example.com` / `password123`

---

## API Endpoints

### Get All Instructors
```
GET /api/instructors
```

**Query Parameters:**
- `suburb` (optional): Filter by Brisbane suburb
- `transmission` (optional): Filter by transmission type (Auto, Manual, Both)

**Example:**
```bash
curl http://localhost:3000/api/instructors?suburb=Brisbane%20City&transmission=Auto
```

**Response:**
```json
[
  {
    "id": "uuid",
    "userId": "uuid",
    "bio": "Experienced driving instructor...",
    "suburb": "Brisbane City",
    "transmission": "Both",
    "rating": 4.9,
    "totalLessons": 850,
    "yearsExperience": 10,
    "hourlyRate": 65,
    "user": {
      "name": "Sarah Johnson",
      "email": "sarah.johnson@example.com",
      "phone": "0412345678"
    },
    "reviews": [...]
  }
]
```

---

### Create a Booking
```
POST /api/bookings
```

**Request Body:**
```json
{
  "studentId": "user-uuid",
  "instructorId": "instructor-uuid",
  "date": "2025-11-01T10:00:00Z",
  "duration": 2,
  "suburb": "Brisbane City",
  "transmission": "Auto",
  "testDate": "2025-12-15",
  "notes": "First lesson, nervous learner"
}
```

**Response:**
```json
{
  "id": "booking-uuid",
  "studentId": "user-uuid",
  "instructorId": "instructor-uuid",
  "date": "2025-11-01T10:00:00.000Z",
  "duration": 2,
  "suburb": "Brisbane City",
  "transmission": "Auto",
  "status": "pending",
  "testDate": "2025-12-15",
  "notes": "First lesson, nervous learner",
  "student": {...},
  "instructor": {...}
}
```

---

### Get Bookings
```
GET /api/bookings
```

**Query Parameters:**
- `studentId` (optional): Filter by student
- `instructorId` (optional): Filter by instructor

**Example:**
```bash
curl http://localhost:3000/api/bookings?studentId=user-uuid
```

---

## Testing the API

### 1. Get all instructors:
```bash
curl http://localhost:3000/api/instructors
```

### 2. Filter instructors by suburb:
```bash
curl "http://localhost:3000/api/instructors?suburb=Sunnybank"
```

### 3. Filter by transmission:
```bash
curl "http://localhost:3000/api/instructors?transmission=Auto"
```

### 4. Create a booking (you'll need actual UUIDs from the database):
```bash
curl -X POST http://localhost:3000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "studentId": "your-student-id",
    "instructorId": "your-instructor-id",
    "date": "2025-11-01T10:00:00Z",
    "duration": 2,
    "suburb": "Brisbane City",
    "transmission": "Auto"
  }'
```

---

## Database Commands

### View database:
```bash
npx prisma studio
```
This opens a GUI at http://localhost:5555 to view and edit the database

### Reseed database:
```bash
npx prisma db seed
```

### Reset database (deletes all data):
```bash
npx prisma migrate reset
```
