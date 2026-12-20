# Shailendra Mourya · Developer portfolio

[Visit my portfolio](https://shailum1712.vercel.app/) · [Verify my credentials on Credly](https://www.credly.com/users/shailendra-mourya)

I built this site to bring my software projects, cybersecurity training and publications together. The frontend uses React and Vite, with Tailwind CSS for layout and Framer Motion and GSAP for animation. The contact form sends messages through an Express backend using Resend.

## Technologies Used

*   **Frontend:**
    *   React
    *   Vite
    *   Tailwind CSS
    *   Framer Motion (for animations)
    *   GSAP (for animations)
*   **Backend (for contact form):**
    *   Node.js
    *   Express
    *   Resend (for sending emails)

## Installation and Usage

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/shailum17/My-Portfolio.git
    cd My-Portfolio
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

## Available Scripts

*   `npm run dev`: Starts the development server.
*   `npm run build` and `npm run build:prod` each create a production build in `dist/`.
*   `npm run analyze` and `npm run build:analyze` each build once and write a bundle size report to `build/stats.html`. Open that file in a browser to explore the bundle. The report stays outside `dist/`.
*   `npm run preview`: Previews the production build locally.
*   `npm run performance` and `npm run optimize` each build once, run Lighthouse against a temporary local preview, and save the report to `build/lighthouse-report.html`. The preview and browser close automatically.
*   `npm run lint`: Lints the codebase for errors.
*   `npm run format`: Formats the code with Prettier.

The performance check requires Node.js 22.19 or later in the 22.x series and a Chromium browser. It detects Chrome and can use Edge on Windows. Set `CHROME_PATH` to the browser executable if needed.
