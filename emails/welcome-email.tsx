import {
    Body,
    Button,
    Container,
    Head,
    Hr,
    Html,
    Img,
    Link,
    Preview,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";

interface WelcomeEmailProps {
    name: string;
    email: string;
    loginUrl?: string;
}

const baseUrl = process.env.NEXT_PUBLIC_API_URL

export const WelcomeEmail = ({
    name,
    email,
    loginUrl = `${baseUrl}/auth/signin`,
}: WelcomeEmailProps) => (
    <Html>
        <Head />
        <Preview>Welcome to Kisna-Card - Your Digital Business Card Solution</Preview>
        <Body style={main}>
            <Container style={container}>
                <Section style={logoSection}>
                    <Img
                        src={`${baseUrl}/logo.png`}
                        width="150"
                        height="50"
                        alt="Kisna-Card"
                        style={logo}
                    />
                </Section>

                <Section style={content}>
                    <Text style={heading}>Welcome to Kisna-Card, {name}!</Text>

                    <Text style={paragraph}>
                        Congratulations! Your account has been successfully created by our admin team.
                        We&apos;re excited to have you join the Kisna-Card family.
                    </Text>

                    <Text style={paragraph}>
                        Kisna-Card is your modern digital business card solution that helps you
                        share your contact information instantly and network more effectively.
                    </Text>

                    <Section style={buttonSection}>
                        <Button style={button} href={loginUrl}>
                            Access Your Account
                        </Button>
                    </Section>

                    <Text style={paragraph}>
                        Your registered email address is: <strong>{email}</strong>
                    </Text>

                    <Text style={paragraph}>
                        If you have any questions or need assistance getting started,
                        please don&apos;t hesitate to reach out to our support team.
                    </Text>

                    <Hr style={hr} />

                    <Text style={footer}>
                        Best regards,<br />
                        The Kisna-Card Team
                    </Text>

                    <Text style={footer}>
                        Follow us on social media for updates and tips:<br />
                        <Link href="#" style={link}>Facebook</Link> |
                        <Link href="#" style={link}>Twitter</Link> |
                        <Link href="#" style={link}>LinkedIn</Link>
                    </Text>
                </Section>
            </Container>
        </Body>
    </Html>
);

export default WelcomeEmail;

const main = {
    backgroundColor: "#f6f9fc",
    fontFamily:
        '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
    backgroundColor: "#ffffff",
    margin: "0 auto",
    padding: "20px 0 48px",
    marginBottom: "64px",
    maxWidth: "600px",
};

const logoSection = {
    padding: "32px 32px 0",
    textAlign: "center" as const,
};

const logo = {
    margin: "0 auto",
};

const content = {
    padding: "32px 32px 0",
};

const heading = {
    fontSize: "28px",
    lineHeight: "1.3",
    fontWeight: "700",
    color: "#484848",
    textAlign: "center" as const,
    margin: "0 0 24px",
};

const paragraph = {
    fontSize: "16px",
    lineHeight: "1.4",
    color: "#484848",
    margin: "0 0 16px",
};

const buttonSection = {
    textAlign: "center" as const,
    margin: "32px 0",
};

const button = {
    backgroundColor: "#5469d4",
    borderRadius: "4px",
    color: "#fff",
    fontSize: "16px",
    textDecoration: "none",
    textAlign: "center" as const,
    display: "inline-block",
    width: "200px",
    padding: "14px 7px",
    fontWeight: "600",
};

const hr = {
    borderColor: "#e6ebf1",
    margin: "32px 0",
};

const footer = {
    color: "#8898aa",
    fontSize: "14px",
    lineHeight: "1.4",
    textAlign: "center" as const,
    margin: "16px 0 0",
};

const link = {
    color: "#5469d4",
    textDecoration: "none",
    margin: "0 4px",
};