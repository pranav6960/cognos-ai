// src/components/layout/Footer.tsx
import { APP_NAME } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-6 text-center text-sm text-muted-foreground">
        <p>
          &copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.
        </p>
        <p>Your daily dose of mental wellness.</p>
      </div>
    </footer>
  );
}
