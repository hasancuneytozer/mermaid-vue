# Database Schema

## User Collection

```mermaid
erDiagram
    USER {
        ObjectId _id PK
        string name
        string email
        string password
        datetime createdAt
        datetime updatedAt
    }
```
