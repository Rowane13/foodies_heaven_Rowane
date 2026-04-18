# Foodies Heaven

A modern food delivery platform where you can order food from your favorite restaurant or merchant. 

Built with HTML, CSS, JavaScript, Node.js and MySQL.

---

## Tech Stack

| Onderdeel        | Technologie              |
| ---------------- | ------------------------ |
| Frontend         | HTML5, CSS3, JavaScript  |
| Backend          | Node.js, Express.js      |
| Database         | MySQL Workbench / MySQL  |

---

## Vereisten

- [Node.js] v18.0 of hoger
- [MySQL] v8.0 
- [Webbrowser] Firefox, Google Chrome, Microsoft Edge, Safari

---

## Installatie & Setup

1. Repository clonen

```bash
git clone https://github.com/Rowane13/foodies_heaven_Rowane.git
```

2. Installeer dependencies

```bash
cd backend
npm install
```

##  Database (MySQL installatie)

### **Install and Set Up MySQL**

Eerst moeten we MySQL installeren en de database aanmaken.

1. **Install MySQL with Chocolatey.** 
Open een command prompt **als Administrator** en voer uit:

```
choco install mysql
```
Volg de aanwijzingen op het scherm. Dit installeert MySQL Server en configureert het als een Windows service. 
**Onthoud het root wachtwoord dat je instelt.**

2. **Connect to MySQL.** 
Open een nieuwe terminal en maak verbinding met de MySQL server:

```
mysql -u root -p
```
Voer het 'root' wachtwoord in dat je tijdens de installatie hebt aangemaakt.

3. **Create the Database.** In de MySQL prompt voer je het volgende uit:
```sql
CREATE DATABASE foodies_heaven;
```
Typ `exit` om de MySQL prompt te verlaten.

4. **Populate the Database.**
- Open een nieuwe terminal en navigeer naar de `database` map:
```
cd C:/Users/digic/Documents/foodies-heaven/database/database
```
Vervang `C:/Users/digic/Documents/foodies-heaven/database` met de directory waar dit project is opgeslagen.

- **If using PowerShell:** Voer dit uit:
```
cmd /c "mysql -u root -p foodies_heaven < setup.sql"
```

- **If using Command Prompt (cmd):** Voer dit uit:
```
mysql -u root -p foodies_heaven < setup.sql
```

---

## Backend Setup
 **Configure and Run the Application**

De Node.js server regelt alles. Zodra deze draait, is de volledige applicatie beschikbaar.

1. **Configure the connection.** 
Open het bestand `backend/server.js` in een teksteditor.

*Bestand: `C:/Users/digic/Documents/foodies-heaven/backend/server.js`* (Dit is een voorbeeld. Gebruik de directory waar dit project is opgeslagen.)

Zoek de `createPool` configuratie en **vervang de tijdelijke gegevens** met je eigen MySQL gebruikersnaam en wachtwoord.

```js
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',               // Je MySQL gebruikersnaam (standaard is 'root')
    password: 'your_password',  // Het wachtwoord dat je tijdens installatie hebt ingesteld
    database: 'foodies_heaven',
    // ...
});
```

2. **Start the server.** In dezelfde terminal (terwijl je nog in de `backend` map bent), voer uit:

```
npm start
```
of

```
node server.js
```
Je zou het bericht moeten zien: `Server running at http://localhost:8080`. **Laat dit terminalvenster open.**

---

### **Step 3: View the Application**

Zodra de server draait, kun je de applicatie openen.

**Open je webbrowser** (bijvoorbeeld Chrome of Firefox) en ga naar het volgend adres:

[http://localhost:8080]

De applicatie is nu volledig functioneel en draait op een MySQL database.

---


## Projectstructuur

```
foodies-heaven/
├── backend/                
│   └── server.js       # API endpoints en environmental variables 
│
├── database/
│   └── setup.sql       # MySQL data 
│
├── frontend/
│   ├── css/
│   ├── js/             # Logica voor het bekijken van de merchants, producten, winkelwagen en bestellingen
│   └── html/
```

---

## Gebruikers

### Klant
- Menu bekijken en items selecteren  
- Winkelwagen en checkout  
- Bestelgeschiedenis volgen
- Opnieuw bestelling plaatsen  

---

## Functionaliteiten

- Accountregistratie en login  
- Overzichtelijke menuweergave  
- Winkelwagen en veilige checkout  
- Responsive design voor desktop en mobiel  

---

## Developers

**Foodies Heaven** —
- Rowane Olijfveld    (SE/1123/055)
