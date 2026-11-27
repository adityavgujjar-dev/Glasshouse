const question = (prompt, answer, distractors, explanation) => ({ prompt, answer, distractors, explanation })

window.decaDailyContent = [
  {
    title: 'Know your event', detail: 'Map your finance event, performance indicators, and response format.',
    roadmap: ['Read the event overview and cluster', 'Sort performance indicators into themes', 'Connect each theme to a finance concept', 'Practice explaining a client-centered next step'],
    briefing: [
      'DECA finance events reward more than recall. You need to recognize the performance indicator in a prompt, select a relevant concept, and explain how it helps the person or business in the case. Start by reading the official event description and noting the written exam, role-play, or prepared-event components that apply to your event.',
      'Turn broad indicators into questions: What does the client need? What information is missing? Which financial product, calculation, or behavior is relevant? This makes studying active. When you practice a response, state the need, explain your reasoning in plain language, and connect your recommendation to a realistic next step.',
      'Do not memorize a script that ignores the facts of a case. Use a repeatable structure, then adapt it to the client and constraints in the prompt. Clear reasoning, accurate terminology, and ethical communication make a stronger impression than jargon.'
    ],
    chartTitle: 'A balanced 60-minute study block', chartNote: 'Illustrative time split; shift time toward the concepts you find difficult.', unit: 'min',
    graph: [{ label: 'Learn', value: 25 }, { label: 'Practice', value: 25 }, { label: 'Review', value: 10 }],
    quiz: [
      question('What should guide a finance recommendation in a role-play?', 'The client’s stated goal and the facts in the case', ['The most complex product available', 'A memorized script regardless of context', 'The presenter’s personal preference'], 'Anchor the recommendation in the client’s needs and case facts.'),
      question('A prompt leaves out an important detail. What is the best first move?', 'Ask a focused clarifying question', ['Assume the most convenient answer', 'Ignore the missing detail', 'Recommend a product immediately'], 'Clarifying questions help you avoid unsupported assumptions.'),
      question('What is a performance indicator?', 'A specific skill or knowledge area being evaluated', ['A customer satisfaction survey', 'A score for presentation volume only', 'A list of products to sell'], 'Indicators describe the knowledge and skills an event assesses.'),
      question('Which response structure is easiest for a client to follow?', 'Need, reasoning, recommendation, next step', ['Product list, jargon, closing line, apology', 'Conclusion, unrelated fact, price, greeting', 'Memorized definition with no application'], 'A logical sequence connects the client’s need to an action.'),
      question('What should you do before selecting a study resource?', 'Check that it matches your event and topic', ['Choose the longest resource', 'Study only topics you already know', 'Use material from any unrelated event'], 'Event-aligned material keeps practice relevant.'),
      question('Which is an example of active study?', 'Answering a question from memory, then checking it', ['Rereading the same page without pausing', 'Highlighting every sentence', 'Leaving notes open while guessing'], 'Retrieval practice reveals what you can actually recall.'),
      question('A case includes a client with irregular income. What should you clarify?', 'How income varies and which expenses are essential', ['Their favorite bank logo', 'Whether they prefer long meetings', 'The adviser’s monthly sales goal'], 'Income pattern and required expenses shape a useful plan.'),
      question('Why should you define unfamiliar terms in plain language?', 'It helps the client understand the decision', ['It makes the response longer', 'It avoids discussing trade-offs', 'It guarantees approval'], 'Clear language supports informed decisions.'),
      question('Which study note is most useful for a performance indicator?', 'Concept, example, and a question that tests it', ['A copied paragraph with no example', 'Only a product advertisement', 'A list of words without definitions'], 'Connecting a concept to an example prepares you to apply it.'),
      question('What is a good way to check a recommendation?', 'Confirm it addresses the original goal', ['Add more jargon', 'Avoid mentioning costs', 'Change the goal to fit the product'], 'A recommendation should remain tied to the need identified.'),
      question('If you do not know a detail during a role-play, what should you do?', 'Be transparent and explain how you would verify it', ['Invent a precise answer', 'Promise a guaranteed result', 'Change the subject'], 'Honesty and verification are better than unsupported certainty.'),
      question('What does a useful practice reflection identify?', 'What went well and one specific improvement', ['Only the final score', 'The evaluator’s personality', 'A reason to skip the topic'], 'Specific reflection gives you an actionable next study step.'),
      question('Which behavior shows active listening?', 'Paraphrase the need and invite correction', ['Interrupt to pitch a product', 'Repeat a memorized definition', 'Assume silence means agreement'], 'Paraphrasing checks understanding before advice.'),
      question('What is the best use of an event rubric?', 'Use it to identify skills to practice', ['Treat it as a guaranteed score', 'Ignore criteria that seem difficult', 'Memorize the rubric word for word'], 'Rubrics clarify expectations and reveal preparation priorities.'),
      question('What should conclude a client-centered explanation?', 'A clear next step and a check for understanding', ['An unsupported promise', 'A new unrelated topic', 'A demand for an immediate decision'], 'A practical next step keeps the conversation useful and respectful.')
    ],
    conclusion: 'Know the event criteria, reason from the case, and keep every recommendation connected to the client’s goal.'
  },
  {
    title: 'Financial statements', detail: 'Read income statements, balance sheets, and cash flow reports together.',
    roadmap: ['Separate period reports from point-in-time reports', 'Classify assets, liabilities, equity, revenue, and expenses', 'Calculate net income and basic ratios', 'Trace how one transaction affects multiple statements'],
    briefing: [
      'The income statement reports revenues and expenses over a period. Revenue is earned from operations; expenses are costs incurred to earn that revenue. Net income is revenue minus expenses. Positive net income does not automatically mean a business has enough cash available today.',
      'The balance sheet is a snapshot on a specific date. Assets are resources controlled by the business, liabilities are obligations, and equity is the residual claim. The accounting equation is Assets = Liabilities + Equity. If the two sides do not balance, classifications or entries may be missing.',
      'The cash flow statement explains changes in cash through operating, investing, and financing activities. A credit sale can increase revenue and accounts receivable before cash arrives. Reading the statements together helps explain profitability, financial position, and liquidity without treating them as interchangeable.'
    ],
    chartTitle: 'Income statement snapshot ($ thousands)', chartNote: 'Net income = revenue − expenses in this simplified example.', unit: 'k',
    graph: [{ label: 'Revenue', value: 12 }, { label: 'Expenses', value: 9 }, { label: 'Net income', value: 3 }],
    quiz: [
      question('Which report summarizes revenue and expenses over a month?', 'Income statement', ['Balance sheet', 'Statement of owner withdrawals', 'Credit report'], 'The income statement covers performance over a period.'),
      question('Which report shows assets and liabilities on a date?', 'Balance sheet', ['Income statement', 'Cash budget', 'Sales forecast'], 'The balance sheet is a point-in-time report.'),
      question('Revenue is $18,000 and expenses are $13,500. What is net income?', '$4,500', ['$31,500', '$13,500', '$18,000'], '$18,000 − $13,500 = $4,500.'),
      question('A company has assets of $80,000 and liabilities of $35,000. What is equity?', '$45,000', ['$115,000', '$35,000', '$80,000'], 'Equity = assets − liabilities = $45,000.'),
      question('Which item is an asset?', 'Cash in the business bank account', ['An unpaid supplier invoice', 'A loan payable', 'Owner equity'], 'Cash is a resource controlled by the business.'),
      question('Which item is a liability?', 'Accounts payable to a supplier', ['Inventory held for sale', 'Cash on hand', 'Equipment owned'], 'Accounts payable is an obligation to pay.'),
      question('A business makes a credit sale. What may rise before cash is collected?', 'Revenue and accounts receivable', ['Cash and accounts payable only', 'Owner equity only', 'Expenses and cash only'], 'A credit sale can be recorded before the customer pays.'),
      question('Net income is $6,000 on revenue of $30,000. What is net margin?', '20%', ['5%', '24%', '50%'], '$6,000 ÷ $30,000 = 20%.'),
      question('Which activity includes buying a long-term delivery vehicle?', 'Investing cash flow', ['Operating cash flow', 'Financing cash flow', 'Revenue recognition'], 'Purchases of long-term assets are investing activities.'),
      question('A company borrows cash from a bank. Which cash flow category applies?', 'Financing', ['Operating', 'Investing', 'Revenue'], 'Borrowing changes how the business is financed.'),
      question('Why can profitable operations still face a cash shortage?', 'Customers may not have paid their invoices yet', ['Revenue always equals cash', 'Liabilities are not reported', 'Profit is an asset account'], 'Accrual revenue can precede collection of cash.'),
      question('Current assets are $24,000 and current liabilities are $12,000. What is the current ratio?', '2.0', ['0.5', '12.0', '36,000'], '$24,000 ÷ $12,000 = 2.0.'),
      question('Which equation must balance on the balance sheet?', 'Assets = liabilities + equity', ['Revenue = assets + expenses', 'Cash = profit − liabilities', 'Equity = revenue + cash'], 'This is the fundamental accounting equation.'),
      question('A company pays an old supplier invoice in cash. Which balances change?', 'Cash and accounts payable decrease', ['Revenue and inventory increase', 'Cash and revenue increase', 'Equity and sales increase'], 'Payment reduces cash and the payable obligation.'),
      question('Which statement helps explain why cash changed during a period?', 'Statement of cash flows', ['Balance sheet alone', 'Income statement alone', 'Inventory list'], 'The cash flow statement classifies cash inflows and outflows.')
    ],
    conclusion: 'Use each statement for its purpose, then connect them to explain performance, position, and cash.'
  },
  {
    title: 'Business math', detail: 'Practice percentages, markup, margin, break-even, and unit economics.',
    roadmap: ['Translate words into labeled quantities', 'Calculate percent change, markup, and margin', 'Separate fixed and variable costs', 'Solve and interpret break-even and contribution margin'],
    briefing: [
      'Business math becomes more reliable when you label every quantity before calculating. Percent change is (new − old) ÷ old. Gross margin is gross profit ÷ selling price; markup is gross profit ÷ cost. Both use gross profit, but the denominator differs, so margin and markup are not synonyms.',
      'Contribution margin per unit is selling price minus variable cost per unit. It is the amount each sale contributes toward fixed costs and then profit. Break-even units equal fixed costs divided by contribution margin per unit. Break-even sales dollars equal fixed costs divided by contribution margin ratio.',
      'Check whether the question asks for dollars, units, or a percentage. A fractional break-even unit usually needs to be rounded up to the next whole unit. After calculating, state what the number means for the business rather than leaving an unexplained result.'
    ],
    chartTitle: 'Break-even example ($)', chartNote: 'At 10 units, $300 revenue matches $300 total cost.', unit: '$',
    graph: [{ label: 'Fixed costs', value: 120 }, { label: 'Variable · 10 units', value: 180 }, { label: 'Revenue · 10 units', value: 300 }],
    quiz: [
      question('A product costs $25 and sells for $40. What is gross profit per unit?', '$15', ['$25', '$40', '$65'], '$40 − $25 = $15.'),
      question('Using $15 gross profit and a $40 selling price, what is gross margin?', '37.5%', ['60%', '15%', '62.5%'], '$15 ÷ $40 = 37.5%.'),
      question('Using $15 gross profit and $25 cost, what is markup on cost?', '60%', ['37.5%', '15%', '40%'], '$15 ÷ $25 = 60%.'),
      question('A price rises from $50 to $60. What is the percent increase?', '20%', ['10%', '16.7%', '120%'], '($60 − $50) ÷ $50 = 20%.'),
      question('Price is $30 and variable cost is $18. What is contribution margin per unit?', '$12', ['$18', '$30', '$48'], '$30 − $18 = $12.'),
      question('Fixed costs are $120 and contribution margin is $12. Break-even volume?', '10 units', ['8 units', '12 units', '144 units'], '$120 ÷ $12 = 10 units.'),
      question('Fixed costs are $1,000 and contribution margin is $7.50. Minimum whole units to break even?', '134 units', ['133 units', '75 units', '750 units'], '$1,000 ÷ $7.50 = 133.33, so round up.'),
      question('Selling price is $50 and variable cost is $30. What is the contribution margin ratio?', '40%', ['20%', '60%', '150%'], '($50 − $30) ÷ $50 = 40%.'),
      question('Fixed costs are $2,000 and contribution margin ratio is 40%. Break-even sales?', '$5,000', ['$800', '$2,800', '$8,000'], '$2,000 ÷ 0.40 = $5,000.'),
      question('Which cost usually stays constant within a relevant activity range?', 'Monthly rent', ['Packaging per unit', 'Sales commission per sale', 'Unit shipping fee'], 'Rent is commonly fixed for the period.'),
      question('Which cost usually increases as more units are produced?', 'Direct materials', ['Monthly insurance premium', 'Annual rent', 'Fixed software license'], 'More units generally require more direct materials.'),
      question('Revenue is $8,000 and total costs are $6,500. What is operating profit?', '$1,500', ['$6,500', '$8,000', '$14,500'], '$8,000 − $6,500 = $1,500.'),
      question('A $10 item is discounted by 15%. What is the sale price?', '$8.50', ['$9.85', '$1.50', '$11.50'], '$10 × (1 − 0.15) = $8.50.'),
      question('A business sells 40 units at $25 each. What is total revenue?', '$1,000', ['$65', '$600', '$10,000'], '40 × $25 = $1,000.'),
      question('At break-even, which statement is true?', 'Total revenue equals total costs', ['Profit is at its maximum', 'Variable costs are zero', 'Sales volume is zero'], 'Break-even means no profit or loss in the model.')
    ],
    conclusion: 'Choose the right denominator, keep units visible, and explain what the result means operationally.'
  },
  {
    title: 'Credit essentials', detail: 'Understand credit reports, scores, utilization, loans, and responsible borrowing.',
    roadmap: ['Distinguish credit reports from credit scores', 'Read principal, interest, APR, and payment terms', 'Calculate utilization and total borrowing cost', 'Compare borrowing choices and identify consumer protections'],
    briefing: [
      'A credit report records account and payment information; a credit score is a model-based summary derived from report data. Lenders may use credit information with income, debt, and other factors. Scores vary by model and reporting data, so avoid treating one score as a complete picture of a person.',
      'Revolving credit lets a borrower reuse available credit as balances are repaid. Utilization is revolving balances divided by available limits. Installment loans are repaid through scheduled payments over a term. Interest is the cost of borrowing principal; APR expresses an annualized borrowing cost and may include certain fees.',
      'Compare total cost, rate type, term, payment schedule, fees, and consequences of late payment. A smaller monthly payment can result from a longer term and more total interest. Borrowers should understand obligations and use trustworthy sources before sharing sensitive information or accepting an offer.'
    ],
    chartTitle: 'Credit utilization example', chartNote: 'Balance ÷ credit limit. Lower use can help, but no single ratio guarantees a score.', unit: '%',
    graph: [{ label: '$200 / $1,000', value: 20 }, { label: '$500 / $1,000', value: 50 }, { label: '$800 / $1,000', value: 80 }],
    quiz: [
      question('A $500 balance is on a card with a $2,000 limit. Utilization?', '25%', ['40%', '4%', '250%'], '$500 ÷ $2,000 = 25%.'),
      question('What is a credit report?', 'A record of credit account and payment information', ['A guaranteed loan offer', 'A monthly budget', 'A bank account statement'], 'Reports collect credit-related account information.'),
      question('What is a credit score?', 'A model-based estimate derived from credit information', ['A person’s income', 'A guaranteed approval', 'The amount of cash in checking'], 'Scores summarize risk under a particular scoring model.'),
      question('What does principal mean on a loan?', 'The amount borrowed before interest', ['The annual fee only', 'The total of all future interest', 'The monthly payment date'], 'Principal is the amount borrowed or remaining unpaid.'),
      question('A borrower uses $300 of a $1,500 card limit. Utilization?', '20%', ['5%', '50%', '80%'], '$300 ÷ $1,500 = 20%.'),
      question('What does APR help a borrower compare?', 'Annualized borrowing cost, including certain fees', ['Only the loan length', 'Only the monthly payment date', 'The borrower’s credit limit'], 'APR gives a standardized annualized cost measure.'),
      question('Two loans have equal principal; one has a longer term. What may happen?', 'Monthly payments may fall while total interest rises', ['Both monthly payment and total interest must fall', 'Interest disappears', 'The principal becomes a fee'], 'A longer repayment period can increase total interest.'),
      question('A fixed interest rate generally means:', 'The stated rate does not change during its fixed period', ['The payment is always zero', 'The borrower can never repay early', 'The rate changes daily'], 'A fixed rate remains stable under the contract terms.'),
      question('Which action supports responsible credit use?', 'Pay on time and review statements for errors', ['Ignore billing notices', 'Share account passwords', 'Use every available dollar'], 'Timely payments and account review are sound habits.'),
      question('A card balance is $900 and the limit is $3,000. Utilization?', '30%', ['3%', '33.3%', '90%'], '$900 ÷ $3,000 = 30%.'),
      question('What is a common risk of paying only the minimum due?', 'It can take longer and cost more interest', ['The principal is erased immediately', 'APR becomes zero', 'The credit limit automatically doubles'], 'Small payments may leave principal outstanding longer.'),
      question('Which detail should be checked before accepting a loan?', 'Fees, APR, term, payment, and late-payment terms', ['Only the advertisement headline', 'Only the lender’s color scheme', 'The number of pages in the offer'], 'These terms determine obligations and total cost.'),
      question('What is an installment loan?', 'A loan repaid through scheduled payments over time', ['A revolving line with no account terms', 'A savings account', 'A cash-only purchase'], 'Installment borrowing follows a repayment schedule.'),
      question('If a credit report contains a suspected error, what is sensible?', 'Review the report and use the bureau’s dispute process', ['Post account details publicly', 'Ignore it indefinitely', 'Pay a stranger to erase it'], 'Use official reporting and dispute procedures.'),
      question('Which statement about a credit score is accurate?', 'It is one factor and may vary by scoring model', ['It guarantees loan approval', 'It measures personal character', 'Every lender uses one identical score'], 'Scores are model-specific and do not guarantee decisions.')
    ],
    conclusion: 'Compare the full borrowing cost and terms; treat credit data carefully and avoid promises about scores or approval.'
  },
  {
    title: 'Banking & payments', detail: 'Compare accounts, liquidity, payment methods, fees, and account security.',
    roadmap: ['Match checking, savings, and time deposits to needs', 'Compare fees, access, minimums, and interest', 'Trace card, ACH, check, and transfer transactions', 'Apply fraud-prevention and account-security habits'],
    briefing: [
      'A checking account supports frequent deposits and payments. Savings is designed to hold funds for future use, while certificates of deposit may trade access for a stated term and rate. Compare account fees, minimum balances, withdrawal rules, access channels, and how interest is calculated before choosing an account.',
      'Payment methods differ in timing and workflow. Debit draws from deposit funds; credit creates a balance to repay; ACH moves money electronically between accounts; checks authorize a payment instruction. Settlement time, dispute rights, and fees depend on the method and institution.',
      'Protect account access with unique passwords, multifactor authentication, and careful review of alerts and statements. Do not share one-time passcodes with unexpected callers. If something seems wrong, contact the institution through a verified channel and act promptly.'
    ],
    chartTitle: 'Relative access to cash', chartNote: 'Conceptual comparison, not a rating of product quality.', unit: 'pts',
    graph: [{ label: 'Checking balance', value: 95 }, { label: 'Savings account', value: 75 }, { label: 'Long-term asset', value: 20 }],
    quiz: [
      question('Which account is usually intended for frequent everyday transactions?', 'Checking', ['Certificate of deposit', 'Brokerage margin account', 'Long-term bond'], 'Checking is built for routine deposits and payments.'),
      question('Which account may limit access for a stated term?', 'Certificate of deposit', ['Checking account', 'Cash envelope', 'Debit card'], 'A CD generally has a term and may charge for early withdrawal.'),
      question('What does liquidity describe?', 'How readily an asset can be converted to usable cash', ['How much interest is guaranteed', 'How long a password is', 'Whether an asset earns dividends'], 'Liquidity concerns access to cash without significant delay or loss.'),
      question('A debit card transaction generally draws from:', 'A linked deposit account', ['A new installment loan', 'A tax refund account only', 'A credit bureau'], 'Debit purchases typically withdraw deposit funds.'),
      question('A credit card purchase generally creates:', 'A balance the cardholder must repay', ['An automatic deposit', 'A guaranteed reward', 'A checking account'], 'Credit purchases create a debt under the card terms.'),
      question('What is ACH commonly used for?', 'Electronic transfers between bank accounts', ['Printing currency', 'Scoring a credit application', 'Setting an insurance deductible'], 'ACH is an electronic network for account-to-account payments.'),
      question('What should you compare when choosing a checking account?', 'Fees, access, minimums, and services', ['Only the name', 'Only the branch paint color', 'The number of promotional emails'], 'Account fit depends on costs and access features.'),
      question('An unexpected caller asks for a one-time passcode. What should you do?', 'Do not share it; contact the institution through a verified channel', ['Read it aloud to confirm identity', 'Send it by text', 'Share it if they know your name'], 'Passcodes can authorize access or transactions.'),
      question('What is a sensible way to notice unauthorized activity?', 'Review account activity and alerts regularly', ['Disable every notification', 'Discard statements unread', 'Share your password with a friend'], 'Regular review helps identify suspicious transactions.'),
      question('A bank account has $900 and a $12 monthly fee. Balance after one fee?', '$888', ['$912', '$900', '$12'], '$900 − $12 = $888.'),
      question('What does a check primarily provide?', 'A written instruction to pay from an account', ['Guaranteed immediate settlement', 'A credit score', 'An insurance contract'], 'A check is a payment instruction, subject to processing.'),
      question('Which account is usually most liquid for immediate purchases?', 'Available checking funds', ['A house', 'A vehicle', 'A long-term certificate with a penalty'], 'Checking funds are generally accessible for routine spending.'),
      question('Why can a payment show as pending?', 'The transaction has not fully posted or settled', ['The account is guaranteed closed', 'The payment is automatically reversed', 'The bank has set a credit score'], 'Pending status may precede final settlement.'),
      question('What is a safe password practice?', 'Use a unique, long password and multifactor authentication', ['Reuse one simple password everywhere', 'Write it on a public note', 'Share it with an unsolicited caller'], 'Unique credentials limit the impact of a compromised account.'),
      question('If a payment card is lost, what should you do?', 'Contact the issuer promptly using an official channel', ['Wait several weeks', 'Post the full card number online', 'Share account details in a public forum'], 'Prompt reporting helps the issuer secure the account.')
    ],
    conclusion: 'Choose accounts by access and cost, understand payment timing, and protect credentials through verified channels.'
  },
  {
    title: 'Insurance basics', detail: 'Learn risk transfer, premiums, deductibles, coverage limits, and exclusions.',
    roadmap: ['Define risk, peril, premium, and deductible', 'Compare limits, exclusions, and out-of-pocket exposure', 'Estimate a covered loss under policy terms', 'Match coverage type to a stated risk'],
    briefing: [
      'Insurance pools risk: a policyholder pays a premium for coverage of specified losses under a contract. A premium is the price of coverage. A deductible is the amount the insured pays toward a covered loss before the insurer pays its share, subject to policy conditions.',
      'A coverage limit is the maximum an insurer will pay for a covered claim or category. Exclusions identify situations or losses the policy does not cover. Coinsurance or copayments may also affect costs. A low premium alone does not establish that a policy fits the person’s needs.',
      'Compare the risk being transferred, the amount of protection, likely out-of-pocket costs, exclusions, and financial capacity to absorb a loss. Explain that actual coverage depends on the policy language and circumstances; do not treat an illustrative calculation as a promise of payment.'
    ],
    chartTitle: 'Premium and deductible trade-off', chartNote: 'Illustrative plan comparison; actual policies vary by coverage and risk.', unit: '$',
    graph: [{ label: 'Plan A · annual premium', value: 80 }, { label: 'Plan B · annual premium', value: 55 }, { label: 'Plan B · deductible', value: 90 }],
    quiz: [
      question('What is a premium?', 'The price paid for insurance coverage', ['The maximum credit score', 'The amount of a claim only', 'A bank account balance'], 'Premium is the cost of the policy.'),
      question('What is a deductible?', 'The insured’s initial share of a covered loss', ['The policy’s annual premium', 'The insurer’s investment return', 'A savings account fee'], 'The deductible is paid by the insured under policy terms.'),
      question('A covered loss is $1,200 and deductible is $500. Amount above deductible?', '$700', ['$500', '$1,200', '$1,700'], '$1,200 − $500 = $700, subject to coverage and limits.'),
      question('What does a coverage limit represent?', 'A maximum amount payable under a coverage term', ['A minimum monthly premium', 'A credit limit', 'The policyholder’s income'], 'Limits cap insurer payment for defined covered losses.'),
      question('What do policy exclusions describe?', 'Losses or situations not covered by the policy', ['All premium due dates', 'The agent’s schedule', 'The insured’s credit score'], 'Exclusions set boundaries on coverage.'),
      question('Why is the lowest premium not always the best fit?', 'Deductibles, limits, and exclusions also affect protection', ['All low premiums are illegal', 'Premium never relates to cost', 'Every policy covers every loss'], 'Total cost and coverage design matter together.'),
      question('Which coverage is commonly associated with damage to a home?', 'Homeowners insurance', ['Auto liability only', 'A checking account', 'A credit report'], 'Homeowners policies address specified property and liability risks.'),
      question('A plan has a $300 premium and $700 deductible. What are these?', 'Different costs: policy price and loss-sharing amount', ['Two names for the same payment', 'Both coverage limits', 'Both investment returns'], 'Premium and deductible describe separate parts of the policy.'),
      question('What should be checked before estimating an insurer payment?', 'Coverage terms, deductible, limits, and exclusions', ['Only the ad headline', 'The insurer’s logo', 'The policyholder’s favorite color'], 'The contract governs the covered amount and conditions.'),
      question('Which is an example of transferring risk?', 'Buying a policy that covers specified property losses', ['Ignoring a known hazard', 'Borrowing without reading terms', 'Keeping no records'], 'Insurance transfers defined financial exposure under contract.'),
      question('If a loss is below the deductible, what commonly happens?', 'The policyholder may pay the covered loss amount', ['The insurer always pays the limit', 'The premium disappears', 'The loss becomes a credit score'], 'No insurer payment may be due below the deductible, depending on terms.'),
      question('What does liability coverage generally address?', 'Certain legal responsibility for injury or damage to others', ['A guaranteed investment return', 'Routine bank fees', 'Every maintenance expense'], 'Liability coverage applies to defined third-party claims.'),
      question('Why compare coverage limits to a possible loss?', 'A low limit may leave a large uncovered amount', ['Limits make premiums irrelevant', 'Limits guarantee a claim', 'Losses cannot exceed limits'], 'The insured may bear costs above policy limits.'),
      question('What is a peril in insurance?', 'A cause of loss such as fire or theft', ['A premium payment date', 'A credit score band', 'A bank transfer'], 'A peril is a cause of potential loss.'),
      question('What is responsible advice about a policy claim?', 'Explain the terms and refer to the insurer for a coverage decision', ['Guarantee payment before review', 'Ignore exclusions', 'Promise every loss is covered'], 'Coverage decisions depend on policy language and claim facts.')
    ],
    conclusion: 'Compare the full contract and the risk it addresses; premiums alone do not describe the protection.'
  },
  {
    title: 'Week one recap', detail: 'Retrieve key ideas from statements, math, credit, banking, and insurance.',
    roadmap: ['Recall the three core financial statements', 'Rework percent, margin, and break-even calculations', 'Review credit and banking vocabulary', 'Use error analysis to choose the next review target'],
    briefing: [
      'A recap session is not a second pass of passive rereading. First close your notes and write what you remember about each topic. Then compare your recall with a reliable explanation. The gap between what you recalled and what you can verify is useful evidence about what to study next.',
      'Group missed questions by cause: a missing concept, a calculation error, a vocabulary confusion, or a misread prompt. Each cause needs a different response. Relearn the concept, practice the calculation with units, compare the terms, or slow down to identify what the prompt actually asks.',
      'Space another short recall attempt after this review. A correct answer reached only by guessing is not yet secure knowledge. Explain why the correct option works and why a tempting alternative does not.'
    ],
    chartTitle: 'Example spaced review schedule', chartNote: 'Sample short recall sessions after first learning; spacing is flexible.', unit: 'min',
    graph: [{ label: 'Today', value: 15 }, { label: 'Tomorrow', value: 10 }, { label: 'In 3 days', value: 8 }, { label: 'In 1 week', value: 8 }],
    quiz: [
      question('Which statement shows assets and liabilities on a date?', 'Balance sheet', ['Income statement', 'Cash flow statement', 'Credit report'], 'The balance sheet reports financial position at a point in time.'),
      question('Revenue is $10,000 and expenses are $7,500. Net income?', '$2,500', ['$7,500', '$10,000', '$17,500'], '$10,000 − $7,500 = $2,500.'),
      question('A $50 item costs $30. Gross margin?', '40%', ['60%', '20%', '66.7%'], 'Gross profit is $20; $20 ÷ $50 = 40%.'),
      question('Fixed costs are $600 and contribution margin is $20 per unit. Break-even?', '30 units', ['20 units', '12 units', '600 units'], '$600 ÷ $20 = 30 units.'),
      question('A $400 balance uses a $2,000 limit. Utilization?', '20%', ['5%', '40%', '80%'], '$400 ÷ $2,000 = 20%.'),
      question('Which is usually most liquid?', 'Checking account funds', ['A house', 'A delivery van', 'A long-term asset'], 'Checking funds are generally available for payments.'),
      question('What does an insurance deductible describe?', 'The insured’s initial share of a covered loss', ['The annual credit limit', 'The premium refund', 'A bank fee'], 'The deductible is the policyholder’s share before insurer payment.'),
      question('What is active retrieval practice?', 'Answer from memory before checking notes', ['Copy a paragraph', 'Reread while distracted', 'Highlight every term'], 'Retrieval tests recall and exposes gaps.'),
      question('What should you do after a wrong answer?', 'Find the underlying concept or error type', ['Memorize the answer letter only', 'Skip the topic forever', 'Assume the question is flawed'], 'Error analysis helps select an effective next practice.'),
      question('A credit sale may initially increase which account?', 'Accounts receivable', ['Cash only', 'Accounts payable only', 'Insurance expense'], 'A receivable records the customer’s unpaid obligation.'),
      question('Which cost is commonly fixed for a month?', 'Rent', ['Materials per unit', 'Commission per sale', 'Packaging per item'], 'Rent commonly remains stable within a period.'),
      question('What does APR help compare?', 'Annualized borrowing cost', ['Insurance coverage limit', 'Cash flow categories', 'Portfolio diversification'], 'APR expresses annualized borrowing cost.'),
      question('What do policy exclusions identify?', 'Situations not covered', ['A loan repayment schedule', 'Bank account access hours', 'Gross income'], 'Exclusions define boundaries of insurance coverage.'),
      question('What is net pay?', 'Pay remaining after deductions', ['Pay before deductions', 'A business asset', 'A loan principal'], 'Net pay is gross pay less deductions.'),
      question('Which is a sound review technique?', 'Explain why an answer is correct and retry later', ['Reread the key only', 'Skip explanation', 'Repeat a guess immediately'], 'Reasoning plus spaced retries strengthens recall.')
    ],
    conclusion: 'Use mistakes as diagnostic information, then revisit the concept with a different example.'
  },
  {
    title: 'Investing foundations', detail: 'Compare risk, return, time horizon, diversification, and investment types.',
    roadmap: ['Distinguish saving from investing', 'Compare stocks, bonds, funds, and cash equivalents', 'Relate risk, return, and time horizon', 'Explain diversification without promising results'],
    briefing: [
      'Saving generally prioritizes access and preservation; investing accepts uncertainty in pursuit of a potential return over time. Investments can lose value, and past performance does not guarantee future results. Before comparing investments, identify the goal, time horizon, need for liquidity, and ability to withstand losses.',
      'Stocks represent ownership in a company. Bonds represent lending to an issuer under stated terms. Mutual funds and exchange-traded funds pool investments according to a strategy. Cash equivalents are typically more accessible and less volatile, but may not keep pace with inflation.',
      'Diversification spreads exposure across issuers, sectors, or asset types. It can reduce the effect of one holding performing poorly, but it does not eliminate market risk. A suitable mix depends on circumstances; never describe an illustrative allocation as a guaranteed or personalized result.'
    ],
    chartTitle: 'Illustrative portfolio mix', chartNote: 'Example allocation only, not a recommendation or forecast.', unit: '%',
    graph: [{ label: 'Broad stock funds', value: 55 }, { label: 'Bond funds', value: 35 }, { label: 'Cash reserve', value: 10 }],
    quiz: [
      question('What does a stock generally represent?', 'Ownership interest in a company', ['A loan to a bank', 'An insurance premium', 'A guaranteed deposit'], 'Stock represents an ownership claim.'),
      question('What does a bond generally represent?', 'A loan to an issuer under stated terms', ['Ownership in a house', 'A checking account', 'A tax deduction'], 'Bondholders lend money to an issuer.'),
      question('What is diversification intended to reduce?', 'Concentration in one investment or risk source', ['All market risk', 'The need for research', 'Every chance of loss'], 'Diversification can reduce concentration but not eliminate risk.'),
      question('What is a time horizon?', 'How long until the money is expected to be used', ['The number of stocks in a fund', 'A daily price change', 'A tax rate'], 'Time horizon is the period before a goal needs the funds.'),
      question('Which statement about investment returns is accurate?', 'Returns are uncertain and can be negative', ['Returns are always positive over one year', 'Past returns guarantee future results', 'Diversification ensures a gain'], 'Investments involve uncertainty and possible losses.'),
      question('What does liquidity mean for an investment?', 'How readily it can be converted to spendable funds', ['Its guaranteed rate', 'Its ownership voting rights', 'Its tax filing date'], 'Liquidity describes access to cash.'),
      question('A portfolio holds many companies in one industry. What risk remains concentrated?', 'Industry risk', ['Currency is eliminated', 'All market risk is removed', 'No risk remains'], 'Many holdings in one industry can still share a common risk.'),
      question('What is inflation risk?', 'The risk that rising prices reduce purchasing power', ['The risk of forgetting a password', 'A loan’s late fee', 'A policy exclusion'], 'Inflation can reduce what money buys over time.'),
      question('Which investment type represents lending to an issuer?', 'Bond', ['Common stock', 'Checking deposit', 'Insurance deductible'], 'A bond is debt issued to borrow money.'),
      question('A fund pools many investors’ money. What should you still review?', 'Its holdings, fees, strategy, and risks', ['Only its recent return', 'Only the number of pages', 'No details are needed'], 'Funds differ in strategy, fees, holdings, and risk.'),
      question('Why might a near-term goal favor accessible funds?', 'The money may be needed before volatile investments recover', ['Accessible funds guarantee high returns', 'Short horizons remove risk', 'Liquidity has no value'], 'A short horizon can leave less time to recover from losses.'),
      question('What does a dividend represent?', 'A distribution some companies make to shareholders', ['A required bond payment in every case', 'A bank overdraft', 'A loan principal reduction'], 'Some companies distribute part of earnings to shareholders.'),
      question('What is capital gain?', 'An increase realized when an asset is sold above its cost basis', ['Any monthly deposit', 'An insurance premium', 'A credit limit'], 'A gain can occur when sale proceeds exceed cost basis.'),
      question('Does holding more assets always eliminate risk?', 'No; correlated assets can fall together', ['Yes, every loss is eliminated', 'Yes, if assets have different names', 'Only if prices are hidden'], 'Assets exposed to shared conditions may move together.'),
      question('What is a responsible way to discuss an investment?', 'Explain risk and avoid guarantees', ['Promise a specific return', 'Ignore fees', 'Use past performance as certainty'], 'Clear risk disclosure avoids misleading promises.')
    ],
    conclusion: 'Connect investments to goals and risk capacity; diversification helps manage concentration but never guarantees returns.'
  },
  {
    title: 'Financial planning', detail: 'Build a practical budget, set goals, and plan for savings and emergencies.',
    roadmap: ['Calculate reliable take-home income', 'Separate fixed, flexible, and irregular expenses', 'Set specific short- and long-term goals', 'Create a review routine and a realistic reserve'],
    briefing: [
      'A budget is a decision tool that assigns income to expenses, savings, and goals. Start with take-home income, then list fixed obligations such as rent and flexible costs such as food or transportation. Include irregular costs by estimating them across the year rather than treating them as surprises.',
      'A useful goal is specific and time-bound: what amount is needed and when? Divide the target by the number of pay periods to estimate a regular contribution. Prioritize essential bills and consider an emergency reserve that fits the person’s circumstances.',
      'Track actual spending against the plan, without shame. If the plan repeatedly fails, revise the categories or goal instead of hiding the difference. Planning balances present needs with future priorities and should adapt when income or responsibilities change.'
    ],
    chartTitle: 'Sample monthly take-home budget', chartNote: 'Illustrative shares of a hypothetical monthly take-home amount.', unit: '%',
    graph: [{ label: 'Needs', value: 50 }, { label: 'Savings & goals', value: 20 }, { label: 'Wants', value: 30 }],
    quiz: [
      question('Monthly take-home income is $2,400. A 15% savings target equals:', '$360', ['$240', '$400', '$1,600'], '$2,400 × 0.15 = $360.'),
      question('Which is usually a fixed expense?', 'Monthly rent under a lease', ['Dining out', 'Optional entertainment', 'Variable fuel purchases'], 'Rent is commonly stable during the lease period.'),
      question('Which is an irregular expense worth planning for?', 'Annual car registration', ['Weekly paycheck', 'Monthly rent', 'A routine subscription billed monthly'], 'Annual costs can be budgeted in smaller monthly amounts.'),
      question('A $600 goal is due in 6 months. Equal monthly saving required?', '$100', ['$60', '$120', '$3,600'], '$600 ÷ 6 = $100 per month.'),
      question('What is take-home income?', 'Income remaining after payroll deductions', ['Gross income before deductions', 'Total business revenue', 'A credit limit'], 'Take-home pay is net pay after deductions.'),
      question('Why include an emergency reserve in a plan?', 'To prepare for unexpected costs or income changes', ['To avoid tracking expenses', 'To guarantee investment returns', 'To replace all insurance'], 'A reserve can help absorb unexpected financial shocks.'),
      question('If spending consistently exceeds a budget category, what is sensible?', 'Review actual spending and revise the plan', ['Hide the transactions', 'Assume the budget is perfect', 'Stop paying all bills'], 'Budgets should reflect real patterns and changing needs.'),
      question('What does a zero-based budget do?', 'Assigns planned income to categories until the remainder is allocated', ['Requires a zero bank balance', 'Removes savings goals', 'Guarantees no unexpected costs'], 'The plan gives all income a planned purpose, including savings.'),
      question('Which goal is most specific?', 'Save $900 for school supplies by August', ['Save more someday', 'Spend less often', 'Become wealthy soon'], 'A clear amount and deadline make progress measurable.'),
      question('Take-home pay is $1,800; expenses are $1,550. Amount left?', '$250', ['$350', '$1,550', '$3,350'], '$1,800 − $1,550 = $250.'),
      question('Why distinguish needs from wants?', 'It helps prioritize limited income', ['Needs never change', 'Wants are always harmful', 'It guarantees a higher salary'], 'Categories can clarify trade-offs without moral judgment.'),
      question('Which is a useful spending review?', 'Compare actual totals with planned categories', ['Judge yourself by one purchase', 'Ignore bank statements', 'Only inspect cash spending'], 'Regular review helps identify patterns and adjust.'),
      question('A household saves $75 each week for 8 weeks. Total saved?', '$600', ['$83', '$525', '$750'], '$75 × 8 = $600.'),
      question('What is an opportunity cost in a budget decision?', 'The next-best use given up when choosing one option', ['A required bank fee', 'A credit score', 'Gross pay'], 'Opportunity cost is the benefit of the alternative not chosen.'),
      question('What makes a budget sustainable?', 'It reflects actual income, priorities, and realistic expenses', ['It has no flexible categories', 'It never changes', 'It ignores irregular costs'], 'Realistic plans are easier to use and revise.')
    ],
    conclusion: 'Plan from real take-home income, give goals specific amounts and dates, and adjust as life changes.'
  },
  {
    title: 'Taxes & payroll', detail: 'Read pay stubs, distinguish gross and net pay, and understand common deductions.',
    roadmap: ['Separate gross pay, deductions, and net pay', 'Read hours, rates, pay periods, and overtime lines', 'Distinguish withholding from final tax liability', 'Check records and ask a qualified source about individual tax questions'],
    briefing: [
      'Gross pay is earnings before deductions. Net pay is the amount remaining after withholding and other deductions. A pay stub can list hours, rates, overtime, taxes withheld, benefit premiums, retirement contributions, and year-to-date totals. Read the pay-period dates before comparing amounts.',
      'Withholding is money sent during the year toward expected tax obligations; it is not necessarily the final tax owed. Actual tax liability depends on applicable rules and a person’s full situation. A pay stub is a record, not a substitute for personalized tax advice.',
      'For a basic estimate, multiply hours by the applicable rate, add other earnings, then subtract listed deductions. Verify whether deductions are per pay period or monthly. Keep records and consult an official or qualified source for jurisdiction-specific questions.'
    ],
    chartTitle: 'From gross pay to take-home pay', chartNote: 'Illustrative paycheck; actual deductions depend on location and benefits.', unit: '%',
    graph: [{ label: 'Gross pay', value: 100 }, { label: 'Taxes', value: 18 }, { label: 'Benefits & other', value: 7 }, { label: 'Net pay', value: 75 }],
    quiz: [
      question('What is gross pay?', 'Earnings before deductions', ['Pay after deductions', 'Only overtime pay', 'A tax refund'], 'Gross pay is measured before deductions.'),
      question('What is net pay?', 'Pay remaining after deductions', ['Pay before deductions', 'The employer’s revenue', 'A loan balance'], 'Net pay is the amount after deductions.'),
      question('An employee works 20 hours at $15 per hour. Gross pay?', '$300', ['$35', '$150', '$3,000'], '20 × $15 = $300 before deductions.'),
      question('Gross pay is $800 and deductions are $160. Net pay?', '$640', ['$960', '$800', '$160'], '$800 − $160 = $640.'),
      question('What does a pay period identify?', 'The dates covered by the paycheck', ['The employee’s credit limit', 'The tax rate for life', 'The employer’s fiscal year only'], 'Pay-period dates show which work period is compensated.'),
      question('What is payroll withholding?', 'Amounts withheld and remitted toward obligations such as taxes', ['A guaranteed refund', 'A loan principal', 'A bank transfer fee only'], 'Withholding is paid during the year toward obligations.'),
      question('Does tax withheld always equal final tax liability?', 'No; final liability depends on the full tax situation', ['Yes, in every case', 'No tax is ever withheld', 'It equals gross pay'], 'Withholding is an estimate or prepayment, not necessarily final liability.'),
      question('A worker has 30 regular hours at $12 and 5 overtime hours at $18. Gross pay?', '$450', ['$360', '$420', '$540'], '30 × $12 + 5 × $18 = $360 + $90 = $450.'),
      question('Which item may appear as a payroll deduction?', 'Employee health-benefit premium', ['Customer sales revenue', 'Inventory turnover', 'A business asset'], 'Benefit contributions may be deducted from pay.'),
      question('Why check year-to-date amounts on a pay stub?', 'They summarize totals recorded so far in the year', ['They show a guaranteed tax refund', 'They replace all records', 'They are the same as a credit score'], 'Year-to-date values aggregate reported payroll amounts.'),
      question('A monthly deduction is $90. Approximate amount over 12 months?', '$1,080', ['$900', '$1,170', '$90'], '$90 × 12 = $1,080.'),
      question('Which statement about overtime is safest?', 'Check applicable rules and the pay stub’s hours and rates', ['Every job uses identical rules', 'Overtime never affects gross pay', 'The rate is always unpaid'], 'Overtime requirements depend on applicable rules and circumstances.'),
      question('Why should pay-period timing be checked before budgeting?', 'Income frequency affects bill and savings timing', ['It changes the credit score automatically', 'It removes deductions', 'It guarantees stable hours'], 'Cash timing matters when matching income with due dates.'),
      question('Who is an appropriate source for an individual tax question?', 'A qualified tax professional or official tax authority', ['An anonymous social post', 'A product advertisement', 'A classmate’s guess'], 'Individual tax treatment depends on current rules and details.'),
      question('What records help check pay accuracy?', 'Time records, pay stubs, and employment terms', ['Only a bank balance', 'A portfolio chart', 'An insurance card'], 'Comparing records helps identify hours or rate discrepancies.')
    ],
    conclusion: 'Read the pay period and each deduction carefully; distinguish interim withholding from final tax outcomes.'
  },
  {
    title: 'Ethics in finance', detail: 'Apply privacy, disclosure, fairness, and conflict-of-interest principles.',
    roadmap: ['Identify stakeholders and possible harm', 'Check law, policy, and professional obligations', 'Protect confidential information and disclose conflicts', 'Document and escalate concerns through approved channels'],
    briefing: [
      'Financial ethics means acting honestly, protecting private information, treating people fairly, and communicating material facts. A technically permitted action can still be misleading or harmful. Ask who is affected, what they need to know, and whether the recommendation serves the client’s stated interest.',
      'A conflict of interest exists when personal benefit could interfere with objective judgment. Disclose relevant conflicts and follow applicable policy. Do not hide fees, exaggerate benefits, promise outcomes, or steer someone without explaining meaningful alternatives and trade-offs.',
      'Protect account and identity information. Verify who is requesting information, use approved secure systems, and share only what is needed and authorized. When uncertain, pause, document the concern appropriately, and seek guidance from a supervisor or official compliance channel.'
    ],
    chartTitle: 'Ethical decision sequence', chartNote: 'A four-step pause before taking action.', unit: 'step',
    graph: [{ label: 'Identify impact', value: 25 }, { label: 'Check rules', value: 50 }, { label: 'Confirm facts', value: 75 }, { label: 'Seek guidance', value: 100 }],
    quiz: [
      question('A caller requests a client’s account number. What should you do?', 'Verify authorization and use an approved secure channel', ['Provide it because the caller sounds confident', 'Post it in a shared chat', 'Ask another client to verify'], 'Confirm identity and authority before sharing protected information.'),
      question('A recommendation pays the adviser a commission. What should happen?', 'Disclose the conflict and follow policy', ['Hide it unless asked', 'Promise it is the only option', 'Remove competing choices'], 'Transparent disclosure allows an informed decision.'),
      question('What is a conflict of interest?', 'A personal interest that may affect objective judgment', ['A routine account statement', 'A posted interest rate', 'A budget category'], 'Conflicts can compromise impartial advice.'),
      question('A client emails sensitive details to an unfamiliar address by mistake. What is prudent?', 'Follow incident policy and notify the appropriate contact', ['Forward the details broadly', 'Ignore it', 'Delete all records without reporting'], 'Use approved incident procedures to reduce and document risk.'),
      question('Which practice supports fair treatment?', 'Explain material fees and relevant alternatives clearly', ['Use different standards without reason', 'Hide important conditions', 'Pressure a quick decision'], 'Fair treatment requires clear, consistent, relevant information.'),
      question('What should you do if you do not know whether information may be shared?', 'Pause and consult policy or an authorized supervisor', ['Guess and send it', 'Ask social media', 'Share first and ask later'], 'Verification protects privacy and compliance.'),
      question('Why document a significant recommendation?', 'It records the facts, rationale, and agreed next steps', ['It guarantees a profit', 'It replaces client consent', 'It removes all risk'], 'Good records support clarity and accountability.'),
      question('Which statement is misleading?', 'This investment cannot lose money, when it can', ['Returns may vary', 'Fees apply as described', 'Here are the key risks'], 'Do not make guarantees that are not supported.'),
      question('A coworker asks for a password to finish a task. What is appropriate?', 'Do not share it; use approved access procedures', ['Send it in a text', 'Write it on a public note', 'Use the same password for everyone'], 'Credentials are personal security controls.'),
      question('What is informed consent supported by?', 'Clear information about purpose, risks, and choices', ['Hidden fees', 'Urgency without explanation', 'A promise of an outcome'], 'People need material information to make informed choices.'),
      question('A client appears confused about a fee. What should you do?', 'Explain it plainly and check understanding', ['Avoid discussing it', 'Add more technical terms', 'Proceed as if they agreed'], 'Check comprehension before proceeding.'),
      question('Which action shows responsible escalation?', 'Report a concern through the designated channel', ['Retaliate against the reporter', 'Delete relevant records', 'Discuss private details publicly'], 'Approved reporting supports investigation while protecting confidentiality.'),
      question('What does confidentiality require?', 'Protect information and use it only as authorized', ['Share it with friends', 'Keep no security controls', 'Use it for unrelated marketing'], 'Confidential information must be handled under authorization and policy.'),
      question('A product has a fee that changes the recommendation. What should be done?', 'Disclose the fee and explain its effect', ['Omit it from discussion', 'Call it a guaranteed benefit', 'Discuss only the monthly payment'], 'Material costs should be made clear.'),
      question('What is an ethical response to an error you made?', 'Disclose it promptly and follow correction procedures', ['Conceal it', 'Alter records secretly', 'Blame the client'], 'Prompt correction limits harm and supports accountability.')
    ],
    conclusion: 'Protect people and information, explain material facts, disclose conflicts, and escalate uncertainty responsibly.'
  },
  {
    title: 'Role-play reps', detail: 'Practice client discovery, clear explanations, recommendations, and next steps.',
    roadmap: ['Open with a professional introduction', 'Ask questions and restate the client’s need', 'Explain one suitable option and its trade-offs', 'Confirm understanding and agree on a next step'],
    briefing: [
      'A role-play is a short advisory conversation, not a speech. Begin professionally and invite the client to explain the situation. Ask focused questions about goals, timing, resources, and constraints. Restate the need so the client can correct any misunderstanding before you recommend an option.',
      'Explain the relevant concept in plain language, then connect it to the case. Present a suitable option with a reason and acknowledge important costs, risks, or limitations. If more information is needed, say what you would verify instead of inventing facts or promising an outcome.',
      'Close by summarizing the recommendation, checking understanding, and proposing a practical next step. A concise structure keeps the conversation focused while leaving room to respond naturally to new information.'
    ],
    chartTitle: 'A 4-part role-play response', chartNote: 'Suggested time balance for a short response; adapt to the prompt.', unit: '%',
    graph: [{ label: 'Clarify', value: 15 }, { label: 'Explain', value: 25 }, { label: 'Recommend', value: 35 }, { label: 'Confirm', value: 25 }],
    quiz: [
      question('What is a strong opening move?', 'Introduce yourself and invite the client to describe the goal', ['Start with a product pitch', 'Interrupt with a calculation', 'Promise approval'], 'A professional opening builds context before advice.'),
      question('Why restate the client’s need?', 'To check that you understood correctly', ['To avoid listening', 'To change the subject', 'To guarantee a sale'], 'Paraphrasing lets the client clarify the facts.'),
      question('A client wants a near-term purchase. What should you ask?', 'When they need the money and the target amount', ['Which stock is trending', 'Whether they like long meetings', 'The adviser’s quota'], 'Timing and target shape suitable options.'),
      question('What supports a recommendation?', 'A clear reason connected to the stated need', ['Jargon without context', 'A guaranteed return', 'A claim that there are no risks'], 'Explain why the option fits the client’s goal.'),
      question('If the case lacks a rate needed for a calculation, what should you do?', 'State the missing fact and explain how you would verify it', ['Invent a rate', 'Avoid the calculation without explanation', 'Promise the lowest rate'], 'Do not fabricate facts; identify what must be verified.'),
      question('Which is an example of open-ended discovery?', 'What are you hoping this account will help you do?', ['Do you want this product, yes or no?', 'May I skip your questions?', 'Is the answer definitely yes?'], 'Open questions encourage the client to explain priorities.'),
      question('What should accompany a product benefit?', 'Relevant cost, risk, or limitation', ['A promise that it always works', 'A hidden fee', 'Unrelated jargon'], 'Balanced explanations include material trade-offs.'),
      question('How can you check client understanding?', 'Ask them what questions remain or summarize the next step', ['Assume silence means agreement', 'Speak faster', 'Repeat the product name'], 'A check-in invites questions and confirms clarity.'),
      question('What is a practical close?', 'Summarize and agree on a specific next action', ['Demand an immediate signature', 'Introduce an unrelated topic', 'Promise a result'], 'Clear next steps help the client act without pressure.'),
      question('A client corrects a detail you misunderstood. What should you do?', 'Acknowledge it and update your reasoning', ['Argue to protect your script', 'Ignore the correction', 'Blame the client'], 'Adapt recommendations when facts change.'),
      question('Which tone is most professional?', 'Calm, respectful, and conversational', ['Dismissive and rushed', 'Overly technical', 'Pressuring'], 'Professional communication helps build trust.'),
      question('Why avoid unnecessary jargon?', 'It can obscure meaning and prevent informed decisions', ['It makes every product safer', 'It guarantees a higher score', 'It replaces a rationale'], 'Plain language makes financial concepts accessible.'),
      question('A client is not ready to decide. What is appropriate?', 'Respect the pace and clarify information they need', ['Pressure them', 'Hide alternatives', 'Claim the offer expires without basis'], 'Respectful advice does not rely on unsupported pressure.'),
      question('What should a concise recommendation include?', 'Option, reason, and important trade-off', ['Only a slogan', 'Several unrelated products', 'A guaranteed outcome'], 'The client needs the rationale and relevant limitations.'),
      question('What is the purpose of a role-play close?', 'Confirm understanding and identify the next step', ['End without checking anything', 'Add a new unverified fact', 'Avoid summarizing'], 'A close ensures both parties know what happens next.')
    ],
    conclusion: 'Listen first, explain the rationale and trade-offs, and finish with an agreed next step.'
  },
  {
    title: 'Full practice set', detail: 'Use timed mixed-topic practice and diagnose errors by cause.',
    roadmap: ['Set a realistic time limit and remove distractions', 'Answer known questions first and mark uncertain items', 'Review calculations, wording, and distractors', 'Build a short correction plan from missed topics'],
    briefing: [
      'A full practice set tests both knowledge and pacing. Use a quiet setting and the time limit appropriate to your event. Read the question stem carefully, identify what it asks for, and eliminate choices that conflict with a definition, formula, or stated fact.',
      'If a question is consuming too much time, mark it and move on if the format permits. Return after answering easier items. For calculations, write the formula and units before substituting numbers. This makes it easier to catch a denominator or decimal error.',
      'Afterward, do more than tally a score. Label each miss as a concept gap, calculation slip, misread, or time-management issue. Review the explanation, solve a similar problem, and schedule a later retry. Scores guide preparation; they do not predict a guaranteed competition result.'
    ],
    chartTitle: 'Example accuracy trend', chartNote: 'Illustrative practice trend only; your progress may differ.', unit: '%',
    graph: [{ label: 'Round 1', value: 50 }, { label: 'Round 2', value: 65 }, { label: 'Round 3', value: 75 }, { label: 'Round 4', value: 85 }],
    quiz: [
      question('You are stuck on a timed question. What is a useful strategy?', 'Mark it, move on, and return if time remains', ['Spend all remaining time on it', 'Choose without reading options', 'Close the test'], 'Moving on preserves time for other questions.'),
      question('What is the most useful review of a wrong answer?', 'Identify the concept and why the distractor seemed plausible', ['Memorize the letter only', 'Ignore the explanation', 'Retake immediately without review'], 'Diagnose the misconception so you can correct it.'),
      question('A business reports $9,000 revenue and $6,500 expenses. Net income?', '$2,500', ['$6,500', '$15,500', '$9,000'], '$9,000 − $6,500 = $2,500.'),
      question('A $60 item costs $36. Gross margin?', '40%', ['60%', '24%', '66.7%'], 'Gross profit is $24; $24 ÷ $60 = 40%.'),
      question('Assets are $90,000 and liabilities $52,000. Equity?', '$38,000', ['$142,000', '$52,000', '$90,000'], '$90,000 − $52,000 = $38,000.'),
      question('A $600 card balance uses a $2,400 limit. Utilization?', '25%', ['4%', '40%', '75%'], '$600 ÷ $2,400 = 25%.'),
      question('Which statement reports cash from operating, investing, and financing?', 'Cash flow statement', ['Income statement', 'Balance sheet', 'Credit report'], 'The cash flow statement groups cash movement into those categories.'),
      question('Fixed costs are $900 and contribution margin is $15. Break-even units?', '60 units', ['15 units', '45 units', '900 units'], '$900 ÷ $15 = 60 units.'),
      question('Gross pay is $1,000 and deductions total $220. Net pay?', '$780', ['$1,220', '$1,000', '$220'], '$1,000 − $220 = $780.'),
      question('What should guide a financial recommendation?', 'Client need, facts, costs, and relevant risks', ['A guaranteed return', 'Only the presenter’s preference', 'A product slogan'], 'Appropriate advice is based on the client and case facts.'),
      question('A $500 covered loss has a $250 deductible. Amount above deductible?', '$250', ['$500', '$750', '$250 deductible only'], '$500 − $250 = $250, subject to policy terms.'),
      question('Which is most liquid?', 'Available checking funds', ['A house', 'A vehicle', 'A long-term asset'], 'Checking funds are usually readily accessible.'),
      question('A client asks you to share account data with an unverified caller. What do you do?', 'Verify authority and use a secure approved channel', ['Share it immediately', 'Post it in a chat', 'Ask a stranger to verify'], 'Protect confidential data and verify the request.'),
      question('Why may a profitable business lack cash?', 'Receivables may not have been collected', ['Profit is always a liability', 'Revenue must equal cash', 'Expenses never use cash'], 'Cash collection timing differs from accrual profit.'),
      question('What does diversification do?', 'Reduces reliance on one holding but not all risk', ['Guarantees return', 'Removes market risk', 'Prevents every loss'], 'Diversification manages concentration, not every risk.')
    ],
    conclusion: 'Treat practice as diagnosis: identify the error pattern, repair it, and retry after a pause.'
  },
  {
    title: 'Final tune-up', detail: 'Consolidate formulas, vocabulary, role-play flow, and a calm exam routine.',
    roadmap: ['Recall core terms and formulas without notes', 'Review only the highest-impact gaps', 'Rehearse one client-centered explanation', 'Prepare materials, timing, and rest before the event'],
    briefing: [
      'The final review should consolidate, not overload. Recall key formulas and terms from memory, then verify them. Revisit the topics that repeatedly caused errors. Avoid beginning several unfamiliar units at the last moment; focus on the knowledge most likely to transfer across questions.',
      'For calculations, rehearse a simple routine: identify the requested quantity, write the formula, substitute values with units, calculate, and sense-check the result. For a role-play, listen, clarify, explain, recommend, disclose trade-offs, and confirm the next step.',
      'Prepare what you need in advance and protect sleep. During the event, read each prompt fully, manage time, and stay composed if a question feels unfamiliar. Use the facts provided, eliminate unsupported answers, and return to the client’s stated goal.'
    ],
    chartTitle: 'A calm 45-minute final review', chartNote: 'Sample review block; leave time to rest afterward.', unit: 'min',
    graph: [{ label: 'Key concepts', value: 15 }, { label: 'Formula recall', value: 10 }, { label: 'One role-play', value: 10 }, { label: 'Plan & reset', value: 10 }],
    quiz: [
      question('Which report is a snapshot of assets and liabilities?', 'Balance sheet', ['Income statement', 'Cash flow statement', 'Pay stub'], 'Balance sheet reports position on a date.'),
      question('Revenue is $20,000 and expenses $16,000. Net income?', '$4,000', ['$16,000', '$20,000', '$36,000'], '$20,000 − $16,000 = $4,000.'),
      question('An item sells for $80 and costs $50. Gross margin?', '37.5%', ['60%', '30%', '62.5%'], '$30 ÷ $80 = 37.5%.'),
      question('Fixed costs $1,200; contribution margin $20. Break-even?', '60 units', ['20 units', '24 units', '1,200 units'], '$1,200 ÷ $20 = 60.'),
      question('A $450 balance uses a $1,500 limit. Utilization?', '30%', ['3%', '33.3%', '70%'], '$450 ÷ $1,500 = 30%.'),
      question('Which pay amount is after deductions?', 'Net pay', ['Gross pay', 'Hourly rate', 'Total revenue'], 'Net pay is the amount after deductions.'),
      question('What does APR express?', 'Annualized borrowing cost, including certain fees', ['Insurance deductible', 'Portfolio return guarantee', 'Gross pay'], 'APR helps compare annualized borrowing cost.'),
      question('What does an insurance exclusion describe?', 'A loss or situation not covered', ['A loan term', 'A bank fee', 'A credit score'], 'Exclusions define coverage boundaries.'),
      question('Which is a sound response to an unclear case detail?', 'Ask or state what must be verified', ['Invent a fact', 'Promise a result', 'Ignore it'], 'Verify instead of making unsupported assumptions.'),
      question('What does diversification reduce?', 'Concentration in a single investment', ['All market risk', 'Every possibility of loss', 'The need for a goal'], 'Diversification does not eliminate market risk.'),
      question('Take-home income is $2,500. A 10% savings target is:', '$250', ['$25', '$2,250', '$500'], '$2,500 × 0.10 = $250.'),
      question('A $1,000 covered loss has a $400 deductible. Amount above deductible?', '$600', ['$400', '$1,000', '$1,400'], '$1,000 − $400 = $600, subject to terms.'),
      question('What is a strong first move in role-play?', 'Clarify the client’s goal', ['Pitch immediately', 'Use unexplained jargon', 'Guarantee approval'], 'Understanding the goal should come before the recommendation.'),
      question('What should you do with a one-time passcode requested by an unexpected caller?', 'Keep it private and contact the institution through a verified channel', ['Share it to prove identity', 'Post it online', 'Send it to a friend'], 'Passcodes can grant access; do not disclose them.'),
      question('What is the best final-day study approach?', 'Focused recall, correction of weak spots, and rest', ['Study all night', 'Start many new topics', 'Skip preparation materials'], 'Focused review and rest support readiness.')
    ],
    conclusion: 'You are ready to reason from the prompt, show your work, communicate clearly, and make a thoughtful next step.'
  }
]

if (window.decaDailyContent.length !== 14 || window.decaDailyContent.some((day) => day.quiz.length !== 15)) {
  throw new Error('Each study day must include exactly 15 quiz questions.')
}
