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

interface TransactionItem {
    id: string;
    productName: string;
    productPrice: number;
    quantity: number;
    pointsUsed: number;
    total: number;
}

interface TransactionReceiptEmailProps {
   name: string;
    cardNo: string;
    transactions: TransactionItem[];
    totalPointsUsed: number;
    remainingBalance: number;
    shopName: string;
    transactionDate?: string;
}

export const TransactionReceiptEmail = ({
    name,
    cardNo,
    transactions = [],
    totalPointsUsed,
    remainingBalance,
    shopName,
    transactionDate = new Date().toLocaleDateString(),
}: TransactionReceiptEmailProps) => (
    <Html>
        <Head />
        <Preview>Transaction Receipt - Your Kisna-Card Purchase</Preview>
        <Body style={main}>
            <Container style={container}>
                <Section style={logoSection}>
                    <Text style={logoText}>KISNA-CARD</Text>
                </Section>

                <Section style={content}>
                    <Text style={heading}>🧾 Transaction Receipt</Text>

                    <Text style={paragraph}>
                        Dear {name},
                    </Text>

                    <Text style={paragraph}>
                        Thank you for your purchase! Your transaction has been completed successfully.
                        Here are the details of your purchase:
                    </Text>

                    <Section style={receiptBox}>
                        <Text style={receiptTitle}>📋 Purchase Details</Text>
                        <Text style={receiptInfo}>📇 Card: <strong>{cardNo}</strong></Text>
                        <Text style={receiptInfo}>🏪 Shop: <strong>{shopName}</strong></Text>
                        <Text style={receiptInfo}>📅 Date: <strong>{transactionDate}</strong></Text>
                    </Section>

                    <Section style={itemsSection}>
                        <Text style={itemsTitle}>🛍️ Items Purchased</Text>
                        {transactions.map((item) => (
                            <Section key={item.id} style={itemBox}>
                                <Text style={itemName}>{item.productName}</Text>
                                <Text style={itemDetails}>
                                    Price: ₹{item.productPrice.toString()} × {item.quantity} = <strong>₹{item.total.toString()}</strong>
                                </Text>
                                <Text style={pointsUsed}>Points Used: {item.pointsUsed.toString()} pts</Text>
                            </Section>
                        ))}
                    </Section>

                    <Section style={summaryBox}>
                        <Text style={summaryTitle}>💰 Transaction Summary</Text>
                      Total Items: <strong>{transactions.reduce((sum, item) => sum + item.quantity, 0)}</strong>
                        <Text style={summaryItem}>Total Points Used: <strong>{totalPointsUsed} pts</strong></Text>
                        <Text style={balanceInfo}>Remaining Balance: <strong>{remainingBalance} pts</strong></Text>
                    </Section>

                    <Text style={paragraph}>
                        🎉 <strong>Transaction Successful!</strong> Your purchase has been completed and 
                        the points have been deducted from your card. Keep your receipt for your records.
                    </Text>

                    <Text style={paragraph}>
                        💡 <strong>Need more points?</strong> You can recharge your card anytime to continue 
                        enjoying seamless shopping experiences at {shopName}.
                    </Text>

                    <Hr style={hr} />

                    <Text style={footer}>
                        Thank you for choosing Kisna-Card!<br />
                        The Kisna-Card Team
                    </Text>

                    <Text style={footer}>
                        Questions about your purchase? Contact {shopName} or our support team.
                    </Text>
                </Section>
            </Container>
        </Body>
    </Html>
);

export default TransactionReceiptEmail;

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
    color: "#7c3aed",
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
    color: "#7c3aed",
    textAlign: "center" as const,
    margin: "0 0 24px",
};

const paragraph = {
    fontSize: "16px",
    lineHeight: "1.4",
    color: "#484848",
    margin: "0 0 16px",
};

const receiptBox = {
    backgroundColor: "#faf5ff",
    border: "1px solid #d8b4fe",
    borderRadius: "8px",
    padding: "20px",
    margin: "20px 0",
    textAlign: "center" as const,
};

const receiptTitle = {
    fontSize: "18px",
    fontWeight: "600",
    color: "#6b21a8",
    margin: "0 0 16px",
};

const receiptInfo = {
    fontSize: "14px",
    color: "#374151",
    margin: "8px 0",
};

const itemsSection = {
    margin: "24px 0",
};

const itemsTitle = {
    fontSize: "18px",
    fontWeight: "600",
    color: "#374151",
    margin: "0 0 16px",
    textAlign: "center" as const,
};

const itemBox = {
    backgroundColor: "#f9fafb",
    border: "1px solid #e5e7eb",
    borderRadius: "6px",
    padding: "16px",
    margin: "12px 0",
};

const itemName = {
    fontSize: "16px",
    fontWeight: "600",
    color: "#111827",
    margin: "0 0 8px",
};

const itemDetails = {
    fontSize: "14px",
    color: "#374151",
    margin: "4px 0",
};

const pointsUsed = {
    fontSize: "14px",
    color: "#7c3aed",
    margin: "4px 0",
    fontWeight: "500",
};

const summaryBox = {
    backgroundColor: "#fef3c7",
    border: "1px solid #fbbf24",
    borderRadius: "8px",
    padding: "20px",
    margin: "24px 0",
    textAlign: "center" as const,
};

const summaryTitle = {
    fontSize: "18px",
    fontWeight: "600",
    color: "#92400e",
    margin: "0 0 16px",
};

const summaryItem = {
    fontSize: "16px",
    color: "#374151",
    margin: "8px 0",
};

const balanceInfo = {
    fontSize: "16px",
    color: "#059669",
    margin: "8px 0",
    fontWeight: "600",
    backgroundColor: "#ecfdf5",
    padding: "8px",
    borderRadius: "4px",
    marginTop: "12px",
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