-- Sample Data for Kisna Reward Card System
-- Execute this script after setup.sql to populate with test data

-- Insert sample users
INSERT INTO users (id, email, password_hash, name, phone, role) VALUES
-- Customers (password: customer123)
('11111111-1111-1111-1111-111111111111', 'john@example.com', '$2b$10$rQ8YvFQDfO7Pl1mD6Z9m8eXjL5X9v8vF6.Y5.8xX5.5J1L3.8xX5.', 'John Doe', '+91-9876543210', 'CUSTOMER'),
('22222222-2222-2222-2222-222222222222', 'jane@example.com', '$2b$10$rQ8YvFQDfO7Pl1mD6Z9m8eXjL5X9v8vF6.Y5.8xX5.5J1L3.8xX5.', 'Jane Smith', '+91-9876543211', 'CUSTOMER'),
('33333333-3333-3333-3333-333333333333', 'mike@example.com', '$2b$10$rQ8YvFQDfO7Pl1mD6Z9m8eXjL5X9v8vF6.Y5.8xX5.5J1L3.8xX5.', 'Mike Johnson', '+91-9876543212', 'CUSTOMER'),

-- Shop Owners (password: shop123)
('44444444-4444-4444-4444-444444444444', 'owner1@shop.com', '$2b$10$rQ8YvFQDfO7Pl1mD6Z9m8eXjL5X9v8vF6.Y5.8xX5.5J1L3.8xX5.', 'Shop Owner 1', '+91-9876543213', 'SHOP_OWNER'),
('55555555-5555-5555-5555-555555555555', 'owner2@shop.com', '$2b$10$rQ8YvFQDfO7Pl1mD6Z9m8eXjL5X9v8vF6.Y5.8xX5.5J1L3.8xX5.', 'Shop Owner 2', '+91-9876543214', 'SHOP_OWNER')

ON CONFLICT (email) DO NOTHING;

-- Insert sample shops
INSERT INTO shops (id, name, address, phone, email, owner_id) VALUES
('66666666-6666-6666-6666-666666666666', 'Kisna Jewellery Main Store', '123 Main Street, Mumbai, Maharashtra', '+91-22-12345678', 'main@kisna.com', '44444444-4444-4444-4444-444444444444'),
('77777777-7777-7777-7777-777777777777', 'Kisna Jewellery Branch', '456 Park Avenue, Delhi, NCR', '+91-11-87654321', 'branch@kisna.com', '55555555-5555-5555-5555-555555555555')

ON CONFLICT (id) DO NOTHING;

-- Insert sample cards
INSERT INTO cards (id, card_number, customer_id, status, card_type, balance, points, expiry_date) VALUES
('88888888-8888-8888-8888-888888888888', '1234567890123456', '11111111-1111-1111-1111-111111111111', 'ACTIVE', 'GOLD', 5000.00, 2500, '2025-12-31'),
('99999999-9999-9999-9999-999999999999', '2345678901234567', '22222222-2222-2222-2222-222222222222', 'ACTIVE', 'SILVER', 3000.00, 1500, '2025-12-31'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '3456789012345678', '33333333-3333-3333-3333-333333333333', 'ACTIVE', 'PLATINUM', 10000.00, 5000, '2025-12-31')

ON CONFLICT (card_number) DO NOTHING;

-- Insert sample transactions
INSERT INTO transactions (id, card_id, shop_id, amount, transaction_type, status, description, reference_number, points_earned, created_by) VALUES
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '88888888-8888-8888-8888-888888888888', '66666666-6666-6666-6666-666666666666', 2500.00, 'PURCHASE', 'COMPLETED', 'Gold Necklace Purchase', 'TXN001', 250, '44444444-4444-4444-4444-444444444444'),
('cccccccc-cccc-cccc-cccc-cccccccccccc', '99999999-9999-9999-9999-999999999999', '77777777-7777-7777-7777-777777777777', 1500.00, 'PURCHASE', 'COMPLETED', 'Silver Ring Purchase', 'TXN002', 150, '55555555-5555-5555-5555-555555555555'),
('dddddddd-dddd-dddd-dddd-dddddddddddd', '88888888-8888-8888-8888-888888888888', NULL, 5000.00, 'RECHARGE', 'COMPLETED', 'Card Recharge', 'TXN003', 0, '11111111-1111-1111-1111-111111111111'),
('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '66666666-6666-6666-6666-666666666666', 7500.00, 'PURCHASE', 'COMPLETED', 'Diamond Earrings', 'TXN004', 750, '44444444-4444-4444-4444-444444444444')

ON CONFLICT (reference_number) DO NOTHING;

-- Insert sample recharge records
INSERT INTO recharge (id, card_id, amount, payment_method, payment_reference, status, processed_by) VALUES
('ffffffff-ffff-ffff-ffff-ffffffffffff', '88888888-8888-8888-8888-888888888888', 5000.00, 'UPI', 'UPI123456789', 'COMPLETED', '44444444-4444-4444-4444-444444444444'),
('gggggggg-gggg-gggg-gggg-gggggggggggg', '99999999-9999-9999-9999-999999999999', 3000.00, 'CARD', 'CARD987654321', 'COMPLETED', '55555555-5555-5555-5555-555555555555'),
('hhhhhhhh-hhhh-hhhh-hhhh-hhhhhhhhhhhh', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 10000.00, 'NET_BANKING', 'NB456789123', 'COMPLETED', '44444444-4444-4444-4444-444444444444')

ON CONFLICT (id) DO NOTHING;

-- Insert sample payment records
INSERT INTO payments (id, recharge_id, amount, payment_method, payment_gateway, gateway_transaction_id, status) VALUES
('iiiiiiii-iiii-iiii-iiii-iiiiiiiiiiii', 'ffffffff-ffff-ffff-ffff-ffffffffffff', 5000.00, 'UPI', 'Razorpay', 'pay_razorpay123456', 'COMPLETED'),
('jjjjjjjj-jjjj-jjjj-jjjj-jjjjjjjjjjjj', 'gggggggg-gggg-gggg-gggg-gggggggggggg', 3000.00, 'CARD', 'Stripe', 'pi_stripe789012', 'COMPLETED'),
('kkkkkkkk-kkkk-kkkk-kkkk-kkkkkkkkkkkk', 'hhhhhhhh-hhhh-hhhh-hhhh-hhhhhhhhhhhh', 10000.00, 'NET_BANKING', 'PayU', 'payu_345678901', 'COMPLETED')

ON CONFLICT (id) DO NOTHING;

-- Insert sample system logs
INSERT INTO system_logs (user_id, action, resource_type, resource_id, level) VALUES
('00000000-0000-0000-0000-000000000001', 'USER_LOGIN', 'AUTH', '00000000-0000-0000-0000-000000000001', 'INFO'),
('11111111-1111-1111-1111-111111111111', 'CARD_TRANSACTION', 'TRANSACTION', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'INFO'),
('22222222-2222-2222-2222-222222222222', 'CARD_RECHARGE', 'RECHARGE', 'gggggggg-gggg-gggg-gggg-gggggggggggg', 'INFO'),
('44444444-4444-4444-4444-444444444444', 'SHOP_TRANSACTION', 'TRANSACTION', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'INFO');

-- Update card balances based on transactions
UPDATE cards 
SET balance = CASE 
    WHEN id = '88888888-8888-8888-8888-888888888888' THEN 2500.00  -- 5000 recharge - 2500 purchase
    WHEN id = '99999999-9999-9999-9999-999999999999' THEN 1500.00  -- 3000 recharge - 1500 purchase
    WHEN id = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa' THEN 2500.00  -- 10000 recharge - 7500 purchase
END
WHERE id IN (
    '88888888-8888-8888-8888-888888888888',
    '99999999-9999-9999-9999-999999999999',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
);

-- Update card points based on transactions
UPDATE cards 
SET points = CASE 
    WHEN id = '88888888-8888-8888-8888-888888888888' THEN 250   -- Points from purchase
    WHEN id = '99999999-9999-9999-9999-999999999999' THEN 150   -- Points from purchase
    WHEN id = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa' THEN 750   -- Points from purchase
END
WHERE id IN (
    '88888888-8888-8888-8888-888888888888',
    '99999999-9999-9999-9999-999999999999',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
);

-- Verify data insertion
SELECT 'Total Users' as item, COUNT(*) as count FROM users
UNION ALL
SELECT 'Total Shops', COUNT(*) FROM shops
UNION ALL
SELECT 'Total Cards', COUNT(*) FROM cards
UNION ALL
SELECT 'Total Transactions', COUNT(*) FROM transactions
UNION ALL
SELECT 'Total Recharges', COUNT(*) FROM recharge
UNION ALL
SELECT 'Total Payments', COUNT(*) FROM payments
UNION ALL
SELECT 'Total Logs', COUNT(*) FROM system_logs;
