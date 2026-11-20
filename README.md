# Momentum

##  Overview

This repository represents the culminating project for CSCI 4300 – Web Programming at UGA.  
Our team collaboratively designed, developed, and deployed this full-stack web application using React + Next.js, Node.js and MongoDB. 

---

## Our Team - Momentum

| Member Name      | GitHub Username      | Role           |
|------------------|----------------------|----------------|
| Max Bergeron     | MaxBergeron          | Project Leader |
| Mahek Jariya     | Mahekjariya9         | Project Manager|
| Matthew Vaughn   | GingeyGameDev        | GitHub Captain |

---

## Project Features

- Game Library with dynamic database pulling directly from BoardGameGeek API
- Activity Logging of Games with API CRUD operations and UI input
- Automatic thumbnail updating from databases
- Sleek but fun UI
- Admin Only areas for precise control
- Password Protected User logins 
---

## Project Demonstration
Watch our CSCI 4300 final project demonstration:

https://www.youtube.com/watch?v=BSO2UjH_i2I


## Repository Structure

```
momentum
│── config
|    └── mongodb.ts
│── design
|    └── mockups.md
│── images
|    └── {mockup images}
│── models
|    |── gameSchema.ts
|    |── playLogSchema.ts
|    └── UserSchema.ts
│── public
|    |── board-game-entries
|    |    └── {board game .xmls}
|    └── {page graphics}
│── src
│    |── actions
|    |    └── index.ts
|    |── app
|    |    |── activity-log
|    |    |    |── activity-log.css
|    |    |    └── page.tsx
|    |    |── admin-view
|    |    |    |── admin-view.module.css
|    |    |    └── page.tsx
|    |    |── api
|    |    |    |── auth/[,,,nextauth]
|    |    |    |    └── route.ts
|    |    |    |── games
|    |    |    |    |── [id]
|    |    |    |    |    └── route.ts 
|    |    |    |    └──  route.ts
|    |    |    |── login
|    |    |    |    └──  route.ts
|    |    |    |── play-logs
|    |    |    |    |── [id]
|    |    |    |    |    └── route.ts 
|    |    |    |    └──  route.ts
|    |    |    └── signup 
|    |    |         └──  route.ts
|    |    |── library
|    |    |    |── file-parser.ts
|    |    |    |── library.module.css
|    |    |    └── page.tsx
|    |    |── login
|    |    |    └── page.tsx
|    |    |── signup
|    |    |    └── page.tsx
|    |    |── globals.css
|    |    |── layout.module.css
|    |    |── layout.tsx
|    |    |── not-found.module.css
|    |    |── not-found.tsx
|    |    └── page.tsx
|    |── components
|    |    |── activitylog.module.css
|    |    |── activitylog.tsx
|    |    |── banner.module.css
|    |    |── banner.tsx
|    |    |── footer.module.css
|    |    |── footer.tsx
|    |    |── LoginForm.tsx
|    |    |── loglist.module.css
|    |    |── loglist.tsx
|    |    |── navbar.module.css
|    |    |── navbar.tsx
|    |    |── newentry.module.css
|    |    |── newentry.tsx
|    |    |── Providers.tsx
|    |    └── SignupForm.tsx 
|    |── context
|    |    └── auth-provider.tsx
|    |── lib
|    |    └── require-admin.ts
|    |── auth.config.ts
|    └── auth.ts
│── status
|    └── WEEKLY_STATUS.md
│── types
|    |── cache-life.d.ts
|    |── next-auth.d.ts
|    |── root-params.d.ts
|    |── routes.d.ts
|    └── validator.ts
│── .env
└── .proxy.ts


```

---

## Tech Stack

| Layer             | Technology                                   |
|-------------------|----------------------------------------------|
| Frontend          | React + Next.js (App Router)                 |
| Backend           | Next.js API Routes / Node.js                 |
| Database          | MongoDB + Mongoose                           |
| Styling           | Custom CSS Modules                           |
| Authentication    | NextAuth.js                                  |

---

## Run the development server

```
npm run dev
```

The project should now be running at:
    http://localhost:3000

## API Endpoints

| Method      | Endpoint                | Description                |
| ----------- | ----------------------- | -------------------------- |
| GET/POST    | /api/auth/[,,,nextauth] | Authentication(internal)   |
| POST        | /api/games              | Create a new game          |
| POST        | /api/games/import       | Import up to 20 BGG games (admin only) |
| GET         | /api/games              | Get all games              |
| GET         | /api/games/[id]         | Get game by ID             |
| PUT         | /api/games/[id]         | Update game by ID          |
| DELETE      | /api/games/[id]         | Delete game by ID          |
| POST        | /api/activity-log       | Create a new activity log  |
| GET         | /api/activity-log       | Get all activity logs      |
| GET         | /api/activity-log/[id]  | Get activity log by ID     |
| PUT         | /api/activity-log/[id]  | Update activity log by ID  |
| DELETE      | /api/activity-log/[id]  | Delete activity log by ID  |
| POST        | /api/signup             | Signup Request             |
| POST        | /api/login              | Login request              |

## Database Models
Game
| Field               | Type   | Description                     |
| ------------------- | ------ | ------------------------------- |
| name                | string | Game name                       |
| minNumberOfPlayers  | number | Minimum number of players       |
| maxNumberOfPlayers  | number | Maximum number of players       |
| playingTime         | number | Estimated playing duration      |
| releaseYear         | number | Year game was released          |
| rating              | number | BoardGameGeek rating            |
| weight              | number | BoardGameGeek difficulty rating |
| image               | string | Game cover image                |

PlayLog
| Field               | Type     | Description                     |
| ------------------- | -------- | ------------------------------- |
| game                | string   | Game name                       |
| userId              | string   | ID of user adding log           |
| playedAt            | string   | Date of gameplay                |
| playedWith          | string[] | Array of players                |
| notes               | string   | Optional notes on gameplay      |
| score               | string   | Final scores                    |
| imageURL            | string   | URL of game cover image         |

User
| Field    | Type    | Description      |
| -------- | ------- | ---------------- |
| username | String  | Username         |
| email    | String  | Unique email     |
| password | String  | Hashed password  |
| isAdmin  | boolean | Is user an Admin |

## Client Routes
| Route             | Description                      |
| ----------------- | -------------------------------- |
| `/`               | Homepage                         |
| `/activity-log`   | Activity logs page               |
| `/admin-view`     | Admin game database control page |
| `/api/{endpoint}` | API endpoints                    |
| `/library`        | Game Library                     |
| `/login`          | User login                       |
| `/signup`         | User signup                      |

## Future Improvements
- Add automatic refreshing on database changes.

## Acknowledgements
- kudos to Board Game Geek for their API.
