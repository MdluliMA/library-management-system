LIBRARY MANAGEMENT SYSTEM — STATE LAYER FILES

1. Copy the supplied files into the matching paths under client/src.
2. App.jsx.example is a template: merge its ReadingListProvider, Navbar and routes
   into your existing App.jsx. Keep your existing HomePage/BookDetail imports and
   any other routes. If main.jsx already uses BrowserRouter, remove BrowserRouter
   from App.jsx.example and keep only one router.
3. Ensure client/.env contains:
   VITE_API_URL=http://localhost:3000
   Restart the Vite dev server after changing .env.
4. Install axios if it is not already installed:
   npm install axios
5. Add books from a BookCard/detail page with:
   const { addBook } = useReadingList();
   addBook(book);
   Remove/clear with removeBook(book.id) and clearList().
6. The login code accepts either response.data.access_token or response.data.token.
   Adjust this if your NestJS API returns a different property.
7. SpaceBookingPage currently posts to POST /space-bookings and sends:
   { spaceId, date, startTime, endTime }
   Change the URL and payload field names to match your actual NestJS controller.
   The dropdown uses sample options because no spaces endpoint/schema was specified.
8. ProtectedRoute protects /book-space. Wrap any borrow-request submission route
   with <ProtectedRoute> in the same way.
9. Reading list localStorage key is "readingList"; JWT key is "token".
