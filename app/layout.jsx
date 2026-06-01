"use client";
import "./globals.css";
import StoreProvider from "./StoreProvider";

export default function PublicLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
