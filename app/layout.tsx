import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'VICE STORE | احجز رحلتك إلى فايس سيتي',description:'متجر ألعاب بطابع فايس سيتي. اكتشف الإصدارات واختر نسختك المفضلة.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ar" dir="rtl"><body>{children}</body></html>}
