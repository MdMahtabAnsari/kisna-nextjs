import {
    Body,
    Container,
    Head,
    Hr,
    Html,
    Link,
    Preview,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";

interface ApproveCardEmailProps {
    name: string;
    cardNo: string;
    shopName: string;
    shopAddress: string;
}
export const ApproveCardEmail = ({
    name,
    cardNo,
    shopName,
    shopAddress,
}: ApproveCardEmailProps) => (
    <Html>
        <Head />
        <Preview>Your Kisna-Card Has Been Approved - Ready for Transactions!</Preview>
        <Body style={main}>
            <Container style={container}>
                <Section style={logoSection}>
                    <Text style={logoText}>KISNA-CARD</Text>
                </Section>

                <Section style={content}>
                    <Text style={heading}>✅ Card Approved!</Text>

                    <Text style={paragraph}>
                        Dear {name},
                    </Text>

                    <Text style={paragraph}>
                        Excellent news! Your digital business card &quot;{cardNo}&quot; has been reviewed
                        and approved by our admin team. Your card is now active and ready for
                        transactions at your designated shop!
                    </Text>

                    <Section style={cardBox}>
                        <Text style={cardTitle}>📇 {cardNo}</Text>
                        <Text style={cardStatus}>Status: <span style={statusActive}>Active & Ready for Transactions</span></Text>
                        <Text style={shopBound}>🏪 Bound to: <strong>{shopName}</strong></Text>
                        <Text style={shopAddressStyle}>📍 Address: {shopAddress}</Text>
                    </Section>

                    <Text style={paragraph}>
                        🛍️ <strong>Exclusive Shop Access:</strong> Your approved card is specifically
                        bound to <strong>{shopName}</strong> located at {shopAddress} and can only be used for transactions
                        at this designated location. Simply present your digital card for quick
                        and secure payments.
                    </Text>


                    <Text style={paragraph}>
                        Need to make updates to your card? You can edit through your dashboard.
                        Please note that significant changes may require re-approval before
                        transactions can resume at {shopName}.
                    </Text>

                    <Hr style={hr} />

                    <Text style={footer}>
                        Start shopping with your approved Kisna-Card at {shopName}!<br />
                        The Kisna-Card Team
                    </Text>

                    <Text style={footer}>
                        <Link href="#" style={link}>Shop Details</Link> |
                        <Link href="#" style={link}>Transaction History</Link> |
                        <Link href="#" style={link}>Support</Link>
                    </Text>
                </Section>
            </Container>
        </Body>
    </Html>
);

export default ApproveCardEmail;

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
    color: "#16a34a",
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
    color: "#16a34a",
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

const cardStatus = {
    fontSize: "14px",
    color: "#374151",
    margin: "0 0 8px",
};

const shopBound = {
    fontSize: "14px",
    color: "#15803d",
    margin: "0",
    backgroundColor: "#dcfce7",
    padding: "8px",
    borderRadius: "4px",
    marginTop: "8px",
};

const shopAddressStyle = {
    fontSize: "13px",
    color: "#6b7280",
    margin: "8px 0 0",
    fontStyle: "italic",
};

const statusActive = {
    color: "#16a34a",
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
    color: "#16a34a",
    textDecoration: "none",
    margin: "0 4px",
};