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

interface RejectCardEmailProps {
    name: string;
    cardNo: string;
    rejectDate?: string;
    contactEmail?: string;
}

export const RejectCardEmail = ({
    name,
    cardNo,
    rejectDate = new Date().toLocaleDateString(),
    contactEmail = "support@kisna-card.com",
}: RejectCardEmailProps) => (
    <Html>
        <Head />
        <Preview>Your Kisna-Card Application Has Been Rejected</Preview>
        <Body style={main}>
            <Container style={container}>
                <Section style={logoSection}>
                    <Text style={logoText}>KISNA-CARD</Text>
                </Section>

                <Section style={content}>
                    <Text style={heading}>❌ Card Application Rejected</Text>

                    <Text style={paragraph}>
                        Dear {name},
                    </Text>

                    <Text style={paragraph}>
                        We regret to inform you that your Kisna-Card application for card number &quot;{cardNo}&quot; has been rejected by our admin team.
                    </Text>

                    <Section style={alertBox}>
                        <Text style={alertTitle}>Application Status</Text>
                        <Text style={cardInfo}>Card Number: <strong>{cardNo}</strong></Text>
                        <Text style={cardInfo}>Date: <strong>{rejectDate}</strong></Text>
                        <Text style={cardInfo}>Status: <span style={statusRejected}>REJECTED</span></Text>
                    </Section>

                    <Text style={paragraph}>
                        If you believe this decision was made in error or would like to provide additional information, please contact our support team for further assistance.
                    </Text>

                    <Section style={contactBox}>
                        <Text style={contactTitle}>Contact Support</Text>
                        <Text style={contactInfo}>Email: <strong>{contactEmail}</strong></Text>
                        <Text style={contactInfo}>Please include your card number and details in your message.</Text>
                    </Section>

                    <Hr style={hr} />

                    <Text style={footer}>
                        Thank you for your interest in Kisna-Card.<br />
                        The Kisna-Card Team
                    </Text>
                </Section>
            </Container>
        </Body>
    </Html>
);

export default RejectCardEmail;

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

const statusRejected = {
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