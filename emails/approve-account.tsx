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

interface ApproveAccountEmailProps {
    name: string;
    email: string;
    loginUrl?: string;
}

const baseUrl = process.env.NEXT_PUBLIC_API_URL

export const ApproveAccountEmail = ({
    name,
    email,
    loginUrl = `${baseUrl}/auth/signin`,
}: ApproveAccountEmailProps) => (
    <Html>
        <Head />
        <Preview>Your Kisna-Card Account Has Been Approved!</Preview>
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
                    <Text style={heading}>🎉 Account Approved!</Text>

                    <Text style={paragraph}>
                        Dear {name},
                    </Text>

                    <Text style={paragraph}>
                        Great news! Your Kisna-Card account has been approved by our admin team.
                        You can now access all features and start creating your digital business cards.
                    </Text>

                    <Text style={paragraph}>
                        Your account details:
                    </Text>

                    <Section style={detailsBox}>
                        <Text style={detailsText}>
                            <strong>Email:</strong> {email}<br />
                            <strong>Status:</strong> Active
                        </Text>
                    </Section>

                    <Section style={buttonSection}>
                        <Button style={button} href={loginUrl}>
                            Start Creating Cards
                        </Button>
                    </Section>

                    <Text style={paragraph}>
                        If you need any assistance getting started or have questions about using
                        Kisna-Card, our support team is here to help.
                    </Text>

                    <Hr style={hr} />

                    <Text style={footer}>
                        Welcome to the Kisna-Card community!<br />
                        The Kisna-Card Team
                    </Text>

                    <Text style={footer}>
                        Questions? Contact us at support@kisna-card.com<br />
                        <Link href="#" style={link}>Help Center</Link> |
                        <Link href="#" style={link}>Get Started Guide</Link>
                    </Text>
                </Section>
            </Container>
        </Body>
    </Html>
);

export default ApproveAccountEmail;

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
    color: "#22c55e",
    textAlign: "center" as const,
    margin: "0 0 24px",
};

const paragraph = {
    fontSize: "16px",
    lineHeight: "1.4",
    color: "#484848",
    margin: "0 0 16px",
};

const detailsBox = {
    backgroundColor: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "6px",
    padding: "16px",
    margin: "16px 0 24px",
};

const detailsText = {
    fontSize: "14px",
    lineHeight: "1.4",
    color: "#475569",
    margin: "0",
};

const buttonSection = {
    textAlign: "center" as const,
    margin: "32px 0",
};

const button = {
    backgroundColor: "#22c55e",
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
    color: "#22c55e",
    textDecoration: "none",
    margin: "0 4px",
};