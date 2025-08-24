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

interface BlockCardEmailProps {
    name: string;
    cardNo: string;
    blockDate?: string;
    contactEmail?: string;
}

export const BlockCardEmail = ({
    name,
    cardNo = "CARD-12345",
    blockDate = new Date().toLocaleDateString(),
    contactEmail = "support@kisna-card.com",
}: BlockCardEmailProps) => (
    <Html>
        <Head />
        <Preview>Important: Your Kisna-Card Has Been Blocked</Preview>
        <Body style={main}>
            <Container style={container}>
                <Section style={logoSection}>
                    <Text style={logoText}>KISNA-CARD</Text>
                </Section>

                <Section style={content}>
                    <Text style={heading}>🚫 Card Blocked</Text>

                    <Text style={paragraph}>
                        Dear {name},
                    </Text>

                    <Text style={paragraph}>
                        We are writing to inform you that your Kisna-Card has been blocked by our admin team.
                        This action has been taken to protect your account and ensure security.
                    </Text>

                    <Section style={alertBox}>
                        <Text style={alertTitle}>⚠️ Card Status Update</Text>
                        <Text style={cardInfo}>📇 Card Number: <strong>{cardNo}</strong></Text>
                        <Text style={statusInfo}>Status: <span style={statusBlocked}>BLOCKED</span></Text>
                        <Text style={cardInfo}>Block Date: <strong>{blockDate}</strong></Text>
                    </Section>

                    <Text style={paragraph}>
                        🔒 <strong>What this means:</strong> Your card can no longer be used for transactions
                        at any partner shops. All pending transactions have been cancelled and your card
                        is temporarily suspended.
                    </Text>

                    <Text style={paragraph}>
                        📞 <strong>Next Steps:</strong> If you have any questions or believe this action was taken in error,
                        please contact our support team. We are here to help resolve any issues.
                    </Text>

                    <Section style={contactBox}>
                        <Text style={contactTitle}>📧 Need Help?</Text>
                        <Text style={contactInfo}>Email: <strong>{contactEmail}</strong></Text>
                        <Text style={contactInfo}>Response Time: Within 24 hours</Text>
                        <Text style={contactInfo}>Please include your card number in your message</Text>
                    </Section>

                    <Text style={paragraph}>
                        🔄 <strong>Reactivation:</strong> Once any issues are resolved, your card can be
                        reactivated by our admin team. You will receive a confirmation email when your
                        card status is updated.
                    </Text>

                    <Hr style={hr} />

                    <Text style={footer}>
                        We apologize for any inconvenience caused.<br />
                        The Kisna-Card Security Team
                    </Text>

                    <Text style={footer}>
                        This is an automated security notification.
                    </Text>
                </Section>
            </Container>
        </Body>
    </Html>
);

export default BlockCardEmail;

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

const cardInfo = {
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