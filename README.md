# InvoiceBlink

InvoiceBlink is a lightweight, client-side web application designed to help users create professional invoices quickly and easily. It features a minimal user interface with no signup or tracking, keeping your data private and stored only on your device.

## Features

- Fill sender and client details
- Add multiple invoice items with quantities and prices
- Dynamically update invoice totals including taxes
- Print or download invoices as PDFs directly from the browser
- No account required and no data is sent to any server

## Usage

1. Open `public/index.html` in your preferred web browser.
2. Fill in the sender and client details.
3. Add invoice items by clicking the "Add item" button. For each item, enter a name, quantity, and price.
4. Enter tax rate (%) if applicable.
5. Add optional notes for the invoice.
6. As you enter details, the invoice preview updates live.
7. Use the "Download PDF" button to print the invoice or save it as a PDF.
8. Alternatively, use the "Print" button to print a physical copy.

## Project Structure

- `public/index.html` - Main HTML page containing the invoice form and preview.
- `public/styles.css` - Cascading Style Sheets file implementing the clean and accessible UI design.
- `public/script.js` - JavaScript logic handling dynamic item management, live updates, and print/download functionality.

## Technical Details

- Responsive and accessible design with keyboard navigation and screen reader support.
- Uses modern CSS custom properties and grid layouts for a user-friendly interface.
- Entirely client-side; no backend or user data storage.
- Print and download features rely on the browser's native print dialog.

## License

This project is open source and free to use.

---

InvoiceBlink enables you to create invoices quickly without hassle — perfect for freelancers, small businesses, and anyone needing fast invoice generation.
