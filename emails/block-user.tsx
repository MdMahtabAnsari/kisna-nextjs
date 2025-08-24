import {
    Body,
    Container,
    Head,
    Hr,
    Html,
    Preview,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";

interface BlockUserEmailProps {
    name: string;
    email: string;
    blockDate?: string;
    contactEmail?: string;
}

export const BlockUserEmail = ({
    name,
    email,
    blockDate = new Date().toLocaleDateString(),
    contactEmail = "support@kisna-card.com",
}: BlockUserEmailProps) => (
    <Html>
        <Head />
        <Preview>Important: Your Kisna-Card Account Has Been Blocked</Preview>
        <Body style={main}>
            <Container style={container}>
                <Section style={logoSection}>
                    <Text style={logoText}>KISNA-CARD</Text>
                </Section>

                <Section style={content}>
                    <Text style={heading}>🚫 Account Blocked</Text>

                    <Text style={paragraph}>
                        Dear {name},
                    </Text>

                    <Text style={paragraph}>
                        We regret to inform you that your Kisna-Card account has been blocked by our
                        administration team. This action has been taken after careful review and
                        consideration of your account activity.
                    </Text>

                    <Section style={alertBox}>
                        <Text style={alertTitle}>⚠️ Account Status Update</Text>
                        <Text style={accountInfo}>👤 Account: <strong>{email}</strong></Text>
                        <Text style={statusInfo}>Status: <span style={statusBlocked}>BLOCKED</span></Text>
                        <Text style={accountInfo}>Block Date: <strong>{blockDate}</strong></Text>
                    </Section>

                    <Text style={paragraph}>
                        🔒 <strong>What this means:</strong> Your account access has been suspended.
                        You will no longer be able to:
                    </Text>

                    <Text style={paragraph}>
                        • Log into your Kisna-Card account<br />
                        • Use any associated cards for transactions<br />
                        • Access your dashboard or account features<br />
                        • Create new cards or manage existing ones
                    </Text>

                    <Text style={paragraph}>
                        📞 <strong>Appeal Process:</strong> If you believe this action was taken in error
                        or would like to appeal this decision, you may contact our support team. Please
                        provide detailed information about your case.
                    </Text>

                    <Section style={contactBox}>
                        <Text style={contactTitle}>📧 Contact Support</Text>
                        <Text style={contactInfo}>Email: <strong>{contactEmail}</strong></Text>
                        <Text style={contactInfo}>Subject: Account Block Appeal - {email}</Text>
                        <Text style={contactInfo}>Response Time: Within 48 hours</Text>
                        <Text style={contactInfo}>Include: Account details in your message</Text>
                    </Section>

                    <Text style={paragraph}>
                        ⚖️ <strong>Account Review:</strong> All account blocks are subject to review.
                        Depending on the circumstances, accounts may be reactivated if the issues
                        are resolved and terms are met.
                    </Text>

                    <Text style={paragraph}>
                        We take account security and compliance seriously to protect all our users
                        and maintain the integrity of our platform.
                    </Text>

                    <Hr style={hr} />

                    <Text style={footer}>
                        We appreciate your understanding in this matter.<br />
                        The Kisna-Card Security Team
                    </Text>

                    <Text style={footer}>
                        This is an automated security notification from Kisna-Card.
                    </Text>
                </Section>
            </Container>
        </Body>
    </Html>
);

export default BlockUserEmail;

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

const logoText = {
    fontSize: "24px",
    fontWeight: "700",
    color: "#dc2626",
    letterSpacing: "2px",
    margin: "0",
};

const content = {
    padding: "32px 32px 0",
};

const heading = {
    fontSize: "28px",
    lineHeight: "1.3",
    fontWeight: "700",
    color: "#dc2626",
    textAlign: "center" as const,
    margin: "0 0 24px",
};

const paragraph = {
    fontSize: "16px",
    lineHeight: "1.4",
    color: "#484848",
    margin: "0 0 16px",
};

const alertBox = {
    backgroundColor: "#fef2f2",
    border: "2px solid #fecaca",
    borderRadius: "8px",
    padding: "20px",
    margin: "20px 0",
    textAlign: "center" as const,
};

const alertTitle = {
    fontSize: "18px",
    fontWeight: "600",
    color: "#991b1b",
    margin: "0 0 16px",
};

const accountInfo = {
    fontSize: "14px",
    color: "#374151",
    margin: "8px 0",
};

const statusInfo = {
    fontSize: "16px",
    color: "#374151",
    margin: "12px 0",
};

const statusBlocked = {
    color: "#dc2626",
    fontWeight: "700",
    backgroundColor: "#fee2e2",
    padding: "4px 8px",
    borderRadius: "4px",
};

const contactBox = {
    backgroundColor: "#f0f9ff",
    border: "1px solid #bae6fd",
    borderRadius: "8px",
    padding: "20px",
    margin: "20px 0",
    textAlign: "center" as const,
};

const contactTitle = {
    fontSize: "18px",
    fontWeight: "600",
    color: "#0369a1",
    margin: "0 0 16px",
};

const contactInfo = {
    fontSize: "14px",
    color: "#374151",
    margin: "8px 0",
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