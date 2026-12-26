> English machine translation for review · Co-author OpenAI Codex · [German source](../../book/03-konto-und-anmeldung.md)

# 3 The customer account: Register, Confirm, Log in with Passkey

**The most important thing in one sentence:** Only those who have an account and have been confirmed by PPC may order; the best way to log in is with a passkey instead of a password.

## Any person who does not order reputation may

Anyone can view, search, create watchlists and even request a quote. **Order** can only be a **Confirmed account** The PPC has deliberately decided that: running customers who buy once and then make problems do not want PPC. PPC is buying that some people are jumping.

## Register

1. Fill out the form: private or company, name, mail, telephone, address, company UID number (the VAT identification number).
2. A small computer task (**ALTCHA** [T-27]) protects against programs that create massively false accounts. People don't notice it.
3. An email with link comes. The link opens a page with a button; only the click on the button confirms. Why so cumbersome? Some mail programs automatically open links to check for viruses. If it were already open, that would not be a real agreement.
4. Create passkey (or password with additional code).

## Confirm

Confirmed by one of several ways:

| Weg | Wie | Für |
|---|---|---|
| Admin | an employee of PPC calls or knows the customer | all |
| WhatsApp | the shop shows a code; the customer sends it from his mobile phone number to PPC | all |
| UID | the UID is checked at the EU database; name and address must fit | Companies |
| AI call (later) | an AI calls, says first that she is an AI, and has a code confirmed | Private |

## What is a passkey?

A password is a secret that you **know** and type. You can guess, steal, or enter on a fake page. Ein **Passkey** is different: he is a **Key Pair**that creates your phone or computer [T-06].

- Der **Private key** Always stay on your device and never leave it.
- Der **Public key** is stored at the shop.
- When registering, the shop sends a random number. Your device "signs it with the private key after you show your finger or face. The shop checks the signature with the public key.

Imagine a padlock that can push anyone, but only you can open it. The shop sends you a locked box; only you can open it and show what's inside. A thief stealing the shop's database finds only "locks" not keys. And a fake page doesn't get a valid signature because the passkey is tied to the real address.

## Company accounts

A company can have multiple users, each with their own login data (there are no shared accounts). ==References== B. Owner, admin, orderer, accounting, reader. For those who are allowed to release orders, see the "Dismissals" page (Chapter 5).

## What if...?

- **... the confirmation link expires?** After 24 hours it is invalid; you can request a new one.
- **... you lose your phone with your passkey?** An admin from PPC restores access after a callback.
- **... you give five wrongs?** 15 minutes of pause so no one can get in by guessing.
- **... you stay registered for a long time?** The session shall be valid for a maximum of 12 hours as long as it is active. If you close the browser, he usually quickly tells the shop "bye"; if nothing comes after that for two minutes, the session is over. If this does not work (battery empty, crash, radio hole), the shop will notice it no later than one hour without life signs. Why so cumbersome? A website is not a phone call: there is no line between two clicks that breaks off when you hang up. The session also deletes the shopping cart. If you want to save something, put it in a **Order list**; which remains in the account.

## Note

- Anyone can look at it, order only confirmed customers.
- A passkey is safer than a password because the secret never leaves the device.

## To reflect

1. Why is it dangerous if a link confirms something when you open it?
2. What is the difference between "know something (password) and "have something" (passkey)?

**More precisely, in the plan:** [Kap. 20](../docs/20-kundenkonto.md), [Kap. 35](../docs/35-verkauf-firmenfunktionen.md) (Acknowledgement of accounts), (Ch. 47)](../docs/47-ablaeufe-rueckfaelle.md) (A-01 to A-03), [Ch. 14](../docs/14-sicherheit-pqc.md).
