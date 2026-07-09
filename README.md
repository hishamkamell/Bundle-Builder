# Frontend Take-Home Bundle Builder

A responsive React application that allows users to build a custom home security system through a multi-step bundle builder with a live review panel. The application is fully data-driven and closely follows the provided Figma design.

## Live Demo

https://bundle-builder-orcin-five.vercel.app/

## Figma Design

https://www.figma.com/design/JYf61etQVqeseX7oY5alGz/Frontend-Test-Figma

---

## Features

- Multi-step accordion bundle builder
- Live review panel synchronized with the builder
- Data-driven UI using a local JSON data source
- Product variant selection
- Independent quantity tracking for each product variant
- Quantity steppers synchronized between product cards and the review panel
- Automatic total, savings, and monthly payment calculation
- "N Selected" counter for each step
- Responsive layout for desktop, tablet, and mobile
- Save system configuration using Local Storage
- Restore saved configuration after page refresh or future visits

---

## Variant Handling

Products with color variants maintain an independent quantity for each variant.

- Each variant has its own quantity.
- Switching variants updates only the selected variant's stepper.
- The review panel displays every selected variant as a separate line item.
- Products without variants use a single quantity.

---

## Tech Stack

- React
- Vite
- Tailwind CSS
- shadcn/ui
- Context API
- Local Storage

---

## Project Structure

```
src/
│
├── components/
├── context/
├── data/
├── assets/
├── Layout.jsx/
└── App.jsx
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/your-username/bundle-builder.git
```

Navigate to the project

```bash
cd bundle-builder
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm run dev
```

Build for production

```bash
npm run build
```

---

## Key Functionality

- Four-step security system builder
- Live pricing updates
- Review panel synchronization
- Variant-based quantity management
- Persistent shopping configuration
- Responsive user interface

---

## Notes

- Product data is loaded from a local JSON source.
- Checkout is implemented as a placeholder since the focus is the bundle-building experience.
- Initial application state matches the provided design before any user interaction.

---

## Author

**Hisham Kamel**

Frontend Developer
