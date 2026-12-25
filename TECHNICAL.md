# Technical Approach & Design
This document is created to help anyone who is looking at the codebase for the first time 
to understand the approach and design of this web application. It is also for me to recall
any parts of the code that I forget or fall out of touch with when taking extended time off.

## System Overview & Architecture
This project takes external data from the official Clash Royale API. We are able to extract data such as
player statistics, collection, battle log, leaderboards, cards, etc. This project bridges that information
into a comprehensive user-friendly interface for users to search statistics regarding players, cards, and leaderboards.

The frontend which uses React handles user interaction such as searching a specific player. That request then goes and
communicates to the RESTful backend API created with the Java Spring Boot framework. The request is then sent from
the Java backend to the official Clash Royale API which will return the data to the Java backend. Additionally, users
are able to create accounts/login and use user-registered accounts to perform certain action. To hold the user data
we use a PostgreSQL database. As you get further into the documentation, we will go deeper into each main component.

```
        |-------------------|
        |   React Page App  |
        |  (Browser Client) |
        |-------------------|
                  |
                  |
                  ⌄
        |---------------------|         
        | Spring Boot Backend |
        |  (REST API Server)  |
        |---------------------|
             |             |
             |             |
             ⌄             ⌄
    JPA / SQL Queries       HTTPS / REST API
    |------------|      |--------------------|
    | PostgreSQL |      | Clash Royale API   |
    | (Database) |      | (External Data API)|
    |------------|      |--------------------|
```


## Technology Stack & Rationale
- React + React Router
- Java - Spring Boot
- Spring Security
- PostgreSQL + Hibernate / JPA
- External API - Clash Royale API | RoyaleAPI

### React + React Router
**Technical Purpose**

React was chosen to build modern responsive web pages. React allows the frontend to be dynamic, building components
for pages which helps for reusability and to keep the player dashboard easy to maintain and update.

React Router allows for the use to change pages

### Java - Spring Boot
**Technical Purpose**

Not an amazing reason to use Spring Boot but initially I wanted to expand on my Java knowledge and wanted to try to 
learn the Spring Boot framework. However, as I was working with this framework I realized that Java made it very easy to 
represent real world objects making it very easy and intuitive to build out this web app. Java Spring Boot is a robust
layered REST framework with dependency injection and a modular service structure making it very easy to expand and scale
the project.