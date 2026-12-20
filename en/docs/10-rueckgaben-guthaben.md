> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/10-rueckgaben-guthaben.md)

# 10 returns, credits, balances and disposal

> **Relapse procedures (1.0.14):** Abortion, timeout, error and orderly completion are listed in [47](47-ablaeufe-rueckfaelle.md) (A-18 to A-20, A-31).

> **Binding (since 1.0.5):** Refund preferred by bank transfer if agreed; otherwise via the original payment provider. Credit never pre-condition. Partial returns are calculated on a pro rata basis ([42](42-geschaeftsregeln-ablaeufe.md)Sections 1 and 3).

## Rules

| Case | Procedure | Credit |
|---|---|---|
| Return without giving reasons | Free collection | Sales price |
| Return due to defect | Free collection | Sales price + 10 % of gross price (incl. VAT, the VAT is PPC; O-07) |
| Pick-up costs higher than purchase value | no collection, disposal (see below) | as above |
| Resignation of a private customer under FAGG | as above, legal deadlines | Sales price and delivery costs according to § 14 FAGG |
| Resignation to subscription or hosting (private) | see [19](19-abos-hosting.md) | Proportional |

## Legal frameworks

1. **Cancellation button:** From 1.10.2026 (contracts from this day on) there is the button on each page in the foot **"Revoke contract**. She's **without notification** ==References== The form only asks for name, order or contract number and e-mail, does not accept IBAN and does not change any refund route and is **"Revocation confirms** - I'm sorry. The confirmation of receipt is immediately sent out by email with PDF (§ 13a FAGG). RUECKTRITT_ERKLAERT. Resignations by mail, telephone or letter are also recorded.
2. **Refund in case of consumer withdrawal:** In principle, the same means of payment shall be used immediately, not later than 14 days from receipt. Only expressly agreed free alternative, no mandatory credit. When withdrawing completely, include costs of the cheapest standard delivery offered. For goods, allowable retention until receipt or proof of dispatch check, provided PPC has not offered the collection (§ 14 FAGG).
3. **Guarantee:** The defect credit with 10% is voluntary. The statutory rights remain unaffected; from 1.10.2026 an improvement extends the warranty once by one year (§ 10 para. 2a VGG).
4. **Packages** (laptop, workstation, NAS, server packages) there are **For companies only** (O-19, 6.12.2026); no legal right of withdrawal applies to companies. Private customers do not see packages as being ordered.
5. **Balances:** does not expire, never cash, at any time free of charge.

## Return procedure

1. Customer logs in in the account or through support. The reason, condition and photos are captured (optional).
2. ppc-core calculates the collection costs and compares them with the purchase value of the unit from the journal:
   - **Collection:** Date in a tour or parcel collection; REVIEW in the delivery page with state photos.
   - **No collection:** Disposal procedure.
3. Credit for GUTSCHRIFT_REPRESENTATIVE with own number; sales price and defect surcharge separately shown.
4. In case of legal withdrawal, the refund rule applies immediately above. In case of voluntary credit to the customer credit (GUTHABEN_ZUGANG), then usually remittance to the bank account (GUTHABEN_ASSESSMENT); if desired, it will remain for the next purchase.
5. The withdrawn unit is tested: resold (as "tested return runners with warning), complaint with the supplier or disposal.

## Complaints with supplier (RMA)

| Step | Transposition |
|---|---|
| Occasion | Defect with the customer, at the receipt of goods or at the examination of a return |
| Notification | RMA number at the distributor (portal, mail or interface), recorded in the admin app |
| Dispatch | Package with serial number; RETURN_CONTRACTING |
| Result | Credit (deliverable), exchange (new serial number, old remains linked in the journal) or rejection |
| Time limits | Reminder in the admin app if the supplier does not respond |
| Yield | Costs and credits of the complaint flow into the income per unit |

## Data erasure and disposal as a service

| Performance | Price | Proof |
|---|---|---|
| Retention and disposal of waste electrical equipment and batteries | Free | Withdrawal form; DISPOSAL |
| Data deletion for devices (smartphones, tablets, disks, peripherals with memory) | Free | Delete protocol per serial number (procedure, date, person) as PDF/A; DATALOES |
| Data deletion for PCs, notebooks, servers, NAS and individual data carriers | **€105 net per data carrier** (data deletion fee) | as above |
| Physical destruction of data carriers on request | according to expense (105 € net per hour) | Photo and protocol |
| Disposal of portable large devices from 10 kg | **€ 50 net** (disposal fee); lighter equipment and batteries free of charge | Withdrawal certificate |
| PC support | **105 € net per hour**; further services by agreement | Proof of performance from time recording |

All sentences are: **net plus VAT** (Default 6.12.2026). Private customers see the gross price in the shop (€ 126 or € 60).

The withdrawal takes place at delivery, at collection in Pilgrimsdorf or in a separate tour. The process of deletion is: Manufacturer functions (Secure Erase, Crypto Erase) and Crypto Erase. Overwrite according to accepted standard (O-35).

## Disposal without collection

1. Private customers deliver electrical appliances free of charge at a public collection point and confirm this in the account, or PPC will take the goods with you on the next tour.
2. The customer is asked to delete data beforehand; if taken with PPC, the data deletion applies above.
3. DISPOSAL in the journal with path and proof (O-06).

## Retention of waste and batteries

As a mail orderer, PPC takes back electrical waste and waste batteries and informs about them in the shopping cart and on each product page (EAG-VO, Batteries Ordinance). Whether PPC uses the ARGE electrical waste mail order is clarified with the WKO (O-23).

## Client credit

The balance is a liability to the customer. It only changes via GUTHABEN_ZUGANG, GUTHABEN_USED AND GUTHABEN_PAYMENT. The account shows the customer balance and movements. Standard is the return transfer to the bank account; in the cash register it can be used as a payment method, also combined with a second.

## Booking

Credit notes have their own, consecutive numbers. **Defect supplement (O-07, 6.12.2026):** 10% of the gross selling price, paid as an amount including VAT; the VAT bears PPC, the customer receives the full amount. The credit note shows the surcharge separately from the selling price. ==References== The tax consultancy (V-01) determines the expenditure account.

Co-author: OpenAI Codex
