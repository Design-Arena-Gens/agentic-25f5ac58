export const metadata = {
  title: 'Personal Profile | Futuristic Portfolio',
  description: 'A futuristic personal profile and portfolio',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
