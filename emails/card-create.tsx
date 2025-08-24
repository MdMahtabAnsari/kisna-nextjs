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

interface CardCreatedEmailProps {
    name: string;
    cardNo: string;
    createDate?: string;
    contactEmail?: string;
}

export const CardCreatedEmail = ({
    name,
    cardNo,
    createDate = new Date().toLocaleDateString(),
    contactEmail = "support@kisna-card.com",
}: CardCreatedEmailProps) => (
    <Html>
        <Head />
        <Preview>Your Kisna-Card Has Been Created Successfully</Preview>
        <Body style={main}>
            <Container style={container}>
                <Section style={logoSection}>
                    <Text style={logoText}>KISNA-CARD</Text>
                </Section>

                <Section style={content}>
                    <Text style={heading}>🎉 Card Created Successfully!</Text>

                    <Text style={paragraph}>
                        Dear {name},
                    </Text>

                    <Text style={paragraph}>
                        Congratulations! Your Kisna-Card has been created successfully. You can now use your card for transactions at designated shops and enjoy all the benefits Kisna-Card offers.
                    </Text>

                    <Section style={cardBox}>
                        <Text style={cardTitle}>📇 Card Number: <strong>{cardNo}</strong></Text>
                        <Text style={cardInfo}>Creation Date: <strong>{createDate}</strong></Text>
                        <Text style={cardStatus}>Status: <span style={statusCreated}>CREATED</span></Text>
                    </Section>

                    <Text style={paragraph}>
                        If you have any questions or need assistance, feel free to contact our support team.
                    </Text>

                    <Section style={contactBox}>
                        <Text style={contactTitle}>Contact Support</Text>
                        <Text style={contactInfo}>Email: <strong>{contactEmail}</strong></Text>
                    </Section>

                    <Hr style={hr} />

                    <Text style={footer}>
                        Thank you for choosing Kisna-Card!<br />
                        The Kisna-Card Team
                    </Text>
                </Section>
            </Container>
        </Body>
    </Html>
);

export default CardCreatedEmail;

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
    color: "#22c55e",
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

const cardBox = {
    backgroundColor: "#f0fdf4",
    border: "1px solid #bbf7d0",
    borderRadius: "8px",
    padding: "20px",
    margin: "20px 0",
    textAlign: "center" as const,
};

const cardTitle = {
    fontSize: "18px",
    fontWeight: "600",
    color: "#15803d",
    margin: "0 0 8px",
};

const cardInfo = {
    fontSize: "14px",
    color: "#374151",
    margin: "8px 0",
};

const cardStatus = {
    fontSize: "14px",
    color: "#22c55e",
    margin: "8px 0",
};

const statusCreated = {
    color: "#f59e42",
    fontWeight: "700",
    backgroundColor: "#fef3c7",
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
    margin: "32px 0 0",
};