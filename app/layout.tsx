import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Mohammed Sajid | Aspiring Data Scientist',description:'AI and Data Science student exploring machine learning, analytics and cloud applications.'};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
