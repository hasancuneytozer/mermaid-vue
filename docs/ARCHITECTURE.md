# Project Architecture

```mermaid
graph TD
  User[User] -->|HTTP Request| Vue[Vue Frontend]
  Vue -->|API Call| Express[Express Backend]
  Express -->|Query| Mongo[(MongoDB)]
  Mongo -->|Data| Express
  Express -->|JSON Response| Vue
  Vue -->|Render| User
```

## UI Flow (Vue Router)

```mermaid
flowchart LR
  Home[/Home/] --> Users[/Users/]
  Home --> Architecture[/Architecture/]
  Home --> Database[/Database/]
  Home --> Playground[/Playground/]
  Home --> UserFlow[/User Flow/]

  Users --> UserFlow
  Users --> Playground
```

## Users Sayfası Component Hiyerarşisi

```mermaid
flowchart TD
  App[App.vue] --> RouterView["router-view"]
  RouterView --> UsersView[Users.vue]

  UsersView --> UserForm["Form Alanı (Yeni Kullanıcı)"]
  UsersView --> UserTable[Kullanıcı Tablosu]

  UserTable --> TableRow["Satır (user)"]
```
