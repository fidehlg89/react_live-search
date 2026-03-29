# 🚀 React Live Search - Modernized

A premium, high-performance React application for exploring images from PixaBay. This project has been completely refactored from a legacy Webpack/Class-based structure to a modern, lightning-fast Vite and Hook-based architecture.

![Live Search Demo](live-search-demo.gif)

## ✨ Key Enhancements
*   **Modern Tech Stack**: Migrated from Webpack 4 to **Vite 5** for near-instant HMR and optimized builds.
*   **React 18**: Fully updated to React 18, using functional components and hooks for better performance and maintainability.
*   **Yarn 4 (Berry)**: Implemented modern Yarn with `nodeLinker: node-modules` for stable and fast dependency resolution.
*   **Premium UI/UX**: 
    *   Sleek Dark Mode design with high-quality gradients.
    *   Glassmorphism aesthetics and smooth micro-animations.
    *   Responsive and intuitive grid layout.
    *   Enhanced typography using Google Fonts (Inter & Outfit).
*   **Performance**: Optimized search with Axios cancel tokens to prevent race conditions during real-time typing.

## 🛠 Tech Stack
*   **Frontend**: React (Hooks, functional components)
*   **Build Engine**: Vite
*   **Package Management**: Yarn 4
*   **Styling**: Modern Vanilla CSS
*   **API**: [PixaBay API](https://pixabay.com/api/docs/)

## 🚀 Getting Started

### Prerequisites
*   Node.js (latest LTS recommended)
*   Yarn (Corepack enabled or global installation)

### Installation
1.  **Clone the Repo**
    ```bash
    git clone https://github.com/fidehlg89/react_live-search.git
    cd react_live-search
    ```

2.  **Install Dependencies**
    ```bash
    yarn install
    ```

### Development
Start the development server:
```bash
yarn dev
```
The app will be available at `http://localhost:3000` (or `3001` if port `3000` is busy).

### Building for Production
Create an optimized production build:
```bash
yarn build
```
Preview the production build locally:
```bash
yarn preview
```

## 📖 License
This project is licensed under the ISC License.

---
*Modernized with ❤️ using Antigravity.*
