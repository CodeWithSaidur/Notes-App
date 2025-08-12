# 📒 Notes App

A **full-stack** MERN-based Notes application with rate limiting, real-time UI updates, and a beautiful Tailwind CSS-powered design.

---

## 🚀 Tech Stack

### **Backend**

| Package                                                    | Version | Purpose                                        |
| ---------------------------------------------------------- | ------- | ---------------------------------------------- |
| [@upstash/ratelimit](https://github.com/upstash/ratelimit) | ^2.0.6  | API rate limiting                              |
| [@upstash/redis](https://github.com/upstash/redis)         | ^1.35.3 | Serverless Redis database for caching & limits |
| [cors](https://www.npmjs.com/package/cors)                 | ^2.8.5  | Cross-Origin Resource Sharing                  |
| [dotenv](https://www.npmjs.com/package/dotenv)             | ^17.2.1 | Environment variable management                |
| [express](https://expressjs.com/)                          | ^5.1.0  | Backend web framework                          |
| [mongoose](https://mongoosejs.com/)                        | ^8.17.0 | MongoDB object modeling                        |
| [nodemon](https://nodemon.io/)                             | ^3.1.10 | Auto-restart server during development         |

### **Frontend**

| Package                                         | Version  | Purpose                            |
| ----------------------------------------------- | -------- | ---------------------------------- |
| [@tailwindcss/vite](https://tailwindcss.com/)   | ^4.1.11  | Tailwind CSS integration with Vite |
| [axios](https://axios-http.com/)                | ^1.11.0  | HTTP client for API requests       |
| [dotenv](https://www.npmjs.com/package/dotenv)  | ^17.2.1  | Environment variable support       |
| [lucide-react](https://lucide.dev/)             | ^0.539.0 | Icon library                       |
| [react](https://react.dev/)                     | ^19.1.1  | Frontend library                   |
| [react-dom](https://react.dev/)                 | ^19.1.1  | DOM rendering for React            |
| [react-hot-toast](https://react-hot-toast.com/) | ^2.5.2   | Toast notifications                |
| [react-router](https://reactrouter.com/)        | ^7.8.0   | Client-side routing                |
| [daisyUI](https://daisyui.com/)                 | ^5.0.50  | Tailwind CSS UI components         |

### **Development Tools**

| Package                                                                                  | Version  | Purpose                                |
| ---------------------------------------------------------------------------------------- | -------- | -------------------------------------- |
| [@eslint/js](https://eslint.org/)                                                        | ^9.32.0  | ESLint configuration                   |
| [@vitejs/plugin-react](https://vitejs.dev/)                                              | ^4.7.0   | React plugin for Vite                  |
| [eslint](https://eslint.org/)                                                            | ^9.32.0  | Linting JavaScript/React               |
| [eslint-plugin-react-hooks](https://www.npmjs.com/package/eslint-plugin-react-hooks)     | ^5.2.0   | React hooks linting rules              |
| [eslint-plugin-react-refresh](https://www.npmjs.com/package/eslint-plugin-react-refresh) | ^0.4.20  | React fast-refresh lint rules          |
| [globals](https://www.npmjs.com/package/globals)                                         | ^16.3.0  | Global variable definitions for ESLint |
| [autoprefixer](https://www.npmjs.com/package/autoprefixer)                               | ^10.4.21 | CSS vendor prefixing                   |
| [postcss](https://postcss.org/)                                                          | ^8.5.6   | CSS transformations                    |
| [tailwindcss](https://tailwindcss.com/)                                                  | ^3.4.17  | Utility-first CSS framework            |
| [vite](https://vitejs.dev/)                                                              | ^7.1.0   | Frontend build tool                    |

---

## 📂 Project Structure

📦 Notes-App
┣ 📂 backend # Express + MongoDB + Rate limiting API
┣ 📂 frontend # React + Tailwind + DaisyUI client
┣ 📄 README.md

---

## ⚙️ Installation

### 1️⃣ Clone Repository

```bash
git clone https://github.com/CodeWithSaidur/Notes-App.git
cd notes-app

cd backend
npm install

cd frontend
npm install

cd backend
npm run dev

.env
    PORT=3001
    MONGO_URI=mongodb://localhost:27017/notes

    UPSTASH_REDIS_REST_URL=https://loved-mink-45049.upstash.io
    UPSTASH_REDIS_REST_TOKEN=addYourtoken

    RATE_LIMIT_PREFIX=ratelimit

    CLIENT_URL=http://localhost:5173
```
