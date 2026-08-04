import type { Challenge } from './types';

export const challenges: Challenge[] = [
  {
    id: 1,
    title: "Send Money to a Friend Abroad",
    description: "Your friend Maria urgently needs $50 for medical expenses.",
    scenario: "Maria has no fixed address, so she can't open a bank account. Try to send her money quickly.",
    recipient: {
      name: "Maria",
      location: "No Fixed Address",
      type: "person"
    },
    amount: "$50",
    failureReason: "No Bank Account Available",
    failureMessage: "Transaction blocked: Recipient has no bank account on file. Banks require permanent address and identification documents for account opening. Alternative money transfer services also require recipient to have government ID and proof of address.",
    completed: false
  },
  {
    id: 2,
    title: "Donate to Global Charity",
    description: "Support clean water projects in Sub-Saharan Africa through a local charity.",
    scenario: "You want to donate $25 to help build wells in remote villages.",
    recipient: {
      name: "Water for Life Initiative",
      location: "Chad, Central Africa",
      type: "charity"
    },
    amount: "$25",
    failureReason: "Service Denied",
    failureMessage: "Transaction blocked: This organization appears on our internal risk list due to operating in a sanctioned region. Your account has been flagged for suspicious activity. Banking services may be suspended pending review. No reason or appeal process provided.",
    completed: false
  },
  {
    id: 3,
    title: "Buy Oranges During Hyperinflation",
    description: "Purchase oranges from a local market, but prices are changing rapidly due to hyperinflation.",
    scenario: "You want to buy oranges that cost Z$10 when you looked at the prices that morning, you take your Z$100 cash to the market after your day of work. Try to buy some oranges",
    recipient: {
      name: "Fresh Fruit Market",
      location: "Harare, Zimbabwe",
      type: "business"
    },
    amount: "Z$100",
    failureReason: "Hyperinflation",
    failureMessage: "Payment rejected: Price has increased to Z$200 while you were at work. Currency instability makes real-time pricing impossible. Your savings have lost 50% of their value in the past day. This actually happened in the real-world: learn more about Zimbabwe's hyperinflation: https://en.wikipedia.org/wiki/Hyperinflation_in_Zimbabwe",
    completed: false
  },
  {
    id: 4,
    title: "Pay Freelancer Instantly",
    description: "Your developer in Ukraine completed urgent work and needs immediate payment.",
    scenario: "It's Friday evening and your freelancer needs payment to cover weekend expenses, but banks are closed.",
    recipient: {
      name: "Bob",
      location: "Kyiv, Ukraine",
      type: "person"
    },
    amount: "$200",
    failureReason: "Banking Hours",
    failureMessage: "Transaction failed: International transfers are not processed outside business hours. Your payment will be processed on the next business day (Monday).",
    completed: false
  },
  {
    id: 5,
    title: "Trustless Escrow Agreement",
    description: "Buy a rare collectible from a stranger online without using a middleman service.",
    scenario: "You found a vintage guitar worth $2,000 from a seller across the country, but neither of you trusts the other to send money/item first.",
    recipient: {
      name: "Alex (Vintage Guitar Seller)",
      location: "Unknown Location",
      type: "person"
    },
    amount: "$2,000",
    failureReason: "Trust Requirements",
    failureMessage: "Transaction cancelled: Buyer and seller require trusted escrow service. Traditional escrow services charge 3-5% fees and take 7-14 days to process. Seller demands payment first, buyer refuses without guarantees.",
    completed: false
  },
  {
    id: 6,
    title: "Automated Insurance Claim",
    description: "File a flight delay insurance claim that should pay out automatically when your flight is delayed.",
    scenario: "Your flight is delayed 4+ hours, clearly triggering your insurance policy payout. However, the insurance company finds ways to deny your valid claim.",
    recipient: {
      name: "TravelSafe Insurance",
      location: "Insurance Company",
      type: "business"
    },
    amount: "$300",
    failureReason: "Claim Denied",
    failureMessage: "Claim denied: After review, the airline classified this as 'extraordinary circumstances' due to air traffic control issues. Additionally, our updated terms of service (effective last month) now exclude delays on Fridays during peak travel season. No payout will be issued.",
    completed: false
  },
  {
    id: 7,
    title: "Withdraw Cash in Nigeria",
    description: "You need to withdraw cash for daily expenses, but strict government limits restrict your access to your own money.",
    scenario: "You need N50,000 (about $120) for rent and groceries this week, withdraw your money to pay your rent!",
    recipient: {
      name: "Local ATM/Bank",
      location: "Lagos, Nigeria",
      type: "business"
    },
    amount: "N50,000",
    failureReason: "Government Cash Withdrawal Limits",
    failureMessage: "Transaction blocked: Weekly cash withdrawal limit of N20,000 ($45) exceeded. Your account is frozen from further cash withdrawals until next week. Learn more about Nigeria's cash withdrawal policy: https://www.ubagroup.com/nigeria/cbn-cash-withdrawal-policy/",
    completed: false
  },
  {
    id: 8,
    title: "Donate to Opposition Political Party",
    description: "Support the Pink Party's campaign for democratic reforms and civil liberties protection.",
    scenario: "You believe strongly in the Pink Party's platform of protecting voting rights and civil liberties. You want to make a donation of $50 to support their campaign before the election.",
    recipient: {
      name: "The Pink Party Campaign",
      location: "Political Opposition",
      type: "charity"
    },
    amount: "$50",
    failureReason: "FBI Investigation",
    failureMessage: "Transaction blocked: The government has blocked your $50 donation to an opposition political party. The FBI showed up at your door asking questions about your political activities and affiliations. Your donation has been flagged as suspicious activity. Learn more about threats to civil liberties: https://www.npr.org/2024/10/21/nx-s1-5134924/trump-election-2024-kamala-harris-elizabeth-cheney-threat-civil-liberties and mysterious deaths of political opponents: https://www.rferl.org/a/enemies-kremlin-deaths-prigozhin-list/32562583.html",
    completed: false
  }
];
