
import { faker } from '@faker-js/faker';
import { prisma } from "../src/lib/db/prisma";
import {
  Role,
  UserStatus,
  ShopStatus,
  CardType,
  CardStatus,
  PaymentStatus,
  TransactionStatus,
  DocumentType,
  EntityType,
  LogType,
  OTPMethod
} from '../generated/prisma';
import bcrypt from 'bcryptjs';

// Helper function to create password hash
async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password, 10);
}

// Helper function to generate card number
function generateCardNumber(): string {
  return faker.finance.creditCardNumber('#### #### #### ####');
}

// Helper function to generate CVV
function generateCVV(): string {
  return faker.finance.creditCardCVV();
}

// Helper function to generate user ID
function generateUserId(): string {
  return `USR${faker.string.numeric(6)}`;
}

async function main() {
  console.log('🌱 Starting database seed...');

  // Clear existing data in reverse dependency order
  await prisma.log.deleteMany();
  await prisma.oTP.deleteMany();
  await prisma.document.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.transaction.deleteMany();
  await prisma.recharge.deleteMany();
  await prisma.rechargeExchangeRate.deleteMany();
  await prisma.card.deleteMany();
  await prisma.shopWorkingHour.deleteMany();
  await prisma.shopWorkingDay.deleteMany();
  await prisma.shopBussinessDetail.deleteMany();
  await prisma.shop.deleteMany();
  await prisma.workingDay.deleteMany();
  await prisma.shopCategory.deleteMany();
  await prisma.user.deleteMany();
  await prisma.verificationToken.deleteMany();

  console.log('🗑️  Cleared existing data');

  // Create working days
  const workingDays = await Promise.all([
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday'
  ].map(day =>
    prisma.workingDay.create({
      data: { day }
    })
  ));

  console.log('📅 Created working days');

  // Create shop categories
  const shopCategories = await Promise.all([
    'Electronics',
    'Clothing',
    'Food & Beverages',
    'Health & Beauty',
    'Sports & Fitness',
    'Books & Stationery',
    'Home & Garden',
    'Automotive',
    'Jewelry',
    'Pharmacy'
  ].map(name =>
    prisma.shopCategory.create({
      data: { name }
    })
  ));

  console.log('🏪 Created shop categories');

  // Create admin user
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      name: 'System Administrator',
      phone: '+911234567890',
      userId: 'ADM000001',
      password: await hashPassword('admin123'),
      role: Role.ADMIN,
      status: UserStatus.APPROVED,
      emailVerified: new Date(),
      address: 'Admin Office, Tech City'
    }
  });

  console.log('👨‍💼 Created admin user');

  // Create regular users
  const users = [];
  for (let i = 0; i < 50; i++) {
    const user = await prisma.user.create({
      data: {
        email: faker.internet.email(),
        name: faker.person.fullName(),
        phone: `+91${faker.string.numeric(10)}`,
        userId: generateUserId(),
        aadhaarNumber: faker.helpers.maybe(() => faker.string.numeric(12), { probability: 0.8 }),
        photo: faker.helpers.maybe(() => faker.image.avatar(), { probability: 0.6 }),
        password: await hashPassword('user123'),
        role: Role.USER,
        status: faker.helpers.arrayElement([UserStatus.PENDING, UserStatus.APPROVED, UserStatus.BLOCKED]),
        createdById: adminUser.id,
        approvedById: faker.helpers.maybe(() => adminUser.id, { probability: 0.7 }),
        emailVerified: faker.helpers.maybe(() => faker.date.past(), { probability: 0.8 }),
        address: faker.location.streetAddress({ useFullAddress: true })
      }
    });
    users.push(user);
  }

  console.log('👥 Created regular users');

  // Create shop owners
  const shopOwners = [];
  for (let i = 0; i < 15; i++) {
    const shopOwner = await prisma.user.create({
      data: {
        email: faker.internet.email(),
        name: faker.person.fullName(),
        phone: `+91${faker.string.numeric(10)}`,
        userId: generateUserId(),
        aadhaarNumber: faker.string.numeric(12),
        photo: faker.image.avatar(),
        password: await hashPassword('shop123'),
        role: Role.SHOP_OWNER,
        status: UserStatus.APPROVED,
        createdById: adminUser.id,
        approvedById: adminUser.id,
        emailVerified: faker.date.past(),
        address: faker.location.streetAddress({ useFullAddress: true })
      }
    });
    shopOwners.push(shopOwner);
  }

  console.log('🏪 Created shop owners');

  // Create shops
  const shops = [];
  for (let i = 0; i < shopOwners.length; i++) {
    const shop = await prisma.shop.create({
      data: {
        name: faker.company.name(),
        ownerId: shopOwners[i].id,
        status: faker.helpers.arrayElement([ShopStatus.RUNNING, ShopStatus.CLOSED]),
        address: faker.location.streetAddress({ useFullAddress: true }),
        phone: `+91${faker.string.numeric(10)}`,
        email: faker.internet.email(),
        description: faker.helpers.maybe(() => faker.lorem.paragraph(), { probability: 0.7 }),
        photo: faker.helpers.maybe(() => faker.image.url(), { probability: 0.5 }),
        categoryId: faker.helpers.arrayElement(shopCategories).id
      }
    });
    shops.push(shop);

    // Create shop business details
    await prisma.shopBussinessDetail.create({
      data: {
        shopId: shop.id,
        gstNumber: faker.helpers.maybe(() => `GST${faker.string.numeric(15)}`, { probability: 0.8 }),
        licenseNumber: faker.helpers.maybe(() => `LIC${faker.string.numeric(12)}`, { probability: 0.6 })
      }
    });

    // Create shop working days (random 5-7 days)
    const selectedDays = faker.helpers.arrayElements(workingDays, { min: 5, max: 7 });
    for (const workingDay of selectedDays) {
      await prisma.shopWorkingDay.create({
        data: {
          shopId: shop.id,
          workingDayId: workingDay.id
        }
      });
    }

    // Create shop working hours
    await prisma.shopWorkingHour.create({
      data: {
        shopId: shop.id,
        openTime: faker.date.recent({ days: 1 }),
        closeTime: faker.date.soon({ days: 1 })
      }
    });
  }

  console.log('🏬 Created shops with details');

  // Create recharge exchange rates
  await Promise.all([
    { cardType: CardType.STANDARD, points: 100, amount: 10 },
    { cardType: CardType.PREMIUM, points: 150, amount: 10 },
    { cardType: CardType.VIP, points: 200, amount: 10 }
  ].map(rate =>
    prisma.rechargeExchangeRate.create({
      data: rate
    })
  ));

  console.log('💰 Created exchange rates');

  // Create cards for approved users only (role USER, not shop owners or admins)
  const approvedUsers = users.filter(user => user.status === UserStatus.APPROVED && user.role === Role.USER);
  const cards = [];

  for (let i = 0; i < approvedUsers.length; i++) {
    const user = approvedUsers[i];
    const card = await prisma.card.create({
      data: {
        cardNumber: generateCardNumber(),
        cardHolder: user.name,
        expiryDate: faker.date.future({ years: 3 }),
        cvv: generateCVV(),
        url: faker.internet.url(),
        points: faker.number.float({ min: 0, max: 1000, fractionDigits: 2 }),
        userId: user.id,
        createdById: adminUser.id,
        approvedById: faker.helpers.maybe(() => adminUser.id, { probability: 0.8 }),
        status: faker.helpers.arrayElement([CardStatus.PENDING, CardStatus.ACTIVE, CardStatus.BLOCKED]),
        type: faker.helpers.arrayElement([CardType.STANDARD, CardType.PREMIUM, CardType.VIP]),
        notes: faker.helpers.maybe(() => faker.lorem.sentence(), { probability: 0.3 })
      }
    });
    cards.push(card);
  }

  console.log('💳 Created cards');

  // Create recharges and payments
  const activeCards = cards.filter(card => card.status === CardStatus.ACTIVE);
  const runningShops = shops.filter(shop => shop.status === ShopStatus.RUNNING);

  for (let i = 0; i < 100; i++) {
    if (activeCards.length === 0 || runningShops.length === 0) break;

    const card = faker.helpers.arrayElement(activeCards);
    const shop = faker.helpers.arrayElement(runningShops);
    const rechargeBy = faker.helpers.arrayElement(shopOwners);

    const recharge = await prisma.recharge.create({
      data: {
        cardId: card.id,
        points: faker.number.float({ min: 50, max: 500, fractionDigits: 2 }),
        rechargeById: rechargeBy.id,
        shopId: shop.id
      }
    });

    // Create payment for recharge
    await prisma.payment.create({
      data: {
        paymentId: faker.helpers.maybe(() => `PAY${faker.string.numeric(10)}`, { probability: 0.8 }),
        orderId: `ORD${faker.string.numeric(12)}`,
        amount: faker.number.float({ min: 5, max: 50, fractionDigits: 2 }),
        status: faker.helpers.arrayElement(Object.values(PaymentStatus)),
        cardId: card.id,
        rechargeId: recharge.id
      }
    });
  }

  console.log('🔄 Created recharges and payments');

  // Create transactions
  for (let i = 0; i < 150; i++) {
    if (activeCards.length === 0 || runningShops.length === 0 || approvedUsers.length === 0) break;

    const card = faker.helpers.arrayElement(activeCards);
    const shop = faker.helpers.arrayElement(runningShops);
    const user = faker.helpers.arrayElement(approvedUsers);

    await prisma.transaction.create({
      data: {
        cardId: card.id,
        productName: faker.commerce.productName(),
        productPrice: faker.number.float({ min: 10, max: 500, fractionDigits: 2 }),
        pointsUsed: faker.number.float({ min: 5, max: 100, fractionDigits: 2 }),
        shopId: shop.id,
        status: faker.helpers.arrayElement(Object.values(TransactionStatus)),
        userId: user.id
      }
    });
  }

  console.log('🛒 Created transactions');

  // Create documents for users only (not admin or shop owners)
  // Create all 3 document types for each user with role USER
  const regularUsers = users.filter(user => user.role === Role.USER);
  const documentTypes = [DocumentType.PHOTO, DocumentType.AADHAAR_FRONT, DocumentType.AADHAAR_BACK];

  for (const user of regularUsers) {
    // Create all 3 document types for each user
    for (const docType of documentTypes) {
      try {
        await prisma.document.create({
          data: {
            url: faker.internet.url(),
            type: docType,
            userId: user.id
          }
        });
      } catch {
        // Skip if duplicate userId+type combination already exists
        console.log(`Skipping duplicate document type ${docType} for user ${user.userId}`);
      }
    }
  }

  console.log('📄 Created documents');

  // Create OTPs
  for (let i = 0; i < 50; i++) {
    if (users.length === 0) break;

    const user = faker.helpers.arrayElement(users);

    await prisma.oTP.create({
      data: {
        userId: user.id,
        method: faker.helpers.arrayElement(Object.values(OTPMethod)),
        otp: faker.string.numeric(6),
        expiresAt: new Date(Date.now() + 60 * 60 * 1000), // 1 hour from now
        isUsed: faker.datatype.boolean()
      }
    });
  }

  console.log('🔐 Created OTPs');

  // Create logs
  const allUsers = [adminUser, ...users, ...shopOwners];
  for (let i = 0; i < 200; i++) {
    if (allUsers.length === 0) break;

    const performedBy = faker.helpers.arrayElement(allUsers);

    await prisma.log.create({
      data: {
        entityType: faker.helpers.arrayElement(Object.values(EntityType)),
        entityId: faker.string.uuid(),
        logType: faker.helpers.arrayElement(Object.values(LogType)),
        description: faker.helpers.maybe(() => faker.lorem.sentence(), { probability: 0.7 }),
        performedById: performedBy.id,
        beforeChange: faker.helpers.maybe(() => ({ field: 'value' }), { probability: 0.5 }),
        afterChange: faker.helpers.maybe(() => ({ field: 'new_value' }), { probability: 0.5 })
      }
    });
  }

  console.log('📝 Created logs');

  // Create verification tokens
  for (let i = 0; i < 20; i++) {
    await prisma.verificationToken.create({
      data: {
        identifier: faker.internet.email(),
        token: faker.string.uuid(),
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
      }
    });
  }

  console.log('🔗 Created verification tokens');

  // Summary
  const counts = await Promise.all([
    prisma.user.count(),
    prisma.shop.count(),
    prisma.shopCategory.count(),
    prisma.workingDay.count(),
    prisma.card.count(),
    prisma.recharge.count(),
    prisma.payment.count(),
    prisma.transaction.count(),
    prisma.document.count(),
    prisma.oTP.count(),
    prisma.log.count(),
    prisma.verificationToken.count()
  ]);

  console.log('\n📊 Seed Summary:');
  console.log(`👥 Users: ${counts[0]}`);
  console.log(`🏪 Shops: ${counts[1]}`);
  console.log(`🏷️  Shop Categories: ${counts[2]}`);
  console.log(`📅 Working Days: ${counts[3]}`);
  console.log(`💳 Cards: ${counts[4]}`);
  console.log(`🔄 Recharges: ${counts[5]}`);
  console.log(`💰 Payments: ${counts[6]}`);
  console.log(`🛒 Transactions: ${counts[7]}`);
  console.log(`📄 Documents: ${counts[8]}`);
  console.log(`🔐 OTPs: ${counts[9]}`);
  console.log(`📝 Logs: ${counts[10]}`);
  console.log(`🔗 Verification Tokens: ${counts[11]}`);

  console.log('\n✅ Database seeded successfully!');
  console.log('\n🔑 Default Login Credentials:');
  console.log('Admin: admin@example.com / admin123');
  console.log('Users: Any user email / user123');
  console.log('Shop Owners: Any shop owner email / shop123');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

