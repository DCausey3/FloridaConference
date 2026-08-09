import type { Metadata } from 'next';
import Home from './pages/Home';
import { EventAnnouncementModal } from "@/components/EventModal";

export const metadata: Metadata = {
    title: 'Florida Conference Lay Organization | Home',
    description: 'Empowering lay members to serve, lead, and strengthen the African Methodist Episcopal Churches throughout the 11th Episcopal District.',
};

export default function Page() {
    return (
        <>
            <EventAnnouncementModal />
            <Home />
        </>
    );
}

// src/app/page.tsx
// src/app/page.tsx
// export default function ComingSoon() {
//     const brandBlue = "#004a99";
//
//     return (
//         <div style={{
//             display: 'flex',
//             flexDirection: 'column',
//             alignItems: 'center',
//             justifyContent: 'center',
//             height: '100vh',
//             fontFamily: 'system-ui, -apple-system, sans-serif',
//             textAlign: 'center',
//             padding: '20px',
//             backgroundColor: '#f9f9f9'
//         }}>
//             <div style={{
//                 backgroundColor: brandBlue,
//                 color: '#ffffff',
//                 padding: '40px',
//                 borderRadius: '12px',
//                 boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
//                 maxWidth: '600px'
//             }}>
//                 <h1 style={{ margin: 0, fontSize: '2rem', textTransform: 'uppercase' }}>
//                     Florida Conference Lay Organization
//                 </h1>
//                 <div style={{ height: '2px', backgroundColor: '#ffffff', margin: '20px 0', opacity: 0.3 }} />
//                 <h2 style={{ fontSize: '1.5rem', fontWeight: '400' }}>Something Exciting is Coming</h2>
//                 <p style={{ fontSize: '1.1rem', opacity: 0.9, lineHeight: '1.6' }}>
//                     We are currently building the new digital home for the Florida Conference.
//                     Please check back soon for updates.
//                 </p>
//             </div>
//
//             <footer style={{ marginTop: '20px', color: '#999', fontSize: '0.9rem' }}>
//                 &copy; {new Date().getFullYear()} Florida Conference Lay Organization
//             </footer>
//         </div>
//     );
// }