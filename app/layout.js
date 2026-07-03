import './globals.css'

export const metadata = {
  title: 'NYX SMP',
  description: 'Premium Minecraft SMP experience'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}