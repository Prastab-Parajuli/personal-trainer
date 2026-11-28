# Personal Trainer

Front end for a personal trainer company's customer and training database.
Built with React, TypeScript and Vite.

## Features

### Part 1
- Customers and trainings list pages with sidebar navigation
- Sorting by clicking a column header
- Searching with a search box, plus per-column filters in the column menu
- Training list shows the customer name and dates formatted as dd.mm.yyyy hh:mm

### Part 2
- Add and edit customers in a dialog
- Delete a customer with a yes/no confirmation
- Add a training to a customer with a date and time picker
- Delete a training with a yes/no confirmation

## Libraries

React, TypeScript, Vite, React Router, MUI, MUI X DataGrid, MUI X Date Pickers, Day.js

## Run locally

    npm install
    npm run dev

Create a `.env` file in the project root:

    VITE_API_URL=https://customer-rest-service-frontend-personaltrainer.2.rahtiapp.fi
