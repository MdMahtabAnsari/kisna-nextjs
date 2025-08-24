import { Html, Head, Preview, Body, Container, Section, Text } from "@react-email/components";

interface OtpEmailProps {
    otp: string;
    name?: string;
}

export function OtpEmail({ otp, name }: OtpEmailProps) {
    return (
        <Html>
            <Head />
            <Preview>Your OTP for password reset</Preview>
            <Body style={{ backgroundColor: '#f9f9f9', fontFamily: 'Arial, sans-serif' }}>
                <Container style={{ maxWidth: 480, margin: '40px auto', background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.05)', padding: 32 }}>
                    <Section>
                        <Text style={{ fontSize: 24, fontWeight: 700, color: '#333', marginBottom: 8 }}>Password Reset Request</Text>
                        <Text style={{ color: '#555', marginBottom: 24 }}>
                            {name ? `Hi ${name},` : 'Hello,'}
                            <br />
                            You requested to reset your password. Please use the following OTP to proceed:
                        </Text>
                        <Text style={{ fontSize: 32, fontWeight: 700, letterSpacing: 4, color: '#0070f3', margin: '24px 0', textAlign: 'center' }}>{otp}</Text>
                        <Text style={{ color: '#555', marginBottom: 8 }}>
                            This OTP is valid for <b>10 minutes</b>.
                        </Text>
                        <Text style={{ color: '#555', marginBottom: 24 }}>
                            If you did not request a password reset, you can safely ignore this email.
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