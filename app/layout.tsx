import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Smart Rover · VIT ECE3001',
  description:
    'Web simulator of the Smart Rover with 3D LiDAR, ultrasonic sensor and ESP8266 data logger.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/rover-icon.svg" type="image/svg+xml" />
      </head>
      <body className="bg-rover-bg">{children}</body>
    </html>
  );
}
