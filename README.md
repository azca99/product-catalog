
# Product Catalog

## Description

Product Catalog is a web application developed for the Interface Design subject of 2nd year DAM at San Valero.

The application allows users to explore, search, filter and sort products obtained from an external API.

## Features

- Product catalog and product detail pages.
- Search by product name.
- Filter by category.
- Sort by price in ascending or descending order.
- Dynamic result counter.
- Loading and error messages.
- Responsive design.
- Light and dark themes with localStorage.
- Custom 404 page.

## Technologies

- React
- TypeScript
- Vite
- React Router
- CSS
- DummyJSON API
- Git and GitHub
- ESLint

## Installation and execution

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the application:

```bash
npm run build
```

Check code quality:

```bash
npm run lint
```

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /products?limit=0 | Retrieve all products |
| GET | /products/category-list | Retrieve product categories |
| GET | /products/:id | Retrieve product details |

Base URL: https://dummyjson.com

## Interface design

### Gestalt principle: Proximity

Search, category filtering and sorting controls are grouped within the same container because they share a common purpose: modifying the product list.

![Proximity](docs/evidences/gestalt_proximity_filters.png)

### Gestalt principle: Similarity

Product cards share the same structure, dimensions, colors and typography. This helps users identify them as elements belonging to the same group.

![Similarity](docs/evidences/gestalt_similarity_product_cards.png)

### Responsive design

CSS Grid and Flexbox are used to adapt the layout to different screen sizes.

### Light and dark themes

Users can switch between light and dark themes. Their preference is stored in localStorage.

## Testing

Manual tests were performed to verify:

- Navigation and dynamic routes.
- Search, filtering and sorting.
- Loading and error states.
- Empty results.
- Theme switching.
- Invalid routes.
- Application build and linting.

All test evidence is available in the [evidences folder](docs/evidences).

## Version control

The project follows a Gitflow workflow using main, develop and feature branches, together with issues, milestones and version tags.

## Use of artificial intelligence

AI was used as a learning and development support tool to clarify programming concepts, assist with debugging and review the implementation. The application was manually tested throughout its development.
