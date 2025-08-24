import { Html, Head, Preview, Body, Container, Section, Text, Link } from "@react-email/components";


interface MagicLinkEmailProps {
    url: string;
    email?: string;
}

export function MagicLinkEmail({ url, email }: MagicLinkEmailProps) {
    return (
        <Html>
            <Head />
            <Preview>Sign in to Kisna Card with this magic link</Preview>
            <Body style={{ backgroundColor: '#f9f9f9', fontFamily: 'Arial, sans-serif' }}>
                <Container style={{ maxWidth: 480, margin: '40px auto', background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.05)', padding: 32 }}>
                    <Section>
                        <Text style={{ fontSize: 24, fontWeight: 700, color: '#333', marginBottom: 8 }}>Sign in to Kisna Card</Text>
                        <Text style={{ color: '#555', marginBottom: 24 }}>
                            {email ? `Hi ${email},` : 'Hello,'}
                            <br />
                            Click the button below to sign in securely.<br />
                            <b>This link is valid for 24 hours and can only be used once.</b>
                        </Text>
                        <Section style={{ textAlign: 'center', margin: '32px 0' }}>
                            <Link href={url} style={{
                                display: 'inline-block',
                                background: '#0070f3',
                                color: '#fff',
                                fontWeight: 600,
                                fontSize: 18,
                                padding: '12px 32px',
                                borderRadius: 6,
                                textDecoration: 'none',
                            }}>
                                Sign in to your account
                            </Link>
                        </Section>
                        <Text style={{ color: '#555', marginBottom: 24 }}>
                            If you did not request this email, you can safely ignore it.
                        </Text>
                        <Text style={{ fontSize: 12, color: '#aaa', marginTop: 32, textAlign: 'center' }}>
                            &copy; {new Date().getFullYear()} Kisna Card. All rights reserved.
                        </Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
}