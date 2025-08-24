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

interface RechargeEmailProps {
    name: string;
    cardNo: string;
    rechargeAmount: number;
    pointsAdded: number;
    currentBalance: number;
}

export const RechargeEmail = ({
    name,
    cardNo,
    rechargeAmount,
    pointsAdded,
    currentBalance,
}: RechargeEmailProps) => (
    <Html>
        <Head />
        <Preview>Recharge Successful - Points Added to Your Kisna-Card!</Preview>
        <Body style={main}>
            <Container style={container}>
                <Section style={logoSection}>
                    <Text style={logoText}>KISNA-CARD</Text>
                </Section>

                <Section style={content}>
                    <Text style={heading}>💰 Recharge Successful!</Text>

                    <Text style={paragraph}>
                        Dear {name},
                    </Text>

                    <Text style={paragraph}>
                        Great news! Your recharge transaction has been processed successfully.
                        Your Kisna-Card has been recharged and points have been added to your account.
                    </Text>

                    <Section style={transactionBox}>
                        <Text style={transactionTitle}>🔄 Transaction Details</Text>
                        <Text style={cardInfo}>📇 Card: <strong>{cardNo}</strong></Text>
                        <Text style={amountInfo}>💵 Recharge Amount: <strong>₹{rechargeAmount}</strong></Text>
                        <Text style={pointsInfo}>⭐ Points Added: <strong>{pointsAdded} pts</strong></Text>
                        <Text style={balanceInfo}>💳 Current Balance: <strong>{currentBalance} pts</strong></Text>
                    </Section>

                    <Text style={paragraph}>
                        🎉 <strong>Your points are ready to use!</strong> You can now enjoy shopping
                        at your designated shop with your updated balance. Points never expire and
                        can be used for future transactions.
                    </Text>

                    <Text style={paragraph}>
                        💡 <strong>Quick Tip:</strong> Keep track of your spending and recharge regularly
                        to ensure uninterrupted shopping experiences. You can view your transaction
                        history anytime through your account.
                    </Text>

                    <Hr style={hr} />

                    <Text style={footer}>
                        Thank you for using Kisna-Card!<br />
                        The Kisna-Card Team
                    </Text>

                    <Text style={footer}>
                        Need help? Contact our support team for any assistance.
                    </Text>
                </Section>
            </Container>
        </Body>
    </Html>
);

export default RechargeEmail;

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
    color: "#2563eb",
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
    color: "#2563eb",
    textAlign: "center" as const,
    margin: "0 0 24px",
};

const paragraph = {
    fontSize: "16px",
    lineHeight: "1.4",
    color: "#484848",
    margin: "0 0 16px",
};

const transactionBox = {
    backgroundColor: "#eff6ff",
    border: "1px solid #bfdbfe",
    borderRadius: "8px",
    padding: "20px",
    margin: "20px 0",
    textAlign: "center" as const,
};

const transactionTitle = {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1d4ed8",
    margin: "0 0 16px",
};

const cardInfo = {
    fontSize: "14px",
    color: "#374151",
    margin: "8px 0",
};

const amountInfo = {
    fontSize: "16px",
    color: "#059669",
    margin: "8px 0",
    fontWeight: "500",
};

const pointsInfo = {
    fontSize: "16px",
    color: "#dc2626",
    margin: "8px 0",
    fontWeight: "500",
    backgroundColor: "#fef2f2",
    padding: "8px",
    borderRadius: "4px",
};

const balanceInfo = {
    fontSize: "16px",
    color: "#1d4ed8",
    margin: "8px 0",
    fontWeight: "500",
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